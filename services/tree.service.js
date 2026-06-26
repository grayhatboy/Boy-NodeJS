const Tree = require('../models/tree.model');

class TreeService {
    async getAllTrees() {
        return await Tree.find({});
    }

    async addTree(data) {
        const newTree = new Tree({
            treename: data.treename.trim(),
            description: data.description.trim(),
            image: data.image.trim() || 'phonglan.png'
        });
        return await newTree.save();
    }

    async clearAllTrees() {
        return await Tree.deleteMany({});
    }
}

module.exports = new TreeService();