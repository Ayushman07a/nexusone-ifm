const prisma = require('../config/db');

exports.getAdvancedAnalytics = async (req, res) => {

    try {

        const totalUsers = await prisma.users.count();

        const totalBookings = await prisma.bookings.count();

        const totalTickets = await prisma.tickets.count();

        const totalInvoices = await prisma.invoices.count();

        const completedBookings = await prisma.bookings.count({
            where: {
                status: 'Completed'
            }
        });

        const pendingBookings = await prisma.bookings.count({
            where: {
                status: 'Pending'
            }
        });

        const assignedBookings = await prisma.bookings.count({
            where: {
                status: 'Assigned'
            }
        });

        const totalRevenueData = await prisma.invoices.aggregate({
            _sum: {
                amount: true
            }
        });

        const totalRevenue =
            totalRevenueData._sum.amount || 0;

        const recentBookings =
            await prisma.bookings.findMany({

                include: {
                    users: true,
                    assigned_user: true
                },

                orderBy: {
                    id: 'desc'
                },

                take: 10
            });

        const recentTickets =
            await prisma.tickets.findMany({

                include: {
                    users: true
                },

                orderBy: {
                    id: 'desc'
                },

                take: 10
            });

        res.status(200).json({

            success: true,

            analytics: {

                totalUsers,
                totalBookings,
                totalTickets,
                totalInvoices,

                completedBookings,
                pendingBookings,
                assignedBookings,

                totalRevenue
            },

            recentBookings,
            recentTickets
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};