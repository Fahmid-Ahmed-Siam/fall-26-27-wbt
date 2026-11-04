function add(a, b) {
    return a + b;
}
function calculateSum() {
    let num1 = 6;
    let num2 = 5;
    let sum = add(num1, num2);
    document.getElementById("result").innerHTML = "Result: " + sum;
    console.log("Result:", sum);
}