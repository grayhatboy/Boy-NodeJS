const express = require('express');
const router = express.Router();
const treeRoutes = require('./tree.route');

router.use('/', treeRoutes);

module.exports = router;