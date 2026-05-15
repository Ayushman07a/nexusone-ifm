const prisma = require('../config/db');

exports.getUserDashboard = async (req, res) => {

    try {

        const userId = req.user.id;

        const totalBookings = await prisma.bookings.count({
            where: {
                user_id: userId
            }
        });

        const pendingBookings = await prisma.bookings.count({
            where: {
                user_id: userId,
                status: 'Pending'
            }
        });

        const approvedBookings = await prisma.bookings.count({
            where: {
                user_id: userId,
                status: 'Approved'
            }
        });

        const completedBookings = await prisma.bookings.count({
            where: {
                user_id: userId,
                status: 'Completed'
            }
        });
const bookings = await prisma.bookings.findMany({

    where: {
        user_id: userId
    },

    include: {

        assigned_user: {

            select: {
                id: true,
                name: true,
                email: true
            }
        }

    },

    orderBy: {
        id: 'desc'
    }

});

        res.status(200).json({

            success: true,

            analytics: {
                totalBookings,
                pendingBookings,
                approvedBookings,
                completedBookings
            },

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
exports.getUsers = async (req, res) => {

    try {

        const users = await prisma.users.findMany({

           include: {

    bookings: true,

    assigned_bookings: true

},

            orderBy: {
                id: 'desc'
            }

        });

        res.status(200).json({

            success: true,
            users

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: error.message

        });
    }
};