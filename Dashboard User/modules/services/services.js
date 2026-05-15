const form =
    document.getElementById(
        'serviceForm'
    );

form.addEventListener(
    'submit',
    async (e) => {

        e.preventDefault();

        try {

            const response = await fetch(

                'http://localhost:5000/api/bookings',

                {
                    method: 'POST',

                    headers: {

                        'Content-Type':
                            'application/json',

                        Authorization:
                            `Bearer ${localStorage.getItem('token')}`
                    },

                    body: JSON.stringify({

                        title:
                            document.getElementById('title').value,

                        category:
                            document.getElementById('category').value,

                        priority:
                            document.getElementById('priority').value,

                        description:
                            document.getElementById('description').value
                    })
                }
            );

            const data =
                await response.json();

            alert(data.message);

            loadRequests();

            form.reset();

        } catch (error) {

            console.log(error);
        }
    }
);

async function loadRequests() {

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

        renderRequests(
            data.bookings
        );

    } catch (error) {

        console.log(error);
    }
}

function renderRequests(requests) {

    const container =
        document.getElementById(
            'requestsContainer'
        );

    container.innerHTML = '';

    requests.forEach((request) => {

        container.innerHTML += `

            <div class="request-item">

                <h4>

                    ${request.title}

                </h4>

                <p>

                    ${request.description || 'No description'}

                </p>

                <div class="request-meta">

                    <span class="
                        request-badge
                        ${request.priority
                            ?
                            request.priority.toLowerCase()
                            :
                            'medium'
                        }
                    ">

                        ${
                            request.priority
                            || 'Medium'
                        }

                    </span>

                    <span class="request-badge">

                        ${request.status}

                    </span>

                </div>

            </div>
        `;
    });
}

loadRequests();