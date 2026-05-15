require('dotenv').config();

require('./config/db');

const express = require('express');

const cors = require('cors');

const helmet = require('helmet');

const morgan = require('morgan');

const compression =
    require('compression');

const rateLimit =
    require('express-rate-limit');

const cookieParser =
    require('cookie-parser');

/* ROUTES */

const authRoutes =
    require('./routes/authRoutes');

const dashboardRoutes =
    require('./routes/dashboardRoutes');

const userRoutes =
    require('./routes/userRoutes');

const contactRoutes =
    require('./routes/contactRoutes');

const bookingRoutes =
    require('./routes/bookingRoutes');

const ticketRoutes =
    require('./routes/ticketRoutes');

const invoiceRoutes =
    require('./routes/invoiceRoutes');

const notificationRoutes =
    require('./routes/notificationRoutes');

const activityRoutes =
    require('./routes/activityRoutes');

const uploadRoutes =
    require('./routes/uploadRoutes');

const analyticsRoutes =
    require('./routes/analyticsRoutes');

const app = express();

/* =========================================
   SECURITY
========================================= */

app.use(helmet());

/* =========================================
   CORS
========================================= */

app.use(cors({

    origin: '*',

    credentials: true
}));

/* =========================================
   REQUEST LOGGER
========================================= */

app.use(morgan('dev'));

/* =========================================
   COMPRESSION
========================================= */

app.use(compression());

/* =========================================
   RATE LIMITER
========================================= */

const limiter = rateLimit({

    windowMs:
        15 * 60 * 1000,

    max: 200
});

app.use(limiter);

/* =========================================
   BODY PARSER
========================================= */

app.use(express.json());

app.use(cookieParser());

/* =========================================
   STATIC FILES
========================================= */

app.use(

    '/uploads',

    express.static('src/uploads')
);

/* =========================================
   API ROUTES
========================================= */

app.use(
    '/api/auth',
    authRoutes
);

app.use(
    '/api/dashboard',
    dashboardRoutes
);

app.use(
    '/api/users',
    userRoutes
);

app.use(
    '/api/contacts',
    contactRoutes
);

app.use(
    '/api/bookings',
    bookingRoutes
);

app.use(
    '/api/tickets',
    ticketRoutes
);

app.use(
    '/api/invoices',
    invoiceRoutes
);

app.use(
    '/api/notifications',
    notificationRoutes
);

app.use(
    '/api/activity',
    activityRoutes
);

app.use(
    '/api/uploads',
    uploadRoutes
);

app.use(
    '/api/analytics',
    analyticsRoutes
);

/* =========================================
   ROOT ROUTE
========================================= */

app.get('/', (req, res) => {

    res.send(
        'NexusOne Backend Running'
    );
});

/* =========================================
   GLOBAL ERROR HANDLER
========================================= */

app.use((err, req, res, next) => {

    console.log(err);

    res.status(500).json({

        success: false,

        message:
            'Internal Server Error'
    });
});

module.exports = app;