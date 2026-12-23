import { Router } from 'express';
import { z } from 'zod';
import pool from '../db/pool.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';
const router = Router();
router.get('/', async (req, res, next) => {
  try {
    const search = String(req.query.search || '').trim();
    const category = String(req.query.category || '').trim();
    const featured = req.query.featured === 'true';
    const clauses = ['1=1']; const values = [];
    if (search) { clauses.push('(p.name LIKE ? OR p.description LIKE ?)'); values.push(`%${search}%`,`%${search}%`); }
    if (category && category !== 'all') { clauses.push('c.slug = ?'); values.push(category); }
    if (featured) clauses.push('p.featured = TRUE');
    const [rows] = await pool.execute(`SELECT p.id,p.name,p.slug,p.description,p.price,p.image_url AS imageUrl,p.stock,p.featured,c.name AS category,c.slug AS categorySlug FROM products p LEFT JOIN categories c ON c.id=p.category_id WHERE ${clauses.join(' AND ')} ORDER BY p.featured DESC,p.id`, values);
    res.json({ products: rows });
  } catch (err) { next(err); }
});
router.get('/categories', async (_req,res,next) => { try { const [rows]=await pool.execute('SELECT id,name,slug FROM categories ORDER BY name'); res.json({categories:rows}); } catch(err){next(err);} });
router.get('/:id', async (req,res,next) => { try { const [rows]=await pool.execute('SELECT p.id,p.name,p.slug,p.description,p.price,p.image_url AS imageUrl,p.stock,p.featured,c.name AS category,c.slug AS categorySlug FROM products p LEFT JOIN categories c ON c.id=p.category_id WHERE p.id=?',[req.params.id]); if(!rows[0]) return res.status(404).json({message:'Product not found.'}); res.json({product:rows[0]}); } catch(err){next(err);} });
const productSchema=z.object({name:z.string().min(2).max(160),description:z.string().min(10),price:z.coerce.number().positive(),imageUrl:z.string().url(),stock:z.coerce.number().int().min(0),categoryId:z.coerce.number().int().positive()});
router.post('/',requireAuth,requireAdmin,async(req,res,next)=>{try{const p=productSchema.safeParse(req.body);if(!p.success)return res.status(400).json({message:p.error.issues[0].message});const slug=p.data.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'-'+Date.now();const [r]=await pool.execute('INSERT INTO products(category_id,name,slug,description,price,image_url,stock) VALUES(?,?,?,?,?,?,?)',[p.data.categoryId,p.data.name,slug,p.data.description,p.data.price,p.data.imageUrl,p.data.stock]);res.status(201).json({id:r.insertId,message:'Product created.'});}catch(err){next(err);}});
export default router;
