import { clients, invoices } from "./data.js";

// Populate clients inside the select dropdown
function populateClients() {

    const clientSelect =
        document.getElementById("clientSelect");

    // Keep default option
    clientSelect.innerHTML =
        `<option value="">Select Client</option>`;

    clients.forEach(client => {

        clientSelect.innerHTML += `

        <option value="${client.id}">
            ${client.name}
        </option>

        `;
    });
}

// Add invoice form submit event
document
    .getElementById("invoiceForm")
    .addEventListener("submit", addInvoice);

function addInvoice(event) {

    event.preventDefault();

    const amount =
        Number(document.getElementById("amount").value);

    // Validate amount
    if (amount <= 0 || isNaN(amount)) {

        alert("Please enter a valid amount");
        return;
    }

    const invoice = {

        id: Date.now(),

        clientId: Number(
            document.getElementById("clientSelect").value
        ),

        serviceTitle:
            document.getElementById("serviceTitle").value,

        description:
            document.getElementById("description").value,

        amount: amount,

        date:
            document.getElementById("date").value,

        status: "Unpaid"
    };

    // Add invoice to array
    invoices.push(invoice);

    // Save invoices to localStorage
    localStorage.setItem(
        "invoices",
        JSON.stringify(invoices)
    );

    // Re-render invoices
    renderInvoices();

    // Reset form after submit
    document.getElementById("invoiceForm").reset();
}

// Render invoices in table
function renderInvoices() {

    const invoiceList =
        document.getElementById("invoiceList");

    invoiceList.innerHTML = "";

    invoices.forEach(invoice => {

        const client =
            clients.find(c =>
                c.id === invoice.clientId
            );

        invoiceList.innerHTML += `

        <tr>

            <td>${client ? client.name : "Unknown Client"}</td>

            <td>${invoice.serviceTitle}</td>

            <td>$${invoice.amount}</td>

            <td>${invoice.status}</td>

        </tr>

        `;
    });
}

// Run functions when page loads
populateClients();
renderInvoices();