        const listButtons = document.querySelectorAll("input[type=button]");
        let result = document.getElementById("display");
        function setValue(value) {
          if (value == "=") {
            return;
          }
          document.getElementById("display").value += value;
        }

        listButtons.forEach((button) => {
          if (button.value === "=") {
            button.addEventListener("click", () => {
              try {
                result.value = eval(display.value);
              } catch (e) {
                result.value = "Error";
                if (result.value === "Infinity") {
                  result.value = "Error";
                }
              }
            });
          }
          button.addEventListener("click", () => {
            setValue(button.value);
          });
        });