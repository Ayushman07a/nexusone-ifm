const express = require('express');

const router = express.Router();

const {

    createInvoice,
    getInvoices,
    updateInvoiceStatus,
    downloadInvoice

} = require('../controllers/invoiceController');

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
    createInvoice
);

router.get(
    '/',
    protect,
    getInvoices
);

router.put(
    '/:id',
    protect,
    authorizeRoles('ADMIN'),
    updateInvoiceStatus
);
router.get(

    '/download/:id',

    protect,

    downloadInvoice
);

module.exports = router;