const express = require('express');

const router = express.Router();

const {

    createBooking,
    getBookings,
    updateBookingStatus,
    assignTechnician,
    getBookingTracking

} = require('../controllers/bookingController');

const {
    protect
} = require('../middleware/authMiddleware');



router.post(
    '/',
    protect,
    createBooking
);

router.get(
    '/',
    protect,
    getBookings
);

router.put(
    '/:id',
    protect,
    updateBookingStatus
);

router.put(
    '/assign/:id',
    protect,
    assignTechnician
);

/* TRACKING ROUTE */

router.get(
    '/tracking/:id',
    protect,
    getBookingTracking
);

module.exports = router;