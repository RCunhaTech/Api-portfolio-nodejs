const db = require('../db/database');

const getAllPosts = async (req, res) => {
    try {
        db.all(`
            SELECT p.*, c.name as categoryName 
            FROM posts p 
            LEFT JOIN category c ON p.categoryId = c.id
        `, [], (err, rows) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json(rows);
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


const getPostById = async (req, res) => {
    try {
        db.get(`
            SELECT p.*, c.name as categoryName 
            FROM posts p 
            LEFT JOIN category c ON p.categoryId = c.id 
            WHERE p.id = ?
        `, [req.params.id], (err, row) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (!row) {
                return res.status(404).json({ error: 'Post not found' });
            }
            res.json(row);
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


const createPost = async (req, res) => {
    const { categoryId, title, slug, content, author, status, featuredImage } = req.body;

    if (!title || !slug || !content) {
        return res.status(400).json({ error: 'Title, slug, and content are required' });
    }

    try {
        // Validate categoryId if provided
        if (categoryId) {
            db.get('SELECT id FROM category WHERE id = ?', [categoryId], (err, row) => {
                if (err) {
                    return res.status(500).json({ error: err.message });
                }
                if (!row) {
                    return res.status(400).json({ error: 'Invalid categoryId' });
                }

                // Insert post
                db.run(
                    `INSERT INTO posts (categoryId, title, slug, content, author, status, featuredImage) 
                     VALUES (?, ?, ?, ?, ?, ?, ?)`,
                    [categoryId, title, slug, content, author, status, featuredImage],
                    function (err) {
                        if (err) {
                            return res.status(500).json({ error: err.message });
                        }
                        res.status(201).json({
                            id: this.lastID,
                            categoryId,
                            title,
                            slug,
                            content,
                            author,
                            status,
                            featuredImage,
                            createdAt: new Date().toISOString()
                        });
                    }
                );
            });
        } else {
            // Insert post without categoryId
            db.run(
                `INSERT INTO posts (title, slug, content, author, status, featuredImage) 
                 VALUES (?, ?, ?, ?, ?, ?)`,
                [title, slug, content, author, status, featuredImage],
                function (err) {
                    if (err) {
                        return res.status(500).json({ error: err.message });
                    }
                    res.status(201).json({
                        id: this.lastID,
                        title,
                        slug,
                        content,
                        author,
                        status,
                        featuredImage,
                        createdAt: new Date().toISOString()
                    });
                }
            );
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


const updatePost = async (req, res) => {
    const { categoryId, title, slug, content, author, status, featuredImage } = req.body;

    if (!title || !slug || !content) {
        return res.status(400).json({ error: 'Title, slug, and content are required' });
    }

    try {
        // Validate categoryId if provided
        if (categoryId) {
            db.get('SELECT id FROM category WHERE id = ?', [categoryId], (err, row) => {
                if (err) {
                    return res.status(500).json({ error: err.message });
                }
                if (!row) {
                    return res.status(400).json({ error: 'Invalid categoryId' });
                }

                // Update post
                db.run(
                    `UPDATE posts 
                     SET categoryId = ?, title = ?, slug = ?, content = ?, author = ?, status = ?, featuredImage = ? 
                     WHERE id = ?`,
                    [categoryId, title, slug, content, author, status, featuredImage, req.params.id],
                    function (err) {
                        if (err) {
                            return res.status(500).json({ error: err.message });
                        }
                        if (this.changes === 0) {
                            return res.status(404).json({ error: 'Post not found' });
                        }
                        res.json({
                            id: req.params.id,
                            categoryId,
                            title,
                            slug,
                            content,
                            author,
                            status,
                            featuredImage
                        });
                    }
                );
            });
        } else {
            // Update post without categoryId
            db.run(
                `UPDATE posts 
                 SET categoryId = NULL, title = ?, slug = ?, content = ?, author = ?, status = ?, featuredImage = ? 
                 WHERE id = ?`,
                [title, slug, content, author, status, featuredImage, req.params.id],
                function (err) {
                    if (err) {
                        return res.status(500).json({ error: err.message });
                    }
                    if (this.changes === 0) {
                        return res.status(404).json({ error: 'Post not found' });
                    }
                    res.json({
                        id: req.params.id,
                        title,
                        slug,
                        content,
                        author,
                        status,
                        featuredImage
                    });
                }
            );
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


const deletePost = async (req, res) => {
    try {
        db.run('DELETE FROM posts WHERE id = ?', [req.params.id], function (err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (this.changes === 0) {
                return res.status(404).json({ error: 'Post not found' });
            }
            res.status(204).send();
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

//uploading featured image
const uploadFeaturedImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No image file uploaded' });
        }

        const filePath = `/uploads/${req.file.filename}`; // Store relative path for database

        // Verify post exists
        db.get('SELECT id FROM posts WHERE id = ?', [req.params.id], (err, row) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (!row) {
                return res.status(404).json({ error: 'Post not found' });
            }

            // Update post with new featured image path
            db.run(
                'UPDATE posts SET featuredImage = ? WHERE id = ?',
                [filePath, req.params.id],
                function (err) {
                    if (err) {
                        return res.status(500).json({ error: err.message });
                    }
                    if (this.changes === 0) {
                        return res.status(404).json({ error: 'Post not found' });
                    }
                    res.json({
                        id: req.params.id,
                        featuredImage: filePath,
                        message: 'Featured image uploaded successfully'
                    });
                }
            );
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getAllPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost,
    uploadFeaturedImage
};