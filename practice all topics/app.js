// arrow functions

// const add = (a, b) => a + b; 

// console.log(add(5, 3)); // Output: 8

// const square = x => x * x;

// console.log(square(4)); // Output: 16

// const checkAge = (age) => {
  // if (age >= 18) {
    // return "Adult";
  // } else {
    // return "Child";
  // }
// };

// onst numbers = [1, 2, 3, 4];
// const doubled = numbers.map(num => num * 2);

// console.log(doubled); // Output: [2, 4, 6, 8]



// DOM introduction:-


// querySelector:


// const target = document.querySelector('.highlight');

// getElementById:


// function changeText() {
  
 //  const element = document.getElementById("main-heading");
 // element.innerHTML = "Hello JavaScript!";
// }

// getElementsByTagName:

// function highlightParagraphs() {

  // const paras = document.getElementsByTagName("p");

 
  // for (let i = 0; i < paras.length; i++) {
   //  paras[i].style.backgroundColor = "yellow";
  // }
// }

// textContent:
// 1. Select the elements
// const messageEl = document.getElementById('message');
// const buttonEl = document.getElementById('updateBtn');


// console.log("Original text:", messageEl.textContent);


// buttonEl.addEventListener('click', () => {
 //  messageEl.textContent = "Welcome back, User!";
  
// });


// innerText:
          // 1. Select the HTML elements using their unique IDs
        // const textBox = document.getElementById("text-box");
        // const readBtn = document.getElementById("read-btn");
        // const updateBtn = document.getElementById("update-btn");

        // 2. Read the text using innerText
        // readBtn.addEventListener("click", function() {
            // Fetching the visible text string from the element
           //  let currentText = textBox.innerText; 
           //  alert("The current text inside the box is: \n" + currentText);
        // });

        // 3. Update the text using innerText
        // updateBtn.addEventListener("click", function() {
            // Assigning a new string value to overwrite the content
            // textBox.innerText = "Success! The text has been updated using JavaScript.";
        // });





// innerHTML:

// function updateContent() {
  // 1. Select the element
  // const box = document.getElementById('container');

  // 2. Set the innerHTML (can include text and tags)
  // box.innerHTML = "<h2>Success!</h2><p>The content has been updated.</p>";
// }



// DOM Manipulation:-

// createElement:

// function addItem() {
 
  // const list = document.getElementById("myList");

 
  // const newItem = document.createElement("li");
  
  /
  // newItem.textContent = "New Dynamic Item";

  
  // list.appendChild(newItem);
// }


// appendChild:
// function addItem() {
  
 //  const list = document.getElementById("myList");


  // const newItem = document.createElement("li");
  
 
 // newItem.textContent = "New Dynamic Item";

 
 //  list.appendChild(newItem);
// }

 
// removeChild:

// const parent = document.getElementById("parent");
// const child = document.getElementById("child");
// const throwawayNode = parent.removeChild(child)

// classList:



// add:

