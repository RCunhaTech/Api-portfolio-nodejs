const express = require('express');
const router = express.Router();
const technologyController = require('../controllers/technology.controller');

router.get('/', technologyController.getAllTechnologies);
router.post('/', technologyController.createTechnology);
router.get('/:id', technologyController.getTechnologyById);
router.put('/:id', technologyController.updateTechnology);
router.delete('/:id', technologyController.deleteTechnology);

module.exports = router;