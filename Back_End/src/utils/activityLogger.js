const prisma = require('../config/db');

const logActivity = async (
    user_id,
    action,
    description
) => {

    try {

        await prisma.activity_logs.create({

            data: {
                user_id,
                action,
                description
            }

        });

    } catch (error) {

        console.log(error);
    }
};

module.exports = logActivity;