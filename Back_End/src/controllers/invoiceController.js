const prisma = require('../config/db');

exports.createInvoice = async (req, res) => {

    try {

        const {
            amount,
            description,
            user_id
        } = req.body;

        const invoice = await prisma.invoices.create({

            data: {
                amount,
                description,
                user_id,
                status: 'Pending'
            }

        });

        res.status(201).json({
            success: true,
            message: 'Invoice created successfully',
            invoice
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.getInvoices = async (req, res) => {

    try {

        const invoices = await prisma.invoices.findMany({

           include: {

    users: true,

    booking: true
},

            orderBy: {
                id: 'desc'
            }

        });

        res.status(200).json({
            success: true,
            invoices
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.updateInvoiceStatus = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            status
        } = req.body;

        const invoice = await prisma.invoices.update({

            where: {
                id: Number(id)
            },

            data: {
                status
            }

        });

        res.status(200).json({
            success: true,
            message: 'Invoice updated successfully',
            invoice
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.downloadInvoice =
async (req, res) => {

    try {

        const { id } = req.params;

        const invoice =
            await prisma.invoices.findUnique({

                where: {
                    id: Number(id)
                },

                include: {

                    users: true,

                    booking: true
                }
            });

        if (!invoice) {

            return res.status(404).json({

                success: false,

                message:
                    'Invoice not found'
            });
        }

        const doc =
            new PDFDocument({

                margin: 50
            });

        res.setHeader(

            'Content-Type',

            'application/pdf'
        );

        res.setHeader(

            'Content-Disposition',

            `attachment; filename=invoice-${invoice.id}.pdf`
        );

        doc.pipe(res);

        /* HEADER */

        doc
            .fontSize(28)
            .fillColor('#09253F')
            .text(

                'NexusOne Invoice',

                {
                    align: 'center'
                }
            );

        doc.moveDown(2);

        /* INVOICE INFO */

        doc
            .fontSize(16)
            .fillColor('black')
            .text(

                `Invoice ID: #INV-${invoice.id}`
            );

        doc.text(

            `Date: ${new Date(
                invoice.created_at
            ).toLocaleDateString()}`
        );

        doc.text(

            `Status: ${invoice.status}`
        );

        doc.moveDown();

        /* CLIENT INFO */

        doc
            .fontSize(18)
            .fillColor('#09253F')
            .text('Client Information');

        doc.moveDown(0.5);

        doc
            .fontSize(14)
            .fillColor('black')
            .text(

                `Name: ${
                    invoice.users?.name
                    || 'Client'
                }`
            );

        doc.text(

            `Email: ${
                invoice.users?.email
                || 'N/A'
            }`
        );

        doc.moveDown(1.5);

        /* SERVICE INFO */

        doc
            .fontSize(18)
            .fillColor('#09253F')
            .text('Service Details');

        doc.moveDown(0.5);

        doc
            .fontSize(14)
            .fillColor('black')
            .text(

                `Service: ${
                    invoice.booking?.title
                    || 'Facility Service'
                }`
            );

        doc.text(

            `Description: ${
                invoice.description
                || 'Operational Invoice'
            }`
        );

        doc.moveDown(1.5);

        /* AMOUNT */

        doc
            .fontSize(22)
            .fillColor('#F26722')
            .text(

                `Total Amount: ₹${invoice.amount}`,

                {
                    align: 'right'
                }
            );

        doc.moveDown(3);

        /* FOOTER */

        doc
            .fontSize(12)
            .fillColor('gray')
            .text(

                'Thank you for choosing NexusOne Enterprise IFM Services.',

                {
                    align: 'center'
                }
            );

        doc.end();

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message
        });
    }
};