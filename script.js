function openCalculator() {
    document.getElementById("calculator").style.display = "block";
}

function closeCalculator() {
    document.getElementById("calculator").style.display = "none";
}

function press(val) {
    document.getElementById("result").value += val;
}

function calculate() {
    let x = document.getElementById("result").value;
    document.getElementById("result").value = eval(x);
}

function clearDisplay() {
    document.getElementById("result").value = "";
}