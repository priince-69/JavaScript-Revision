//!  getElementById()

//?  Purpose: Selects an HTML element using its unique ID.

//* const heading = document.getElementById("heading");

// console.log(heading);
// console.log(heading.textContent);

// Output:
// <h1 id="heading">JavaScript DOM</h1>
// JavaScript DOM


//* - Selects an element using its ID.
// - Returns a single element.
// - Returns null if no matching ID exists.
// Remember: Use #? No! You pass only the ID name, without #.



//! getElementsByClassName()

//? Purpose: Selects all HTML elements having the specified class name.

//* const elements = document.getElementsByClassName("info");

// console.log(elements);
// console.log(elements[0].textContent);
// console.log(elements[1].textContent);
// console.log(elements[2].textContent);


//* Output:
// Learning JavaScript
// Learning React
// Learning Next.js


//* - Returns an HTMLCollection.
// - It is a live collection.
// - Access individual elements using indexes.

//* For example:
// elements[0]; // First paragraph
// elements[1]; // Second paragraph
// elements[2]; // Third paragraph




//! getElementsByTagName()

//? Purpose: Selects all HTML elements using their tag name.

//* const paragraphs = document.getElementsByTagName("p");

// console.log(paragraphs);
// console.log(paragraphs.length);


// Output:
// HTMLCollection(3)
// 3


//* You can access individual elements:
// console.log(paragraphs[0].textContent);
// console.log(paragraphs[1].textContent);


// Output:
// Learning JavaScript
// Learning React


// - Returns an HTMLCollection.
// - It is a live collection.
// - You can select elements using tag names like p, h1, div, button, etc.




//! querySelector()

//? Purpose: Selects the FIRST element that matches a CSS selector.

//* const firstParagraph = document.querySelector(".info");

// console.log(firstParagraph.textContent);


// Output:
// Learning JavaScript


// You can use different CSS selectors:
// document.querySelector("#heading");  // ID
// document.querySelector(".info");     // Class
// document.querySelector("p");        // Tag
// document.querySelector(".btn");     // Class


// - Returns only the first matching element.
// - Returns null if no match is found.
// - Supports CSS selectors.






//! querySelectorAll()

//* Purpose: Selects ALL elements that match a CSS selector.

//* const allParagraphs = document.querySelectorAll(".info");

// console.log(allParagraphs);
// console.log(allParagraphs.length);


// Output:
// NodeList(3)
// 3


// You can iterate using forEach():
// allParagraphs.forEach((element) => {
//     console.log(element.textContent);
// });


// Output:
// Learning JavaScript
// Learning React
// Learning Next.js


// - Returns a NodeList.
// - It is static (doesn't automatically update when the DOM changes).
// - Supports CSS selectors.
// - Supports forEach().



//! More examples of event listeners

//? Mouseover event

// element.addEventListener("mouseover", function() {
//     console.log("Mouse is over the element");
// });


//? Keyboard event

// document.addEventListener("keydown", function(event) {
//     console.log("You pressed: " + event.key);
// });


//? Input event

// const input = document.getElementById("username");

// input.addEventListener("input", function(event) {
//     console.log(event.target.value);
// });


//? Form submission event

// const form = document.getElementById("myForm");

// form.addEventListener("submit", function(event) {
//     event.preventDefault();
//     console.log("Form submitted!");
// });


