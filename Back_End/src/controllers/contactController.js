const db = require('../config/db');


// CREATE CONTACT MESSAGE
exports.createContact = (req, res) => {

    try {

        const {
            name,
            email,
            subject,
            message
        } = req.body;


        const sql = `
            INSERT INTO contacts
            (name, email, subject, message)
            VALUES (?, ?, ?, ?)
        `;


        db.query(

            sql,

            [
                name,
                email,
                subject,
                message
            ],

            (err, result) => {

                if (err) {

                    return res.status(500).json({
                        success: false,
                        message: err.message
                    });
                }

                res.status(201).json({
                    success: true,
                    message: 'Message Sent Successfully'
                });

            }
        );

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};




// GET ALL CONTACTS
exports.getAllContacts = (req, res) => {

    try {

        const sql =
            'SELECT * FROM contacts ORDER BY created_at DESC';


        db.query(sql, (err, result) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }

            res.status(200).json({
                success: true,
                contacts: result
            });

        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};