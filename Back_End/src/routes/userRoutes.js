const express = require('express');

const router = express.Router();

const {
    getUserDashboard,
    getUsers
} = require('../controllers/userController');

const {
    protect
} = require('../middleware/authMiddleware');

const {
    authorizeRoles
} = require('../middleware/roleMiddleware');

/* USER DASHBOARD */

router.get(
    '/dashboard',
    protect,
    getUserDashboard
);

/* ADMIN GET ALL USERS */

router.get(
    '/',
    protect,
    authorizeRoles('ADMIN'),
    getUsers
);

module.exports = router;