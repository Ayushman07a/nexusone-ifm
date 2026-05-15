async function loadDocuments() {

    try {

        const response = await fetch(

            'http://localhost:5000/api/documents',

            {
                headers: {

                    Authorization:
                        `Bearer ${localStorage.getItem('token')}`
                }
            }
        );

        const data = await response.json();

        renderDocuments(
            data.documents
        );

        updateKpis(
            data.documents
        );

    } catch (error) {

        console.log(error);
    }
}

function renderDocuments(documents) {

    const tableBody =
        document.getElementById(
            'documentsTableBody'
        );

    tableBody.innerHTML = '';

    documents.forEach((document) => {

        tableBody.innerHTML += `

            <tr>

                <td>

                    ${document.name}

                </td>

                <td>

                    ${document.category}

                </td>

                <td>

                    ${new Date(
                        document.created_at
                    ).toLocaleDateString()}

                </td>

                <td>

                    ${document.size || '2.4 MB'}

                </td>

                <td>

                    <div class="document-actions">

                        <button class="view-btn">

                            View

                        </button>

                        <button class="download-btn">

                            Download

                        </button>

                    </div>

                </td>

            </tr>
        `;
    });
}

function updateKpis(documents) {

    document.getElementById(
        'totalDocuments'
    ).innerText =
        documents.length;

    document.getElementById(
        'invoiceDocuments'
    ).innerText =
        documents.filter(
            d => d.category === 'Invoice'
        ).length;

    document.getElementById(
        'reportDocuments'
    ).innerText =
        documents.filter(
            d => d.category === 'Report'
        ).length;

    document.getElementById(
        'contractDocuments'
    ).innerText =
        documents.filter(
            d => d.category === 'Contract'
        ).length;
}

loadDocuments();