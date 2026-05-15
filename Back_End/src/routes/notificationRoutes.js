const express = require('express');

const router = express.Router();

const {
    createNotification,
    getNotifications,
    markAsRead
} = require('../controllers/notificationController');

const {
    protect
} = require('../middleware/authMiddleware');

const {
    authorizeRoles
} = require('../middleware/roleMiddleware');

router.post(
    '/',
    protect,
    authorizeRoles('ADMIN'),
    createNotification
);

router.get(
    '/',
    protect,
    getNotifications
);

router.put(
    '/:id',
    protect,
    markAsRead
);

module.exports = router;