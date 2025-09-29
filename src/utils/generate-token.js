const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET;


const GenerateToken = (name) => {
    const token = jwt.sign({ user: name }, SECRET, { expiresIn: 600 });
    return token;
}

module.exports = { GenerateToken };