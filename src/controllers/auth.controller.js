const bcrypt = require('bcrypt');
const db = require('../db/database');
const { GenerateToken } = require('../utils/generate-token');


// Authenticate user
const authenticateUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        const query = 'SELECT * FROM user WHERE email = ?';
        db.get(query, [email], async (err, user) => {
            if (err) {
                return res.status(500).json({ error: 'Error authenticating user' });
            }
            if (!user) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }

            // Verify password
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }

            const token = GenerateToken(user.name);

            res.status(200).json({ token });

        });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = { authenticateUser };