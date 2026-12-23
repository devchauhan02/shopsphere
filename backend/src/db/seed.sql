INSERT IGNORE INTO categories (id,name,slug) VALUES
(1,'Electronics','electronics'),(2,'Fashion','fashion'),(3,'Home & Living','home-living'),(4,'Accessories','accessories');
INSERT IGNORE INTO products (id,category_id,name,slug,description,price,image_url,stock,featured) VALUES
(1,1,'Studio Wireless Headphones','studio-wireless-headphones','Immersive sound, soft memory-foam cushions and up to 30 hours of battery life.',5499.00,'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900',25,1),
(2,1,'Everyday Smart Watch','everyday-smart-watch','A clean everyday smartwatch with activity tracking and a bright AMOLED display.',7999.00,'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900',18,1),
(3,2,'Essential Cotton Overshirt','essential-cotton-overshirt','A versatile relaxed-fit cotton layer designed for everyday wear.',2199.00,'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=900',40,1),
(4,3,'Minimal Ceramic Table Set','minimal-ceramic-table-set','A modern stoneware table set with a tactile matte finish.',3299.00,'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=900',12,0),
(5,4,'Classic Everyday Backpack','classic-everyday-backpack','A durable, thoughtfully organised backpack for work and weekend trips.',2899.00,'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900',30,1),
(6,1,'Portable Bluetooth Speaker','portable-bluetooth-speaker','Room-filling portable audio with a compact, travel-friendly design.',3999.00,'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900',22,0),
(7,2,'Relaxed Everyday Sneakers','relaxed-everyday-sneakers','Lightweight everyday sneakers with a cushioned sole.',3599.00,'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900',16,0),
(8,4,'Timeless Analog Watch','timeless-analog-watch','A minimal dial and stainless-steel finish make this an easy daily classic.',4599.00,'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=900',14,0);
