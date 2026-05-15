async function loadDashboard() {

    try {

        const response = await fetch(

            'http://localhost:5000/api/users/dashboard',

            {
                headers: {

                    Authorization:
                        `Bearer ${localStorage.getItem('token')}`
                }
            }
        );

        const data = await response.json();

        updateKpis(
            data.analytics
        );

        renderTracking(
            data.bookings
        );

        renderLiveStatus(
            data.bookings
        );

    } catch (error) {

        console.log(error);
    }
}

function updateKpis(analytics) {

    document.getElementById(
        'totalBookings'
    ).innerText =
        analytics.totalBookings;

    document.getElementById(
        'pendingBookings'
    ).innerText =
        analytics.pendingBookings;

    document.getElementById(
        'approvedBookings'
    ).innerText =
        analytics.approvedBookings;

    document.getElementById(
        'completedBookings'
    ).innerText =
        analytics.completedBookings;
}

function renderTracking(bookings) {

    const container =
        document.getElementById(
            'trackingContainer'
        );

    container.innerHTML = '';

    bookings.forEach((booking) => {

        container.innerHTML += `

            <div class="service-item">

                <div class="service-title">

                    ${booking.title}

                </div>

                <div class="service-meta">

                    <span class="
                        meta-badge
                        ${booking.status.toLowerCase()}
                    ">

                        ${booking.status}

                    </span>

                    <span class="meta-badge">

                        Progress:
                        ${booking.progress || 0}%

                    </span>

                    <span class="meta-badge">

                        ${
                            booking.assigned_user
                            ?
                            booking.assigned_user.name
                            :
                            'Technician Pending'
                        }

                    </span>

                </div>

            </div>
        `;
    });
}

function renderLiveStatus(bookings) {

    const container =
        document.getElementById(
            'liveStatusContainer'
        );

    container.innerHTML = '';

    bookings.slice(0, 5).forEach((booking) => {

        container.innerHTML += `

            <div class="live-status-item">

                <h4>

                    ${booking.title}

                </h4>

                <p>

                    Current Status:
                    ${booking.status}

                </p>

            </div>
        `;
    });
}

loadDashboard();