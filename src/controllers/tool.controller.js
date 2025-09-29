const db = require('../db/database');

// Get all tools
const getAllTools = async (req, res) => {
    try {
        db.all('SELECT * FROM tools', [], (err, rows) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json(rows);
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get tool by ID
const getToolById = async (req, res) => {
    try {
        db.get('SELECT * FROM tools WHERE id = ?', [req.params.id], (err, row) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (!row) {
                return res.status(404).json({ error: 'Tool not found' });
            }
            res.json(row);
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create new tool
const createTool = async (req, res) => {
    const { name, category, imageUrl, websiteUrl } = req.body;

    if (!name) {
        return res.status(400).json({ error: 'Name is required' });
    }

    try {
        db.run(
            'INSERT INTO tools (name, category, imageUrl, websiteUrl) VALUES (?, ?, ?, ?)',
            [name, category, imageUrl, websiteUrl],
            function (err) {
                if (err) {
                    return res.status(500).json({ error: err.message });
                }
                res.status(201).json({
                    id: this.lastID,
                    name,
                    category,
                    imageUrl,
                    websiteUrl
                });
            }
        );
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update tool
const updateTool = async (req, res) => {
    const { name, category, imageUrl, websiteUrl } = req.body;

    try {
        db.run(
            'UPDATE tools SET name = ?, category = ?, imageUrl = ?, websiteUrl = ? WHERE id = ?',
            [name, category, imageUrl, websiteUrl, req.params.id],
            function (err) {
                if (err) {
                    return res.status(500).json({ error: err.message });
                }
                if (this.changes === 0) {
                    return res.status(404).json({ error: 'Tool not found' });
                }
                res.json({
                    id: req.params.id,
                    name,
                    category,
                    imageUrl,
                    websiteUrl
                });
            }
        );
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete tool
const deleteTool = async (req, res) => {
    try {
        db.run('DELETE FROM tools WHERE id = ?', [req.params.id], function (err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (this.changes === 0) {
                return res.status(404).json({ error: 'Tool not found' });
            }
            res.status(204).send();
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getAllTools,
    getToolById,
    createTool,
    updateTool,
    deleteTool
};