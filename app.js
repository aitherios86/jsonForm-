// Target form and display elements 
const form = document.querySelector('#jsonForm');
const output = document.querySelector('#jsonOutput ');

// listen for the form submission 
form.addEventListener('submit', (e)=>{
    //Prevent page reload
    e.preventDefault();

    // Grab text field value
   const inputVal= document.querySelector('#username').value;

    //package it into a SJON object box 
    const userData = {
        username: inputVal,
        generateAt: new Date().toLocaleDateString()
    };

    //convert to string and show on screen 
    output.textContent = JSON.stringify(userData, null, 2);
})