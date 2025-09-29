const db = require('../db/database');

// Create a new project
const createProject = async (req, res) => {
    try {
        const { title, subtitle, description, imageUrl, productionUrl, repositoryUrl, status, technologies } = req.body;

        // Validate required fields
        if (!title) {
            return res.status(400).json({ error: 'Título é obrigatório' });
        }

        // Validate and serialize technologies (must be an array or object)
        let technologiesJson = null;
        if (technologies) {
            if (!Array.isArray(technologies) && typeof technologies !== 'object') {
                return res.status(400).json({ error: 'Tecnologias devem ser um array ou objeto' });
            }
            technologiesJson = JSON.stringify(technologies);
        }

        // Insert project into database
        const query = `INSERT INTO projects (title, subtitle, description, imageUrl, productionUrl, repositoryUrl, status, technologies) 
                       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
        db.run(query, [title, subtitle, description, imageUrl, productionUrl, repositoryUrl, status, technologiesJson], function (err) {
            if (err) {
                return res.status(500).json({ error: 'Erro ao criar projeto' });
            }
            res.status(201).json({ id: this.lastID, message: 'Projeto criado com sucesso' });
        });
    } catch (error) {
        res.status(500).json({ error: 'Erro no servidor' });
    }
};

// Get all projects
const getAllProjects = (req, res) => {
    const query = 'SELECT * FROM projects';
    db.all(query, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: 'Erro ao buscar projetos' });
        }
        // Parse technologies JSON for each project
        const projects = rows.map(row => ({
            ...row,
            technologies: row.technologies ? JSON.parse(row.technologies) : null
        }));
        res.json(projects);
    });
};

// Get project by ID
const getProjectById = (req, res) => {
    console.log('Chegou aqui');
    const { id } = req.params;
    const query = 'SELECT * FROM projects WHERE id = ?';
    db.get(query, [id], (err, row) => {
        if (err) {
            return res.status(500).json({ error: 'Erro ao buscar projeto' });
        }
        if (!row) {
            return res.status(404).json({ error: 'Projeto não encontrado' });
        }
        // Parse technologies JSON
        res.json({
            ...row,
            technologies: row.technologies ? JSON.parse(row.technologies) : null
        });
    });
};

// Update project
const updateProject = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, subtitle, description, imageUrl, productionUrl, repositoryUrl, status, technologies } = req.body;

        // Prepare updates
        let updates = [];
        let values = [];

        if (title !== undefined) {
            updates.push('title = ?');
            values.push(title);
        }
        if (subtitle !== undefined) {
            updates.push('subtitle = ?');
            values.push(subtitle);
        }
        if (description !== undefined) {
            updates.push('description = ?');
            values.push(description);
        }
        if (imageUrl !== undefined) {
            updates.push('imageUrl = ?');
            values.push(imageUrl);
        }
        if (productionUrl !== undefined) {
            updates.push('productionUrl = ?');
            values.push(productionUrl);
        }
        if (repositoryUrl !== undefined) {
            updates.push('repositoryUrl = ?');
            values.push(repositoryUrl);
        }
        if (status !== undefined) {
            updates.push('status = ?');
            values.push(status);
        }
        if (technologies !== undefined) {
            if (technologies && !Array.isArray(technologies) && typeof technologies !== 'object') {
                return res.status(400).json({ error: 'Tecnologias devem ser um array ou objeto' });
            }
            updates.push('technologies = ?');
            values.push(technologies ? JSON.stringify(technologies) : null);
        }

        if (updates.length === 0) {
            return res.status(400).json({ error: 'Nenhum campo para atualizar' });
        }

        values.push(id);
        const query = `UPDATE projects SET ${updates.join(', ')} WHERE id = ?`;

        db.run(query, values, function (err) {
            if (err) {
                return res.status(500).json({ error: 'Erro ao atualizar projeto' });
            }
            if (this.changes === 0) {
                return res.status(404).json({ error: 'Projeto não encontrado' });
            }
            res.json({ message: 'Projeto atualizado com sucesso' });
        });
    } catch (error) {
        res.status(500).json({ error: 'Erro no servidor' });
    }
};

// Delete project
const deleteProject = (req, res) => {
    const { id } = req.params;
    const query = 'DELETE FROM projects WHERE id = ?';
    db.run(query, [id], function (err) {
        if (err) {
            return res.status(500).json({ error: 'Erro ao excluir projeto' });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Projeto não encontrado' });
        }
        res.json({ message: 'Projeto excluído com sucesso' });
    });
};

module.exports = {
    createProject,
    getAllProjects,
    getProjectById,
    updateProject,
    deleteProject
};