const db = require('../db/database');

// Create a new profile
const createProfile = async (req, res) => {
    try {
        const { name, education, bio, location, email, githubUrl, websiteUrl, whatsappUrl, avatarUrl } = req.body;

        // Validate required fields (adjust based on your needs; assuming email is required)
        if (!email) {
            return res.status(400).json({ error: 'Email é obrigatório' });
        }

        // Insert profile into database
        const query = `INSERT INTO profile (name, education, bio, location, email, githubUrl, websiteUrl, whatsappUrl, avatarUrl) 
                       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
        db.run(query, [name, education, bio, location, email, githubUrl, websiteUrl, whatsappUrl, avatarUrl], function (err) {
            if (err) {
                if (err.message.includes('UNIQUE constraint')) {
                    return res.status(400).json({ error: 'Email já existe' });
                }
                return res.status(500).json({ error: 'Erro ao criar perfil' });
            }
            res.status(201).json({ id: this.lastID, message: 'Perfil criado com sucesso' });
        });
    } catch (error) {
        res.status(500).json({ error: 'Erro no servidor' });
    }
};

// Get all profiles
const getAllProfiles = (req, res) => {
    const query = 'SELECT * FROM profile';
    db.all(query, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: 'Erro ao buscar perfis' });
        }
        res.json(rows);
    });
};

// Get profile by ID
const getProfileById = (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM profile WHERE id = ?';
    db.get(query, [id], (err, row) => {
        if (err) {
            return res.status(500).json({ error: 'Erro ao buscar perfil' });
        }
        if (!row) {
            return res.status(404).json({ error: 'Perfil não encontrado' });
        }
        res.json(row);
    });
};

// Update profile
const updateProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, education, bio, location, email, githubUrl, websiteUrl, whatsappUrl, avatarUrl } = req.body;

        // Prepare updates
        let updates = [];
        let values = [];

        if (name !== undefined) {
            updates.push('name = ?');
            values.push(name);
        }
        if (education !== undefined) {
            updates.push('education = ?');
            values.push(education);
        }
        if (bio !== undefined) {
            updates.push('bio = ?');
            values.push(bio);
        }
        if (location !== undefined) {
            updates.push('location = ?');
            values.push(location);
        }
        if (email !== undefined) {
            updates.push('email = ?');
            values.push(email);
        }
        if (githubUrl !== undefined) {
            updates.push('githubUrl = ?');
            values.push(githubUrl);
        }
        if (websiteUrl !== undefined) {
            updates.push('websiteUrl = ?');
            values.push(websiteUrl);
        }
        if (whatsappUrl !== undefined) {
            updates.push('whatsappUrl = ?');
            values.push(whatsappUrl);
        }
        if (avatarUrl !== undefined) {
            updates.push('avatarUrl = ?');
            values.push(avatarUrl);
        }

        if (updates.length === 0) {
            return res.status(400).json({ error: 'Nenhum campo para atualizar' });
        }

        values.push(id);
        const query = `UPDATE profile SET ${updates.join(', ')} WHERE id = ?`;

        db.run(query, values, function (err) {
            if (err) {
                if (err.message.includes('UNIQUE constraint')) {
                    return res.status(400).json({ error: 'Email já existe' });
                }
                return res.status(500).json({ error: 'Erro ao atualizar perfil' });
            }
            if (this.changes === 0) {
                return res.status(404).json({ error: 'Perfil não encontrado' });
            }
            res.json({ message: 'Perfil atualizado com sucesso' });
        });
    } catch (error) {
        res.status(500).json({ error: 'Erro no servidor' });
    }
};

// Delete profile
const deleteProfile = (req, res) => {
    const { id } = req.params;
    const query = 'DELETE FROM profile WHERE id = ?';
    db.run(query, [id], function (err) {
        if (err) {
            return res.status(500).json({ error: 'Erro ao excluir perfil' });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Perfil não encontrado' });
        }
        res.json({ message: 'Perfil excluído com sucesso' });
    });
};

module.exports = {
    createProfile,
    getAllProfiles,
    getProfileById,
    updateProfile,
    deleteProfile
};