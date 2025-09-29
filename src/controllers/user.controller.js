const db = require('../db/database');
const bcrypt = require('bcrypt');

// Create a new user
const createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validate input
        if (!name || !email || !password) {
            return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Insert user into database
        const query = 'INSERT INTO user (name, email, password) VALUES (?, ?, ?)';
        db.run(query, [name, email, hashedPassword], function (err) {
            if (err) {
                if (err.message.includes('UNIQUE constraint')) {
                    return res.status(400).json({ error: 'Email já existe' });
                }
                return res.status(500).json({ error: 'Erro ao criar o usuário' });
            }
            res.status(201).json({ message: 'Usuário criado com sucesso', userId: this.lastID });
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

// Get all users
const getAllUsers = async (req, res) => {
    const query = 'SELECT id, name, email FROM user';
    db.all(query, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: 'Error fetching users' });
        }
        res.json(rows);
    });
};

// Get user by ID
const getUserById = async (req, res) => {
    const { id } = req.params;
    const query = 'SELECT id, name, email FROM user WHERE id = ?';
    db.get(query, [id], (err, row) => {
        if (err) {
            return res.status(500).json({ error: 'Error fetching user' });
        }
        if (!row) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(row);
    });
};

// Update user
const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, password } = req.body;

        // Prepare updates
        let updates = [];
        let values = [];

        if (name) {
            updates.push('name = ?');
            values.push(name);
        }
        if (email) {
            updates.push('email = ?');
            values.push(email);
        }
        if (password) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);
            updates.push('password = ?');
            values.push(hashedPassword);
        }

        if (updates.length === 0) {
            return res.status(400).json({ error: 'No fields to update' });
        }

        values.push(id);
        const query = `UPDATE user SET ${updates.join(', ')} WHERE id = ?`;

        db.run(query, values, function (err) {
            if (err) {
                if (err.message.includes('UNIQUE constraint')) {
                    return res.status(400).json({ error: 'Email already exists' });
                }
                return res.status(500).json({ error: 'Error updating user' });
            }
            if (this.changes === 0) {
                return res.status(404).json({ error: 'User not found' });
            }
            res.json({ message: 'User updated successfully' });
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

// Delete user
const deleteUser = async (req, res) => {
    const { id } = req.params;
    const query = 'DELETE FROM user WHERE id = ?';
    db.run(query, [id], function (err) {
        if (err) {
            return res.status(500).json({ error: 'Error deleting user' });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json({ message: 'User deleted successfully' });
    });
};

module.exports = { getAllUsers, getUserById, updateUser, deleteUser, createUser };