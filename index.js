let ip = document.getElementById("in");
let op = document.getElementById("out");

// Handle keyboard input
document.addEventListener("keydown", event => {
    if ("1234567890+-*/".includes(event.key)) {
        ip.value += event.key;
    } else if (event.key === "Enter") {
        try {
            op.value = eval(ip.value);
        } catch {
            op.value = "Error";
        }
    } else if (event.key === "Backspace") {
        ip.value = ip.value.slice(0, -1);
    }
});

// Handle button clicks
document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", e => {
        e.preventDefault();
        let val = e.target.textContent;
        if (val === "=") {
            try {
                op.value = eval(ip.value);
            } catch {
                op.value = "Error";
            }
        } else if (val === "C") {
            ip.value = "";
            op.value = "";
        } else {
            ip.value += val;
        }
    });
});