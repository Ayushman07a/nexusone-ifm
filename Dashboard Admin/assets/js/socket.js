const socket = io('http://localhost:5000');

socket.on('connect', () => {

    console.log(
        'Connected to NexusOne Live Server'
    );
});

/* NEW BOOKING */

socket.on('new-booking', (booking) => {

    console.log(
        'New Booking:',
        booking
    );

    showLiveNotification(
        `New service request: ${booking.title}`
    );

    if (
        typeof loadOperations === 'function'
    ) {

        loadOperations();
    }
});

/* BOOKING UPDATE */

socket.on(
    'booking-updated',
    (booking) => {

        console.log(
            'Booking Updated:',
            booking
        );

        showLiveNotification(
            `Booking #${booking.id} updated`
        );

        if (
            typeof loadOperations === 'function'
        ) {

            loadOperations();
        }
    }
);

/* TECHNICIAN ASSIGNED */

socket.on(
    'technician-assigned',
    (booking) => {

        console.log(
            'Technician Assigned:',
            booking
        );

        showLiveNotification(
            `Technician assigned to booking #${booking.id}`
        );

        if (
            typeof loadOperations === 'function'
        ) {

            loadOperations();
        }
    }
);

function showLiveNotification(message) {

    const notification =
        document.createElement('div');

    notification.className =
        'live-notification';

    notification.innerHTML = `
        ${message}
    `;

    document.body.appendChild(
        notification
    );

    setTimeout(() => {

        notification.remove();

    }, 4000);
}