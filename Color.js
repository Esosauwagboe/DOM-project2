// Select elements
const colorBox = document.getElementById("color-box");
const changeColorBtn = document.getElementById("change-color-btn");


// Function to generate random color
function getRandomColor() {
  const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
  return randomColor;
}

// Event listener for change color button
changeColorBtn.addEventListener("click", function() {
  const randomColor = getRandomColor();
  colorBox.style.backgroundColor = randomColor;
  
});