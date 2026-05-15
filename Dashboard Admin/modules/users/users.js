async function loadUsers() {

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

        renderUsers(
            data.users
        );

        updateAnalytics(
            data.users
        );

    } catch (error) {

        console.log(error);
    }
}

function renderUsers(users) {

    const tableBody =
        document.getElementById(
            'usersTableBody'
        );

    tableBody.innerHTML = '';

    users.forEach((user) => {

        tableBody.innerHTML += `

            <tr>

                <td>
                    #${user.id}
                </td>

                <td>
                    ${user.name}
                </td>

                <td>
                    ${user.email}
                </td>

                <td>

                    <span class="
                        role-badge
                        ${user.role.toLowerCase()}
                    ">

                        ${user.role}

                    </span>

                </td>

                <td>

                    ${
                        user.bookings
                        ?
                        user.bookings.length
                        :
                        0
                    }

                </td>

                <td>
                    Active
                </td>

                <td>

                    <div class="user-actions">

                        <button class="view-btn">
                            View
                        </button>

                        <button class="suspend-btn">
                            Suspend
                        </button>

                    </div>

                </td>

            </tr>
        `;
    });
}

function updateAnalytics(users) {

    document.getElementById(
        'totalUsers'
    ).innerText =
        users.length;

    document.getElementById(
        'totalClients'
    ).innerText =
        users.filter(
            u => u.role === 'USER'
        ).length;

    document.getElementById(
        'totalTechnicians'
    ).innerText =
        users.filter(
            u => u.role === 'TECHNICIAN'
        ).length;

    document.getElementById(
        'totalAdmins'
    ).innerText =
        users.filter(
            u => u.role === 'ADMIN'
        ).length;
}

loadUsers();