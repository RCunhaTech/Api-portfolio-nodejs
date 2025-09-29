const jwt = require('jsonwebtoken');
const SECRET = 'Curso de Angular';

const AuthenticateToken = (req, res, next) => {
    const token = req.headers['authorization'];
    try {
        jwt.verify(token, SECRET);
    } catch (error) {
        return res.status(401).json({ success: false, message: error.message });
    }
    next();
}

module.exports = { AuthenticateToken };