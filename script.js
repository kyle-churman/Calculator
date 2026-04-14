const display = document.querySelector("#display");
const clickableButtons = document.querySelector(".buttons");

function sum(equation) {
    // "equation" will look like "4+6", so we split it into ["4", "6"]
    const [num1, num2] = equation.split("+");
    let result = Number(num1) + Number(num2);

    // Round to 8 decimal places
    result = Math.round(result * 1e8) / 1e8;
    return result;
}

function subtract(equation) {
    const [num1, num2] = equation.split("-");
    let result = Number(num1) - Number(num2);

    result = Math.round(result * 1e8) / 1e8;
    return result;
}

function multiply(equation) {
    const [num1, num2] = equation.split("*");
    let result = Number(num1) * Number(num2);

    result = Math.round(result * 1e8) / 1e8;
    return result;
}

function divide(equation) {
    const [num1, num2] = equation.split("/");
    let result = Number(num1) / Number(num2);

    result = Math.round(result * 1e8) / 1e8;
    return result;
}

// Event listener for all buttons
clickableButtons.addEventListener("click", (event) => {
    let target = event.target;

    switch (target.textContent) {
        // Full reset button
        case "AC":
            display.textContent = "0";
            display.classList.remove("result");
            break;
        case "0":
        case "1":
        case "2":
        case "3":
        case "4":
        case "5":
        case "6":
        case "7":
        case "8":
        case "9":
            // After getting a result add "result" class to the display. While this class is active, pressing 0-9 will input that number into the display and serves as a reset.
            // If the user instead presses either "+", "-", "*", or "/", it will append the operator to the end of the display.
            // e.g. The user inputs 25+5 and presses "=". 30 will pop up on the display, if they then press "+", the display will show 30+ and they can then input another number.
            if (display.classList.contains("result")) {
                display.textContent = target.textContent;
                display.classList.remove("result");
                break;
            } else
                // Example: prevents "09" from being displayed if 9 is clicked, also prevents multiple 0's from being displayed without a .
                if (display.textContent === "0") {
                    display.textContent = "";
                }
            display.textContent += target.textContent;
            break;

        case "+":
            if (display.classList.contains("result")) {
                display.classList.remove("result");
            }

            if (!display.textContent.includes("+")) {
                display.textContent += target.textContent;
            } break;

        case "-":
            if (display.classList.contains("result")) {
                display.classList.remove("result");
            }

            // Prevents "-0" from being displayed and allows "-" to be used as a negative sign e.g. "-7 + 3 = -4"
            if (display.textContent === "0") {
                display.textContent = "-";
            } else {
                display.textContent += target.textContent;
            } break;
        case "*":
        case "/":
            if (display.classList.contains("result")) {
                display.classList.remove("result");
            }
            display.textContent += target.textContent;
            break;

        case ".":
            // Prevents multiple decimal points from being displayed e.g. "1.1.1" or "1..1"
            if (!display.textContent.includes(".")) {
                display.textContent += target.textContent;
            } else {
                // If the display text already includes a decimal point, check for an arithmetic operator to allow a second decimal point after the operator
                let operator = null;
                if (display.textContent.includes("+")) {
                    operator = "+";
                } else if (display.textContent.includes("-")) {
                    operator = "-";
                } else if (display.textContent.includes("*")) {
                    operator = "*";
                } else if (display.textContent.includes("/")) {
                    operator = "/";
                }
                // If an operator was found, split the display text at the found operator e.g. "1.1 + 1" will become ["1.1", "1"]
                let afterOperator = display.textContent.split(operator);
                // Check if the part of the display text after the operator includes a decimal point
                if (!afterOperator[1].includes(".")) {
                    // If not, append the decimal point to the display text
                    display.textContent += target.textContent;
                }
            }
            break;
        case "=":
            let equation = display.textContent;

            if (display.textContent.includes("+")) {
                display.textContent = sum(equation);
                display.classList.add("result");
            }
            else if (display.textContent.includes("-")) {
                display.textContent = subtract(equation);
                display.classList.add("result");
            }
            else if (display.textContent.includes("*")) {
                display.textContent = multiply(equation);
                display.classList.add("result");
            }
            else if (display.textContent.includes("/")) {
                display.textContent = divide(equation);
                display.classList.add("result");
            } else {
                break;
            }
    }
})