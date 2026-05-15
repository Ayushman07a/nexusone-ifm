const prisma = require('../config/db');

exports.createNotification = async (req, res) => {

    try {

        const {
            title,
            message,
            type,
            user_id
        } = req.body;

        const notification = await prisma.notifications.create({

            data: {
                title,
                message,
                type,
                user_id,
                is_read: false
            }

        });

        res.status(201).json({
            success: true,
            message: 'Notification created successfully',
            notification
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.getNotifications = async (req, res) => {

    try {

        const notifications = await prisma.notifications.findMany({

            where: {
                user_id: req.user.id
            },

            orderBy: {
                id: 'desc'
            }

        });

        res.status(200).json({
            success: true,
            notifications
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.markAsRead = async (req, res) => {

    try {

        const { id } = req.params;

        const notification = await prisma.notifications.update({

            where: {
                id: Number(id)
            },

            data: {
                is_read: true
            }

        });

        res.status(200).json({
            success: true,
            message: 'Notification marked as read',
            notification
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};