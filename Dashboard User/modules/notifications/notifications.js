async function loadNotifications() {

    try {

        const response = await fetch(

            'http://localhost:5000/api/notifications',

            {
                headers: {

                    Authorization:
                        `Bearer ${localStorage.getItem('token')}`
                }
            }
        );

        const data = await response.json();

        renderNotifications(
            data.notifications
        );

        updateStats(
            data.notifications
        );

    } catch (error) {

        console.log(error);
    }
}

function renderNotifications(notifications) {

    const container =
        document.getElementById(
            'notificationsContainer'
        );

    container.innerHTML = '';

    notifications.forEach((notification) => {

        container.innerHTML += `

            <div class="notification-item">

                <div class="notification-left">

                    <div class="notification-icon">

                        N

                    </div>

                    <div class="notification-content">

                        <h4>

                            ${notification.title}

                        </h4>

                        <p>

                            ${notification.message}

                        </p>

                    </div>

                </div>

                <div class="notification-time">

                    ${new Date(
                        notification.created_at
                    ).toLocaleString()}

                </div>

            </div>
        `;
    });
}

function updateStats(notifications) {

    document.getElementById(
        'totalNotifications'
    ).innerText =
        notifications.length;

    document.getElementById(
        'unreadNotifications'
    ).innerText =
        notifications.filter(
            n => !n.read
        ).length;

    document.getElementById(
        'operationalNotifications'
    ).innerText =
        notifications.filter(
            n =>
                n.type === 'OPERATION'
        ).length;
}

loadNotifications();