const treeService = require('../services/tree.service');

class TreeController {
    // Hiển thị trang chủ và danh sách cây
    async getHome(req, res) {
        try {
            const trees = await treeService.getAllTrees();
            res.render('index', { trees, error: null });
        } catch (err) {
            res.status(500).send("Lỗi tải trang chủ hệ thống.");
        }
    }

    // Hiển thị giao diện trang thông tin About Me
    getAbout(req, res) {
        res.render('about');
    }

    // Xử lý thêm thông tin cây và kiểm tra điều kiện bắt buộc (Validate dữ liệu)
    async handleAddTree(req, res) {
        const { treename, description, image } = req.body;

        if (!treename || !description || treename.trim() === "" || description.trim() === "") {
            const trees = await treeService.getAllTrees();
            return res.render('index', { 
                trees, 
                error: "Yêu cầu bắt buộc: Vui lòng nhập đầy đủ Tree Name và Description!" 
            });
        }

        try {
            await treeService.addTree({ treename, description, image });
            res.redirect('/');
        } catch (err) {
            res.status(500).send("Lỗi xảy ra khi lưu thông tin cây.");
        }
    }

    // Xử lý làm sạch toàn bộ dữ liệu (Reset)
    async handleReset(req, res) {
        try {
            await treeService.clearAllTrees();
            res.redirect('/');
        } catch (err) {
            res.status(500).send("Không thể làm sạch bộ nhớ cơ sở dữ liệu.");
        }
    }
}

module.exports = new TreeController();