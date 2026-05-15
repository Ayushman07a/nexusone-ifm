async function loadDashboardData() {

    try {

        const response = await fetch(

            'http://localhost:5000/api/analytics',

            {
                headers: {

                    Authorization:
                        `Bearer ${localStorage.getItem('token')}`
                }
            }
        );

        const data = await response.json();

        const analytics =
            data.analytics;

        document.getElementById(
            'totalBookings'
        ).innerText =
            analytics.totalBookings;

        document.getElementById(
            'pendingBookings'
        ).innerText =
            analytics.pendingBookings;

        document.getElementById(
            'totalRevenue'
        ).innerText =
            `₹${analytics.totalRevenue}`;

        document.getElementById(
            'totalTickets'
        ).innerText =
            analytics.totalTickets;

        renderActivityFeed(
            data.recentBookings
        );

    } catch (error) {

        console.log(error);
    }
}

function renderActivityFeed(bookings) {

    const feed =
        document.getElementById(
            'activityFeed'
        );

    feed.innerHTML = '';

    bookings.forEach((booking) => {

        feed.innerHTML += `

            <div
                style="
                    padding:18px 0;
                    border-bottom:
                    1px solid rgba(9,37,63,0.06);
                "
            >

                <h4>
                    ${booking.title}
                </h4>

                <p>
                    Status:
                    ${booking.status}
                </p>

            </div>
        `;
    });
}

loadDashboardData();