const express = require('express');

const router = express.Router();

const prisma = require('../config/db');

const {
    protect
} = require('../middleware/authMiddleware');

router.get('/', protect, async (req, res) => {

    try {

        const logs = await prisma.activity_logs.findMany({

            orderBy: {
                id: 'desc'
            },

            include: {
                users: true
            }

        });

        res.status(200).json({
            success: true,
            logs
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;