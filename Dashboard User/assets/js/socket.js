const socket = io(
    'http://localhost:5000'
);

/* BOOKING EVENTS */

socket.on(

    'new-booking',

    (booking) => {

        showRealtimeNotification(

            'New Service Request',

            booking.title
        );
    }
);

/* STATUS UPDATE EVENTS */

socket.on(

    'booking-updated',

    (booking) => {

        showRealtimeNotification(

            'Booking Updated',

            `${booking.title} updated to ${booking.status}`
        );
    }
);

/* TECHNICIAN ASSIGNED */

socket.on(

    'technician-assigned',

    (booking) => {

        showRealtimeNotification(

            'Technician Assigned',

            `Technician assigned to ${booking.title}`
        );
    }
);

function showRealtimeNotification(

    title,
    message

) {

    const notification =
        document.createElement('div');

    notification.className =
        'realtime-toast';

    notification.innerHTML = `

        <div class="toast-title">

            ${title}

        </div>

        <div class="toast-message">

            ${message}

        </div>
    `;

    document.body.appendChild(
        notification
    );

    setTimeout(() => {

        notification.remove();

    }, 5000);
}