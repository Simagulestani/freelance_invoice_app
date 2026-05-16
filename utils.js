// This file contains reusable functions

export function saveClients(clients) {

    // Convert array into string because localStorage stores only strings
    localStorage.setItem(
        "clients",
        JSON.stringify(clients)
    );
}

// This function fetches random clients from API
// Async prevents blocking the whole app while waiting

export async function fetchRandomClients() {

    try {

        // Wait until API request finishes
        const response =
            await fetch(
                "https://randomuser.me/api/?results=5&nat=us"
            );

        const data =
            await response.json();

        // Transform API data into our own structure
        return data.results.map(user => ({

            id: Date.now() + Math.random(),

            name:
                `${user.name.first} ${user.name.last}`,

            email:
                user.email,

            company:
                "Freelance Inc.",

            notes:
                ""

        }));

    }

    // Prevent app crash if API fails
    catch (error) {

        console.log(error);

        return [];
    }
}

// Fetch motivational quote

export async function fetchQuote() {

    try {

        const response =
            await fetch(
                "https://zenquotes.io/api/quotes"
            );

        const data =
            await response.json();

        const randomQuote =
            data[
                Math.floor(
                    Math.random() * data.length
                )
            ];

        return {

            text:
                randomQuote.q,

            author:
                randomQuote.a || "Unknown"
        };

    }

    catch (error) {

        console.log(error);

        return {

            text:
                "Stay motivated and keep coding.",

            author:
                "Unknown"
        };
    }
}