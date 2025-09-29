const express = require('express');
const router = express.Router();
const { AuthenticateToken } = require('../middlewares/authenticateToken');

const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');
const profileRoutes = require('./profile.routes');
const projectRoutes = require('./project.routes');
const technologyRoutes = require('./technology.routes');
const toolRoutes = require('./tool.routes');
const categoryRoutes = require('./category.routes');
const postRoutes = require('./post.routes');

const uploadPostRoutes = require('./upload.post.routes');

router.use('/auth', authRoutes);
//router.use(AuthenticateToken);
router.use('/users', userRoutes);
router.use('/profiles', profileRoutes);
router.use('/projects', projectRoutes);
router.use('/technologies', technologyRoutes);
router.use('/tools', toolRoutes);
router.use('/categories', categoryRoutes);
router.use('/posts', postRoutes);
router.use('/posts', uploadPostRoutes);

module.exports = router;