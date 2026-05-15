const express = require('express');

const router = express.Router();

const upload = require('../middleware/uploadMiddleware');

const {
    protect
} = require('../middleware/authMiddleware');

router.post(
    '/',
    protect,
    upload.single('file'),
    async (req, res) => {

        try {
       res.status(200).json({

    success: true,

    file: req.file.path
});
            

        } catch (error) {

            console.log(error);

            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
);

module.exports = router;