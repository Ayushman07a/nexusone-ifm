const prisma = require('../config/db');

exports.getAdminDashboard = async (req, res) => {

    try {

        const totalUsers = await prisma.users.count();

        const totalBookings = await prisma.bookings.count();

        const pendingBookings = await prisma.bookings.count({
            where: {
                status: 'Pending'
            }
        });

        const approvedBookings = await prisma.bookings.count({
            where: {
                status: 'Approved'
            }
        });

        const completedBookings = await prisma.bookings.count({
            where: {
                status: 'Completed'
            }
        });

        const bookings = await prisma.bookings.findMany({

            include: {
                users: true
            },

            orderBy: {
                id: 'desc'
            },

            take: 5
        });

        res.status(200).json({

            success: true,

            analytics: {
                totalUsers,
                totalBookings,
                pendingBookings,
                approvedBookings,
                completedBookings
            },

            recentBookings: bookings
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};