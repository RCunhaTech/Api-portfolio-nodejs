const db = require('../db/database');


// Create a new technology
const createTechnology = async (req, res) => {
    try {
        const { name, category, rangeValue, rangeColor, imageUrl } = req.body;

        // Validate required fields
        if (!name) {
            return res.status(400).json({ error: 'Nome é obrigatório' });
        }

        // Insert technology into database
        const query = `INSERT INTO technologies (name, category, rangeValue, rangeColor, imageUrl) 
                       VALUES (?, ?, ?, ?, ?)`;
        db.run(query, [name, category, rangeValue, rangeColor, imageUrl], function (err) {
            if (err) {
                if (err.message.includes('UNIQUE constraint')) {
                    return res.status(400).json({ error: 'Nome da tecnologia já existe' });
                }
                return res.status(500).json({ error: 'Erro ao criar tecnologia' });
            }
            res.status(201).json({ id: this.lastID, message: 'Tecnologia criada com sucesso' });
        });
    } catch (error) {
        res.status(500).json({ error: 'Erro no servidor' });
    }
};

// Get all technologies
const getAllTechnologies = (req, res) => {
    const query = 'SELECT * FROM technologies';
    db.all(query, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: 'Erro ao buscar tecnologias' });
        }
        res.json(rows);
    });
};

// Get technology by ID
const getTechnologyById = (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM technologies WHERE id = ?';
    db.get(query, [id], (err, row) => {
        if (err) {
            return res.status(500).json({ error: 'Erro ao buscar tecnologia' });
        }
        if (!row) {
            return res.status(404).json({ error: 'Tecnologia não encontrada' });
        }
        res.json(row);
    });
};

// Update technology
const updateTechnology = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, category, rangeValue, rangeColor, imageUrl } = req.body;

        // Prepare updates
        let updates = [];
        let values = [];

        if (name !== undefined) {
            updates.push('name = ?');
            values.push(name);
        }
        if (category !== undefined) {
            updates.push('category = ?');
            values.push(category);
        }
        if (rangeValue !== undefined) {
            updates.push('rangeValue = ?');
            values.push(rangeValue);
        }
        if (rangeColor !== undefined) {
            updates.push('rangeColor = ?');
            values.push(rangeColor);
        }
        if (imageUrl !== undefined) {
            updates.push('imageUrl = ?');
            values.push(imageUrl);
        }

        if (updates.length === 0) {
            return res.status(400).json({ error: 'Nenhum campo para atualizar' });
        }

        values.push(id);
        const query = `UPDATE technologies SET ${updates.join(', ')} WHERE id = ?`;

        db.run(query, values, function (err) {
            if (err) {
                if (err.message.includes('UNIQUE constraint')) {
                    return res.status(400).json({ error: 'Nome da tecnologia já existe' });
                }
                return res.status(500).json({ error: 'Erro ao atualizar tecnologia' });
            }
            if (this.changes === 0) {
                return res.status(404).json({ error: 'Tecnologia não encontrada' });
            }
            res.json({ message: 'Tecnologia atualizada com sucesso' });
        });
    } catch (error) {
        res.status(500).json({ error: 'Erro no servidor' });
    }
};

// Delete technology
const deleteTechnology = (req, res) => {
    const { id } = req.params;
    const query = 'DELETE FROM technologies WHERE id = ?';
    db.run(query, [id], function (err) {
        if (err) {
            return res.status(500).json({ error: 'Erro ao excluir tecnologia' });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Tecnologia não encontrada' });
        }
        res.json({ message: 'Tecnologia excluída com sucesso' });
    });
};

module.exports = {
    createTechnology,
    getAllTechnologies,
    getTechnologyById,
    updateTechnology,
    deleteTechnology
};