import { clients, invoices } from "./data.js";
import { fetchQuote } from "./utils.js";

// Dashboard statistics

document.getElementById("totalClients").textContent =
    clients.length;

document.getElementById("totalInvoices").textContent =
    invoices.length;

// Calculate total revenue

const totalRevenue =
    invoices.reduce(
        (total, invoice) =>
            total + invoice.amount,
        0
    );

document.getElementById("totalRevenue").textContent =
    `$${totalRevenue}`;

// Count paid invoices

const paidInvoices =
    invoices.filter(
        invoice => invoice.status === "Paid"
    );

document.getElementById("paidInvoices").textContent =
    paidInvoices.length;

// Count unpaid invoices

const unpaidInvoices =
    invoices.filter(
        invoice => invoice.status === "Unpaid"
    );

document.getElementById("unpaidInvoices").textContent =
    unpaidInvoices.length;

// Display motivational quote

async function displayQuote() {

    try {

        const quote =
            await fetchQuote();

        document
            .getElementById("quoteText")
            .textContent =
            `"${quote.text}"`;

        document
            .getElementById("quoteAuthor")
            .textContent =
            `- ${quote.author}`;

    } catch (error) {

        console.log("Error fetching quote:", error);

        document
            .getElementById("quoteText")
            .textContent =
            "Unable to load quote.";

        document
            .getElementById("quoteAuthor")
            .textContent =
            "";
    }
}

// Run function
displayQuote();