const prisma = require('../config/db');

const logActivity =
    require('../utils/activityLogger');

/* =========================================
   CREATE BOOKING
========================================= */

exports.createBooking = async (req, res) => {

    try {

        const {

            title,
            category,
            priority,
            description

        } = req.body;

        const booking =
            await prisma.bookings.create({

                data: {

                    title,

                    category,

                    priority,

                    description,

                    status: 'Pending',

                    progress: 0,

                    user_id: req.user.id
                }
            });

        await logActivity(

            req.user.id,

            'Booking Created',

            `Created booking: ${title}`
        );

        /* REALTIME EVENT */

        if (global.io) {

            global.io.emit(

                'new-booking',

                booking
            );
        }

        res.status(201).json({

            success: true,

            message:
                'Booking created successfully',

            booking
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message
        });
    }
};

/* =========================================
   GET BOOKINGS
========================================= */

exports.getBookings = async (req, res) => {

    try {

        const bookings =
            await prisma.bookings.findMany({

                include: {

                    users: true,

                    assigned_user: true
                },

                orderBy: {

                    id: 'desc'
                }
            });

        res.status(200).json({

            success: true,

            bookings
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message
        });
    }
};

/* =========================================
   UPDATE BOOKING STATUS
========================================= */

exports.updateBookingStatus =
async (req, res) => {

    try {

        const { id } = req.params;

        const {

            status,
            progress

        } = req.body;

        const booking =
            await prisma.bookings.update({

                where: {

                    id: Number(id)
                },

                data: {

                    status,

                    progress
                }
            });

        await logActivity(

            req.user.id,

            'Booking Updated',

            `Updated booking #${id} to ${status}`
        );

        /* REALTIME EVENT */

        if (global.io) {

            global.io.emit(

                'booking-updated',

                booking
            );
        }

        res.status(200).json({

            success: true,

            message:
                'Booking updated successfully',

            booking
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message
        });
    }
};

/* =========================================
   ASSIGN TECHNICIAN
========================================= */

exports.assignTechnician =
async (req, res) => {

    try {

        const { id } = req.params;

        const {
            technician_id
        } = req.body;

        const booking =
            await prisma.bookings.update({

                where: {

                    id: Number(id)
                },

                data: {

                    assigned_to:
                        technician_id,

                    status: 'Assigned'
                }
            });

        await logActivity(

            req.user.id,

            'Technician Assigned',

            `Assigned technician ${technician_id} to booking #${id}`
        );

        /* REALTIME EVENT */

        if (global.io) {

            global.io.emit(

                'technician-assigned',

                booking
            );
        }

        res.status(200).json({

            success: true,

            message:
                'Technician assigned successfully',

            booking
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message
        });
    }
};

/* =========================================
   GET BOOKING TRACKING
========================================= */

exports.getBookingTracking =
async (req, res) => {

    try {

        const { id } = req.params;

        const tracking =
            await prisma.booking_tracking.findMany({

                where: {

                    booking_id:
                        Number(id)
                },

                orderBy: {

                    created_at: 'asc'
                }
            });

        res.status(200).json({

            success: true,

            tracking
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message
        });
    }
};