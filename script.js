
let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");
let sound = new Audio("sounds/click.mp3");
let expression = "";
let calculated = false;

buttons.forEach(button => {

    button.addEventListener("click", () => {
        sound.currentTime = 0;
        sound.play();

        let value = button.innerText;

        if (value === "AC") {
            expression = "";
            calculated = false;
        }

        else if (value === "DEL") {
            expression = expression.slice(0, -1);
            calculated = false;
        }

        else if (value === "=") {
            try {
                if (expression !== "") {
                    let result = eval(expression);

                    expression = Number.isFinite(result)
                        ? String(result)
                        : "Error";

                    calculated = true;
                }
            }
            catch {
                expression = "Error";
                calculated = true;
            }
        }

        else {
            if (expression === "Error" ||
                (calculated && !"+-*/".includes(value))) {
                expression = "";
            }

            expression += value;
            calculated = false;
        }

        display.value = expression;

    });

});
