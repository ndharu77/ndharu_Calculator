const display = document.getElementById("display");

function appendValue(value) {

    const allowed = "0123456789+-*/.";

    if (allowed.includes(value)) {
        display.value += value;
    }
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {

    if (display.value === "") {
        alert("Input tidak boleh kosong!");
        return;
    }

    try {
        display.value = eval(display.value);
    } catch {
        alert("Input tidak valid!");
    }
}

function toggleMode() {
    document.body.classList.toggle("dark-mode");
}