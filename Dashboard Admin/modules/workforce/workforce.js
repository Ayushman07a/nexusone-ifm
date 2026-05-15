async function loadWorkforce() {

    try {

        const response = await fetch(

            'http://localhost:5000/api/users',

            {
                headers: {

                    Authorization:
                        `Bearer ${localStorage.getItem('token')}`
                }
            }
        );

        const data = await response.json();

        const technicians =
            data.users.filter(
                user =>
                    user.role === 'TECHNICIAN'
            );

        renderWorkforce(
            technicians
        );

        updateStats(
            technicians
        );

    } catch (error) {

        console.log(error);
    }
}

function renderWorkforce(technicians) {

    const tableBody =
        document.getElementById(
            'workforceTableBody'
        );

    tableBody.innerHTML = '';

    technicians.forEach((tech) => {

        const assignments =
            tech.assigned_bookings
            ?
            tech.assigned_bookings.length
            :
            0;

        const status =
            assignments > 0
            ?
            'busy'
            :
            'available';

        tableBody.innerHTML += `

            <tr>

                <td>
                    #${tech.id}
                </td>

                <td>
                    ${tech.name}
                </td>

                <td>
                    ${tech.email}
                </td>

                <td>
                    ${assignments}
                </td>

                <td>

                    <span class="
                        tech-status
                        ${status}
                    ">

                        ${status}

                    </span>

                </td>

                <td>

                    <div class="tech-actions">

                        <button class="view-btn">
                            View
                        </button>

                        <button class="assign-btn">
                            Assign
                        </button>

                    </div>

                </td>

            </tr>
        `;
    });
}

function updateStats(technicians) {

    document.getElementById(
        'totalTechs'
    ).innerText =
        technicians.length;

    const busy =
        technicians.filter(
            tech =>
                tech.assigned_bookings &&
                tech.assigned_bookings.length > 0
        ).length;

    document.getElementById(
        'activeAssignments'
    ).innerText =
        busy;

    document.getElementById(
        'availableTechs'
    ).innerText =
        technicians.length - busy;
}

loadWorkforce();