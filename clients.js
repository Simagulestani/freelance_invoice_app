// this is the main logic file, we need to import because modular programming separates responsibilities.

import { clients } from "./data.js";

import {
    saveClients,
    fetchRandomClients
}
from "./utils.js";



// Fetch initial clients from API
async function initializeClients() {

    try {

        // Prevent adding 5 new users on every refresh
        if(clients.length === 0) {

            const apiClients =
                await fetchRandomClients();

            // Spread operator adds all API clients into array
            clients.push(...apiClients);

            saveClients(clients);
        }

        renderClients();
    }

    catch(error) {

        console.log(error);
    }
}



// Render clients dynamically into table
function renderClients() {

    const clientList =
        document.getElementById("clientList");

    clientList.innerHTML = "";

    // forEach loops through every client object
    clients.forEach(client => {

        clientList.innerHTML += `

        <tr>

            <td>${client.name}</td>

            <td>${client.email}</td>

            <td>${client.company}</td>

            <td>

                <button
                    class="editBtn"
                    data-id="${client.id}">

                    Edit

                </button>

                <button
                    class="deleteBtn"
                    data-id="${client.id}">

                    Delete

                </button>

            </td>

        </tr>

        `;
    });
}



// Add new client form submission
document
.getElementById("clientForm")
.addEventListener("submit", addClient);



// Add new client
function addClient(event) {

    // Prevent page refresh
    event.preventDefault();

    const name =
        document.getElementById("name").value;

    const email =
        document.getElementById("email").value;

    const company =
        document.getElementById("company").value;

    const notes =
        document.getElementById("notes").value;

    // Email validation pattern
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)) {

        alert("Please enter valid email");

        return;
    }

    // Required fields validation
    if(name === "" || email === "") {

        alert("These fields are required!");

        return;
    }

    const newClient = {

        // Generate unique ID
        id: Date.now(),

        name,

        email,

        company,

        notes
    };

    // Add new client into array
    clients.push(newClient);

    saveClients(clients);

    renderClients();

    // Clear form after submission
    document
    .getElementById("clientForm")
    .reset();
}



// Delete button event listener
document.addEventListener("click", function(event) {

    if(event.target.classList.contains("deleteBtn")) {

        // dataset gets the clicked button ID
        const id =
            Number(event.target.dataset.id);

        deleteClient(id);
    }
});



// Delete client function
function deleteClient(id) {

    // filter creates a new array
    const updatedClients =
        clients.filter(client =>

            // Keep every client except deleted one
            client.id !== id
        );

    // Clear original array
    clients.length = 0;

    // Add updated clients back
    clients.push(...updatedClients);

    saveClients(clients);

    renderClients();
}



// Edit button event listener
document.addEventListener("click", function(event) {

    if(event.target.classList.contains("editBtn")) {

        const id =
            Number(event.target.dataset.id);

        editClient(id);
    }
});



// Edit client function
function editClient(id) {

    // find returns matching object
    const client =
        clients.find(client =>
            client.id === id
        );

    const updatedName =
        prompt(
            "Enter new name",
            client.name
        );

    const updatedEmail =
        prompt(
            "Enter new email",
            client.email
        );

    // Validate updated email
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(updatedEmail)) {

        alert("Please enter valid email");

        return;
    }

    if(updatedName && updatedEmail) {

        // Update object values
        client.name = updatedName;

        client.email = updatedEmail;

        saveClients(clients);

        renderClients();
    }
}



// Sort clients alphabetically
function sortClients() {

    clients.sort((a, b) =>

        a.name.localeCompare(b.name)
    );

    renderClients();
}



// Sort button event listener
document
.getElementById("sortBtn")
.addEventListener("click", sortClients);



// Initialize page
initializeClients();