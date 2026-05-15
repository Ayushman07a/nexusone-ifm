async function loadTracking() {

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

        renderTrackingCards(
            data.bookings
        );

    } catch (error) {

        console.log(error);
    }
}

async function renderTrackingCards(bookings) {

    const container =
        document.getElementById(
            'trackingCards'
        );

    container.innerHTML = '';

    for (const booking of bookings) {

        const trackingResponse =
            await fetch(

                `http://localhost:5000/api/bookings/tracking/${booking.id}`,

                {
                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem('token')}`
                    }
                }
            );

        const trackingData =
            await trackingResponse.json();

        container.innerHTML += `

            <div class="tracking-card">

                <div class="tracking-card-header">

                    <h3>

                        ${booking.title}

                    </h3>

                    <span class="status-pill">

                        ${booking.status}

                    </span>

                </div>

                <div class="timeline">

                    ${trackingData.tracking.map(item => `

                        <div class="timeline-item">

                            <div class="timeline-dot"></div>

                            <div class="timeline-status">

                                ${item.status}

                            </div>

                            <div class="timeline-message">

                                ${item.message}

                            </div>

                            <div class="timeline-date">

                                ${new Date(
                                    item.created_at
                                ).toLocaleString()}

                            </div>

                        </div>

                    `).join('')}

                </div>

            </div>
        `;
    }
}

loadTracking();