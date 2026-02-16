// Js file to demonstrate the various js operators and switch case 
// construct to create a simple calc

function calculate()
{
    const num1 = parseInt(document.getElementById('txtFirstNum').value);
    const num2 = parseInt(document.getElementById('txtSecondNum').value);
    const operation = document.getElementById('txtsltOperation').value;

    let result = "";

    switch(operation)
    {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            result = num2 !== 0 ? num1 / num2 : "Cannot divide by 0";
            break;
        case "%":
            result = num1 % num2;
            break;
        case "^":
            result = num1 ** num2;
            break;
        default:
            alert("Please select add, subtract, multiply, divide, modulus or power");
            result = "";
            break;
    }

    document.getElementById('txtAnswer').value = result;
}
