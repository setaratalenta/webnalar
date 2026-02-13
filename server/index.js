import express from 'express';
import cors from 'cors';
import db from './db.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Login endpoint
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
    
    db.get(sql, [email, password], (err, row) => {
        if (err) {
            res.status(400).json({"error": err.message});
            return;
        }
        if (row) {
            // Log activity
            db.run('INSERT INTO activity_logs (user_email, action) VALUES (?, ?)', [email, 'LOGIN']);
            
            res.json({
                "message": "success",
                "data": row
            });
        } else {
            res.status(401).json({"message": "Invalid credentials"});
        }
    });
});

// Get recent activity logs
app.get('/api/logs', (req, res) => {
    const sql = "SELECT * FROM activity_logs ORDER BY timestamp DESC LIMIT 10";
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(400).json({"error": err.message});
            return;
        }
        res.json({
            "message": "success",
            "data": rows
        });
    });
});

// Get stats
app.get('/api/stats', (req, res) => {
    // Mock stats + real DB counts
    const sqlUsers = "SELECT count(*) as count FROM users";
    const sqlLogs = "SELECT count(*) as count FROM activity_logs";
    
    db.get(sqlUsers, [], (err, userRow) => {
        if (err) return res.status(400).json({error: err.message});
        
        db.get(sqlLogs, [], (err, logRow) => {
            if (err) return res.status(400).json({error: err.message});
            
            res.json({
                data: {
                    users: userRow.count,
                    logs: logRow.count,
                    dbStatus: "Connected"
                }
            });
        });
    });
});

// --- ARTICLES ENDPOINTS ---

app.get('/api/articles', (req, res) => {
    const sql = "SELECT * FROM articles ORDER BY created_at DESC";
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(400).json({error: err.message});
        res.json({data: rows});
    });
});

app.post('/api/articles', (req, res) => {
    const { title, content, image, seo_title, seo_desc, seo_keywords } = req.body;
    const sql = "INSERT INTO articles (title, content, image, seo_title, seo_desc, seo_keywords) VALUES (?,?,?,?,?,?)";
    db.run(sql, [title, content, image, seo_title, seo_desc, seo_keywords], function(err) {
        if (err) return res.status(400).json({error: err.message});
        res.json({
            message: "success",
            id: this.lastID
        });
    });
});

app.delete('/api/articles/:id', (req, res) => {
    const sql = "DELETE FROM articles WHERE id = ?";
    db.run(sql, req.params.id, function(err) {
        if (err) return res.status(400).json({error: err.message});
        res.json({message: "deleted", changes: this.changes});
    });
});

app.put('/api/articles/:id', (req, res) => {
    const { title, content, image, seo_title, seo_desc, seo_keywords } = req.body;
    const sql = "UPDATE articles SET title = ?, content = ?, image = ?, seo_title = ?, seo_desc = ?, seo_keywords = ? WHERE id = ?";
    db.run(sql, [title, content, image, seo_title, seo_desc, seo_keywords, req.params.id], function(err) {
        if (err) return res.status(400).json({error: err.message});
        res.json({message: "updated", changes: this.changes});
    });
});

// --- PRODUCTS ENDPOINTS ---

app.get('/api/products', (req, res) => {
    const sql = "SELECT * FROM products ORDER BY created_at DESC";
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(400).json({error: err.message});
        res.json({data: rows});
    });
});

app.post('/api/products', (req, res) => {
    const { title, description, category, level, type, module_count, price, features, image } = req.body;
    const sql = "INSERT INTO products (title, description, category, level, type, module_count, price, features, image) VALUES (?,?,?,?,?,?,?,?,?)";
    db.run(sql, [title, description, category, level, type, module_count, price, features, image], function(err) {
        if (err) return res.status(400).json({error: err.message});
        res.json({
            message: "success",
            id: this.lastID
        });
    });
});

app.delete('/api/products/:id', (req, res) => {
    const sql = "DELETE FROM products WHERE id = ?";
    db.run(sql, req.params.id, function(err) {
        if (err) return res.status(400).json({error: err.message});
        res.json({message: "deleted", changes: this.changes});
    });
});

app.put('/api/products/:id', (req, res) => {
    const { title, description, category, level, type, module_count, price, features, image } = req.body;
    const sql = "UPDATE products SET title = ?, description = ?, category = ?, level = ?, type = ?, module_count = ?, price = ?, features = ?, image = ? WHERE id = ?";
    db.run(sql, [title, description, category, level, type, module_count, price, features, image, req.params.id], function(err) {
        if (err) return res.status(400).json({error: err.message});
        res.json({message: "updated", changes: this.changes});
    });
});

// --- SETTINGS (GA) ENDPOINTS ---

app.get('/api/settings/:key', (req, res) => {
    const sql = "SELECT value FROM settings WHERE key = ?";
    db.get(sql, [req.params.key], (err, row) => {
        if (err) return res.status(400).json({error: err.message});
        res.json({data: row ? row.value : null});
    });
});

app.post('/api/settings', (req, res) => {
    const { key, value } = req.body;
    const sql = "INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)";
    db.run(sql, [key, value], function(err) {
        if (err) return res.status(400).json({error: err.message});
        res.json({message: "success"});
    });
});

// --- SEEDING ENDPOINT ---
app.post('/api/seed', (req, res) => {
    const { type } = req.body; // 'articles' or 'products' or 'all'
    
    const seedArticles = () => {
        db.run("DELETE FROM articles", [], (err) => {
            if (err) console.error(err);
            const stmt = db.prepare("INSERT INTO articles (title, content, image, seo_title, seo_desc, seo_keywords) VALUES (?,?,?,?,?,?)");
            for (let i = 1; i <= 20; i++) {
                stmt.run(
                    `Artikel Edukasi VR/AR #${i}`,
                    `Ini adalah konten dummy untuk artikel edukasi nomor ${i}. Teknologi VR dan AR semakin berkembang pesat dalam dunia pendidikan.`,
                    `https://picsum.photos/seed/article${i}/800/400`,
                    `Judul SEO Artikel ${i}`,
                    `Deskripsi SEO untuk artikel ${i} yang membahas tentang VR dan AR.`,
                    `vr, ar, pendidikan, artikel ${i}`
                );
            }
            stmt.finalize();
        });
    };

    const seedProducts = () => {
        db.run("DELETE FROM products", [], (err) => {
            if (err) console.error(err);
            const stmt = db.prepare("INSERT INTO products (title, description, category, level, type, module_count, price, features, image) VALUES (?,?,?,?,?,?,?,?,?)");
            const categories = ['XR Pendidikan', 'LMS', 'Hardware', 'Software'];
            const levels = ['SMK', 'Universitas', 'Umum'];
            const types = ['Modul Pembelajaran', 'Simulasi Kejuruan', 'Alat Peraga'];
            for (let i = 1; i <= 20; i++) {
                stmt.run(
                    `Produk NalarXR #${i}`,
                    `Deskripsi lengkap untuk produk nomor ${i}. Solusi inovatif untuk kebutuhan pendidikan masa depan.`,
                    categories[Math.floor(Math.random() * categories.length)],
                    levels[Math.floor(Math.random() * levels.length)],
                    types[Math.floor(Math.random() * types.length)],
                    Math.floor(Math.random() * 50) + 1,
                    (Math.floor(Math.random() * 50) + 1) * 100000,
                    JSON.stringify([
                        "Pemahaman konsep mendalam melalui visualisasi 3D/VR",
                        "Simulasi interaktif yang aman dan repeatable",
                        "Evaluasi dan pengukuran kompetensi siswa secara real-time"
                    ]),
                    `https://picsum.photos/seed/product${i}/400/400`
                );
            }
            stmt.finalize();
        });
    };

    if (type === 'articles') {
        seedArticles();
        res.json({message: "Articles seeded"});
    } else if (type === 'products') {
        seedProducts();
        res.json({message: "Products seeded"});
    } else {
        seedArticles();
        seedProducts();
        res.json({message: "All data seeded"});
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
