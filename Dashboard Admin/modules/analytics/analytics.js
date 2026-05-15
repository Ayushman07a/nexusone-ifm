async function loadAnalytics() {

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

        updateKpis(
            data.analytics
        );

        renderCharts(
            data.analytics
        );

    } catch (error) {

        console.log(error);
    }
}

function updateKpis(data) {

    document.getElementById(
        'revenueGrowth'
    ).innerText =
        '+18%';

    document.getElementById(
        'completionRate'
    ).innerText =
        '92%';

    document.getElementById(
        'responseTime'
    ).innerText =
        '1.8h';

    document.getElementById(
        'efficiencyRate'
    ).innerText =
        '95%';
}

function renderCharts(data) {

    /* REVENUE CHART */

    new Chart(

        document.getElementById(
            'revenueChart'
        ),

        {
            type: 'line',

            data: {

                labels: [
                    'Jan',
                    'Feb',
                    'Mar',
                    'Apr',
                    'May'
                ],

                datasets: [{

                    label: 'Revenue',

                    data: [
                        12000,
                        18000,
                        24000,
                        32000,
                        41000
                    ],

                    borderColor: '#F26722',

                    tension: 0.4
                }]
            }
        }
    );

    /* OPERATIONS CHART */

    new Chart(

        document.getElementById(
            'operationsAnalyticsChart'
        ),

        {
            type: 'bar',

            data: {

                labels: [
                    'Pending',
                    'Approved',
                    'Assigned',
                    'Completed'
                ],

                datasets: [{

                    label: 'Operations',

                    data: [
                        12,
                        28,
                        17,
                        49
                    ],

                    backgroundColor: [
                        '#F59E0B',
                        '#3B82F6',
                        '#8B5CF6',
                        '#10B981'
                    ]
                }]
            }
        }
    );

    /* WORKFORCE CHART */

    new Chart(

        document.getElementById(
            'workforceChart'
        ),

        {
            type: 'doughnut',

            data: {

                labels: [
                    'Available',
                    'Busy'
                ],

                datasets: [{

                    data: [
                        18,
                        9
                    ],

                    backgroundColor: [
                        '#10B981',
                        '#F26722'
                    ]
                }]
            }
        }
    );

    /* TICKETS CHART */

    new Chart(

        document.getElementById(
            'ticketsChart'
        ),

        {
            type: 'line',

            data: {

                labels: [
                    'Mon',
                    'Tue',
                    'Wed',
                    'Thu',
                    'Fri'
                ],

                datasets: [{

                    label: 'Resolved Tickets',

                    data: [
                        5,
                        9,
                        7,
                        12,
                        15
                    ],

                    borderColor: '#09253F',

                    tension: 0.4
                }]
            }
        }
    );
}

loadAnalytics();