async function loadOperations() {

    try {

        const response = await fetch(

            'http://localhost:5000/api/bookings',

            {
                headers: {

                    Authorization:
                        `Bearer ${localStorage.getItem('token')}`
                }
            }
        );

        const data = await response.json();

        renderOperations(
            data.bookings
        );

    } catch (error) {

        console.log(error);
    }
}

function renderOperations(bookings) {

    const tableBody =
        document.getElementById(
            'operationsTableBody'
        );

    tableBody.innerHTML = '';

    bookings.forEach((booking) => {

        tableBody.innerHTML += `

            <tr>

                <td>
                    #${booking.id}
                </td>

                <td>
                    ${booking.title}
                </td>

                <td>
                    ${
                        booking.users
                        ?
                        booking.users.name
                        :
                        'Unknown'
                    }
                </td>

                <td>

                    <span class="
                        status-badge
                        ${booking.status.toLowerCase()}
                    ">

                        ${booking.status}

                    </span>

                </td>

                <td>
                    ${booking.progress || 0}%
                </td>

                <td>

                    ${
                        booking.assigned_user
                        ?
                        booking.assigned_user.name
                        :
                        'Not Assigned'
                    }

                </td>

                <td>

                    <div class="action-buttons">

                        <button
                            class="approve-btn"
                            onclick="approveOperation(${booking.id})"
                        >
                            Approve
                        </button>

                        <button
                            class="assign-btn"
                            onclick="assignTechnician(${booking.id})"
                        >
                            Assign
                        </button>

                    </div>

                </td>

            </tr>
        `;
    });
}

async function approveOperation(id) {

    try {

        await fetch(

            `http://localhost:5000/api/bookings/${id}`,

            {
                method: 'PUT',

                headers: {

                    'Content-Type':
                        'application/json',

                    Authorization:
                        `Bearer ${localStorage.getItem('token')}`
                },

                body: JSON.stringify({

                    status: 'Approved',
                    progress: 35
                })
            }
        );

        loadOperations();

    } catch (error) {

        console.log(error);
    }
}

async function assignTechnician(id) {

    const technicianId =
        prompt('Enter Technician ID');

    if (!technicianId) return;

    try {

        await fetch(

            `http://localhost:5000/api/bookings/assign/${id}`,

            {
                method: 'PUT',

                headers: {

                    'Content-Type':
                        'application/json',

                    Authorization:
                        `Bearer ${localStorage.getItem('token')}`
                },

                body: JSON.stringify({

                    technician_id:
                        Number(technicianId)
                })
            }
        );

        loadOperations();

    } catch (error) {

        console.log(error);
    }
}

loadOperations();