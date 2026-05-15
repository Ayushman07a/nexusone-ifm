const supportForm =
    document.getElementById(
        'supportForm'
    );

supportForm.addEventListener(
    'submit',
    async (e) => {

        e.preventDefault();

        try {

            const response = await fetch(

                'http://localhost:5000/api/tickets',

                {
                    method: 'POST',

                    headers: {

                        'Content-Type':
                            'application/json',

                        Authorization:
                            `Bearer ${localStorage.getItem('token')}`
                    },

                    body: JSON.stringify({

                        subject:
                            document.getElementById('subject').value,

                        priority:
                            document.getElementById('priority').value,

                        message:
                            document.getElementById('message').value
                    })
                }
            );

            const data =
                await response.json();

            alert(data.message);

            supportForm.reset();

            loadTickets();

        } catch (error) {

            console.log(error);
        }
    }
);

async function loadTickets() {

    try {

        const response = await fetch(

            'http://localhost:5000/api/tickets',

            {
                headers: {

                    Authorization:
                        `Bearer ${localStorage.getItem('token')}`
                }
            }
        );

        const data = await response.json();

        renderTickets(
            data.tickets
        );

    } catch (error) {

        console.log(error);
    }
}

function renderTickets(tickets) {

    const container =
        document.getElementById(
            'ticketsContainer'
        );

    container.innerHTML = '';

    tickets.forEach((ticket) => {

        container.innerHTML += `

            <div class="ticket-item">

                <h4>

                    ${ticket.subject}

                </h4>

                <p>

                    ${ticket.message}

                </p>

                <div class="ticket-meta">

                    <span class="ticket-badge">

                        ${ticket.priority}

                    </span>

                    <span class="ticket-badge">

                        ${ticket.status}

                    </span>

                </div>

            </div>
        `;
    });
}

loadTickets();