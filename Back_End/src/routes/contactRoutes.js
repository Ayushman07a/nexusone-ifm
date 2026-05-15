const express = require('express');

const router = express.Router();

router.get('/', (req, res) => {

    res.status(200).json({
        success: true,
        message: 'Contact Route Working'
    });

});

router.post('/', (req, res) => {

    res.status(200).json({
        success: true,
        message: 'Contact Form Submitted',
        data: req.body
    });

});

module.exports = router;