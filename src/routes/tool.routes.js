const express = require('express');
const router = express.Router();
const toolsController = require('../controllers/tool.controller');

router.get('/', toolsController.getAllTools);
router.get('/:id', toolsController.getToolById);
router.post('/', toolsController.createTool);
router.put('/:id', toolsController.updateTool);
router.delete('/:id', toolsController.deleteTool);

module.exports = router;