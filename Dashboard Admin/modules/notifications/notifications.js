const notificationsContainer =
    document.getElementById(
        'notificationsContainer'
    );

/* SOCKET CONNECTION */

const socket = io(
    'http://localhost:5000'
);

/* NOTIFICATION STORAGE */

let totalAlerts = 0;

let unreadAlerts = 0;

let criticalAlerts = 0;

/* UPDATE KPI */

function updateStats() {

    document.getElementById(
        'totalAlerts'
    ).innerText =
        totalAlerts;

    document.getElementById(
        'unreadAlerts'
    ).innerText =
        unreadAlerts;

    document.getElementById(
        'criticalAlerts'
    ).innerText =
        criticalAlerts;
}

/* ADD NOTIFICATION */

function addNotification(

    type,
    message,
    critical = false

) {

    totalAlerts++;

    unreadAlerts++;

    if (critical) {

        criticalAlerts++;
    }

    updateStats();

    const notification =
        document.createElement('div');

    notification.className =
        'notification-item';

    notification.innerHTML = `

        <div class="notification-left">

            <div class="notification-icon">

                N

            </div>

            <div class="notification-content">

                <h4>

                    ${type}

                </h4>

                <p>

                    ${message}

                </p>

            </div>

        </div>

        <div class="notification-time">

            ${new Date().toLocaleTimeString()}

        </div>
    `;

    notificationsContainer.prepend(
        notification
    );
}

/* SOCKET EVENTS */

/* NEW BOOKING */

socket.on(

    'new-booking',

    (booking) => {

        addNotification(

            'New Booking',

            `New booking created: ${booking.title}`
        );
    }
);

/* BOOKING UPDATED */

socket.on(

    'booking-updated',

    (booking) => {

        addNotification(

            'Workflow Updated',

            `${booking.title} updated to ${booking.status}`
        );
    }
);

/* TECHNICIAN ASSIGNED */

socket.on(

    'technician-assigned',

    (booking) => {

        addNotification(

            'Technician Assigned',

            `Technician assigned to ${booking.title}`
        );
    }
);

/* SUPPORT EVENT */

socket.on(

    'support-ticket',

    (ticket) => {

        addNotification(

            'Support Ticket',

            `Critical support request: ${ticket.subject}`,

            true
        );
    }
);

/* INITIAL KPI */

updateStats();