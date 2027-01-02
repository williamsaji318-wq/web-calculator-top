const display = document.querySelector("#display");
const deletes = document.querySelector("#delete");
const clear = document.querySelector("#clear");
const dot = document.querySelector("#dot");
const zero = document.querySelector("#zero");
const equal = document.querySelector("#equal");
/* arrays */
const numbers = Array.from(document.querySelectorAll(".number"));
const operators = Array.from(document.querySelectorAll(".operator"));

for (const item of numbers) {
    item.addEventListener('click', () => {
        if (display.textContent.length < 19) {
            if (+(display.textContent) === 0 ) {
            return  display.textContent = item.textContent;
            } else display.textContent += item.textContent
         } else alert("ERROR max no of digits reached");
    })
}

