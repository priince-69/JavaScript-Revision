//! Promise.all()

// const p1 = Promise.resolve("User Data");
// const p2 = Promise.resolve("Product Data");
// const p3 = Promise.resolve("Order Data");

// Promise.all([p1, p2, p3])
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log(error);
//     });

//? Output:
// [
//     "User Data",
//     "Product Data",
//     "Order Data"
// ]



//! Promise.race()

// const p1 = new Promise((resolve) => {
//     setTimeout(() => resolve("First"), 2000);
// });

// const p2 = new Promise((resolve) => {
//     setTimeout(() => resolve("Second"), 1000);
// });

// Promise.race([p1, p2])
//     .then((result) => {
//         console.log(result);
//     });


//? Output:
// Second




//! Promise.allSettled()

// const p1 = Promise.resolve("Success");

// const p2 = Promise.reject("Failed");

// const p3 = Promise.resolve("Completed");

// Promise.allSettled([p1, p2, p3])
//     .then((result) => {
//         console.log(result);
//     });


//? Output (simplified):
// [
//     { status: "fulfilled", value: "Success" },
//     { status: "rejected", reason: "Failed" },
//     { status: "fulfilled", value: "Completed" }
// ]





//! Promise.any()

// const p1 = Promise.reject("Failed 1");

// const p2 = new Promise((resolve) => {
//     setTimeout(() => resolve("Success 2"), 2000);
// });

// const p3 = new Promise((resolve) => {
//     setTimeout(() => resolve("Success 3"), 1000);
// });

// Promise.any([p1, p2, p3])
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log(error);
//     });


//? Output:
// Success 3


//! Difference between Callback, Promise, and Async/Await



//? 1. Callback

// function getData(callback) {
//     setTimeout(() => {
//         callback("Data received");
//     }, 1000);
// }

// getData((result) => {
//     console.log(result);
// });


//? 2. Promise

// function getData() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("Data received");
//         }, 1000);
//     });
// }

// getData().then((result) => {
//     console.log(result);
// });


//? 3. Async/Await

// function getData() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("Data received");
//         }, 1000);
//     });
// }

// async function displayData() {
//     const result = await getData();
//     console.log(result);
// }

// displayData();


// All three approaches can handle asynchronous operations, but Promises and Async/Await make complex asynchronous flows easier to manage.