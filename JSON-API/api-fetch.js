// PART 5: PRACTICAL PROJECT EXAMPLE

// 24. How to fetch and display API data on a website

// Step 1. HTML

// <!DOCTYPE html>
// <html>
// <head>
//     <title>User App</title>
// </head>
// <body>

//     <h1>User List</h1>

//     <button onclick="getUsers()">
//         Get Users
//     </button>

//     <div id="users"></div>

//     <script src="script.js"></script>

// </body>
// </html>


// Step 2. JavaScript
// async function getUsers() {

//     try {

//         const response = await fetch(
//             "https://jsonplaceholder.typicode.com/users"
//         );

//         if (!response.ok) {
//             throw new Error("Failed to fetch users");
//         }

//         const users = await response.json();

//         const userContainer =
//             document.getElementById("users");

//         userContainer.innerHTML = "";

//         users.forEach((user) => {

//             const div = document.createElement("div");

//             div.innerHTML = `
//                 <h3>${user.name}</h3>
//                 <p>${user.email}</p>
//                 <p>${user.address.city}</p>
//             `;

//             userContainer.appendChild(div);

//         });

//     } catch (error) {

//         console.log(error.message);

//     }

// }

// Step 3. How does this project work?
// 1. User clicks the Get Users button.
// 2. getUsers() function gets called.
// 3. fetch() sends an API request.
// 4. Server returns JSON data.
// 5. response.json() converts the response into JavaScript data.
// 6. forEach() loops through the users.
// 7. createElement() creates HTML elements.
// 8. appendChild() displays the users on the page.
