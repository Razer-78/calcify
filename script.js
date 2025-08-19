const display = document.getElementById("display-area");
let currentInput = "";


document.querySelectorAll(".buttons div").forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "AC") {
      
      currentInput = "";
      updateDisplay("0");
    } 
    else if (value === "=") {
      
      try {
        let expression = currentInput
          .replace(/×/g, "*")
          .replace(/÷/g, "/");

        currentInput = eval(expression).toString();
        updateDisplay(currentInput);
      } catch {
        updateDisplay("Error");
        currentInput = "";
      }
    } 
    else if (value === "+/-") {
      
      if (currentInput) {
        if (!isNaN(currentInput)) {
          currentInput = (-parseFloat(currentInput)).toString();
        } else {
          
          let match = currentInput.match(/(-?\d+\.?\d*)$/);
          if (match) {
            let number = match[0];
            let toggled = (-parseFloat(number)).toString();
            currentInput = currentInput.slice(0, -number.length) + toggled;
          }
        }
        updateDisplay(currentInput);
      }
    }
    else {
      
      currentInput += value;
      updateDisplay(currentInput);
    }
  });
});


function updateDisplay(value) {
  display.textContent = value;
}