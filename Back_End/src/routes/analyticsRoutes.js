const express = require('express');

const router = express.Router();

const {
    getAdvancedAnalytics
} = require('../controllers/analyticsController');

const {
    protect
} = require('../middleware/authMiddleware');

const {
    authorizeRoles
} = require('../middleware/roleMiddleware');

router.get(
    '/',
    protect,
    authorizeRoles('ADMIN'),
    getAdvancedAnalytics
);

module.exports = router;