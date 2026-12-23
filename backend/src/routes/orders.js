import { Router } from 'express';
import { z } from 'zod';
import pool from '../db/pool.js';
import { requireAuth } from '../middleware/auth.js';
const router=Router();
const orderSchema=z.object({items:z.array(z.object({productId:z.coerce.number().int().positive(),quantity:z.coerce.number().int().min(1).max(20)})).min(1),shippingName:z.string().trim().min(2).max(100),shippingAddress:z.string().trim().min(8).max(500)});
router.use(requireAuth);
router.post('/',async(req,res,next)=>{
  const parsed=orderSchema.safeParse(req.body);if(!parsed.success)return res.status(400).json({message:parsed.error.issues[0].message});
  const connection=await pool.getConnection();
  try{
    await connection.beginTransaction();let total=0;const lines=[];
    for(const item of parsed.data.items){const [rows]=await connection.execute('SELECT id,name,price,stock FROM products WHERE id=? FOR UPDATE',[item.productId]);const p=rows[0];if(!p)throw Object.assign(new Error('A product in your cart is no longer available.'),{status:400});if(p.stock<item.quantity)throw Object.assign(new Error(`${p.name} does not have enough stock.`),{status:409});total+=Number(p.price)*item.quantity;lines.push({...item,name:p.name,price:Number(p.price)});}
    const delivery = total >= 2999 ? 0 : 99;
    const grandTotal = total + delivery;
    const [order]=await connection.execute('INSERT INTO orders(user_id,total,shipping_name,shipping_address) VALUES(?,?,?,?)',[req.user.id,grandTotal,parsed.data.shippingName,parsed.data.shippingAddress]);
    for(const line of lines){await connection.execute('INSERT INTO order_items(order_id,product_id,product_name,unit_price,quantity) VALUES(?,?,?,?,?)',[order.insertId,line.productId,line.name,line.price,line.quantity]);await connection.execute('UPDATE products SET stock=stock-? WHERE id=?',[line.quantity,line.productId]);}
    await connection.commit();res.status(201).json({order:{id:order.insertId,total:grandTotal,status:'placed'},message:'Your order has been placed. This is a demo checkout; no payment was collected.'});
  }catch(err){await connection.rollback();next(err);}finally{connection.release();}
});
router.get('/my',async(req,res,next)=>{try{const [orders]=await pool.execute('SELECT id,total,status,shipping_name AS shippingName,shipping_address AS shippingAddress,created_at AS createdAt FROM orders WHERE user_id=? ORDER BY created_at DESC',[req.user.id]);for(const o of orders){const [items]=await pool.execute('SELECT product_id AS productId,product_name AS name,unit_price AS unitPrice,quantity FROM order_items WHERE order_id=?',[o.id]);o.items=items;}res.json({orders});}catch(err){next(err);}});
export default router;
