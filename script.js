function calculate(operator) {
    var a = document.getElementById("num1").value;
    var b = document.getElementById("num2").value;
    var result = document.getElementById("result");

    if (a == "" || b == "") {
        result.innerHTML = "Please enter both numbers";
        return;
    }

    a = Number(a);
    b = Number(b);
    var answer;

    if (operator == "+") {
        answer = a + b;
    } else if (operator == "-") {
        answer = a - b;
    } else if (operator == "*") {
        answer = a * b;
    } else {
        if (b == 0) {
            result.innerHTML = "Cannot divide by zero";
            return;
        }
        answer = a / b;
    }

    result.innerHTML = "Result: " + answer;
}