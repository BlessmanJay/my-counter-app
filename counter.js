// Activating Strict Mode
"use strict";

// UI update variable
const updateUi = document.querySelector("span");

// Default count
let count = 0;

// Increment function
const countDisplay = function () {
  count++;
  console.log(count);

  updateDisplay();

  return countDisplay;
};

// Decrement function
const decreaseDisplay = function () {
  count--;
  console.log(count);

  updateDisplay();

  return decreaseDisplay;
};

// Reset function
const resetDisplay = function () {
  count = 0;
  console.log(count);

  //   updateUi.textContent = count;
  updateDisplay();
};

// Update the UI
const updateDisplay = function () {
  updateUi.textContent = count;
};

// Increment Event handler function
document.querySelector(".increase").addEventListener("click", countDisplay);

// Decrement Event handler function
document.querySelector(".decrease").addEventListener("click", decreaseDisplay);

// Reset Event handler function
document.querySelector(".reset").addEventListener("click", resetDisplay);

// Timer (optional)
function setTimer() {
  console.log("STOP HERE! It's 10 seconds already.");
}
