async function loadInvoices() {

    try {

        const response = await fetch(

            'http://localhost:5000/api/invoices',

            {
                headers: {

                    Authorization:
                        `Bearer ${localStorage.getItem('token')}`
                }
            }
        );

        const data = await response.json();

        renderInvoices(
            data.invoices
        );

        updateKpis(
            data.invoices
        );

    } catch (error) {

        console.log(error);
    }
}

function renderInvoices(invoices) {

    const tableBody =
        document.getElementById(
            'invoiceTableBody'
        );

    tableBody.innerHTML = '';

    invoices.forEach((invoice) => {

        tableBody.innerHTML += `

            <tr>

                <td>
                    #INV-${invoice.id}
                </td>

                <td>
                    ${
                        invoice.booking
                        ?
                        invoice.booking.title
                        :
                        'Service'
                    }
                </td>

                <td>
                    ₹${invoice.amount}
                </td>

                <td>

                    <span class="
                        invoice-status
                        ${invoice.status.toLowerCase()}
                    ">

                        ${invoice.status}

                    </span>

                </td>

                <td>

                    ${new Date(
                        invoice.created_at
                    ).toLocaleDateString()}

                </td>

                <td>

                    <button class="download-btn">

                        Download

                    </button>

                </td>

            </tr>
        `;
    });
}

function updateKpis(invoices) {

    document.getElementById(
        'totalInvoices'
    ).innerText =
        invoices.length;

    document.getElementById(
        'pendingInvoices'
    ).innerText =
        invoices.filter(
            i => i.status === 'Pending'
        ).length;

    document.getElementById(
        'paidInvoices'
    ).innerText =
        invoices.filter(
            i => i.status === 'Paid'
        ).length;

    const total =
        invoices.reduce(

            (sum, invoice) =>
                sum + invoice.amount,

            0
        );

    document.getElementById(
        'totalAmount'
    ).innerText =
        `₹${total}`;
}

loadInvoices();