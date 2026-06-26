const express = require('express');
const router = express.Router();
const treeController = require('../controllers/tree.controller');

router.get('/', treeController.getHome);
router.get('/about', treeController.getAbout);
router.post('/add-tree', treeController.handleAddTree);
router.post('/reset', treeController.handleReset);

module.exports = router;