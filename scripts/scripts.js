let selectedModel = "Crystal";
let rentalDays = 0;

function updateTotal() {
    let dailyRate = 0;

    if (selectedModel === "Crystal") {
        dailyRate = 135;
    } else {
        dailyRate = 220;
    }

    let totalPrice = rentalDays * dailyRate;
    document.getElementById("calculated-cost").innerText = totalPrice.toFixed(2);
}

function changeModel() {
    if (selectedModel === "Crystal") {
        selectedModel = "Galaxy";
        document.getElementById("model-text").innerText = "Model Galaxy";
    } else {
        selectedModel = "Crystal";
        document.getElementById("model-text").innerText = "Model Crystal";
    }

    updateTotal();
}

function changeDays() {
    let userEntry = prompt("Enter the number of rental days:");

    if (userEntry === null) {
        return;
    }

    let convertedDays = Number(userEntry);

    if (isNaN(convertedDays) || convertedDays < 0) {
        alert("Please enter a valid number of days.");
        return;
    }

    rentalDays = convertedDays;
    document.getElementById("duration-text").innerText = rentalDays;
    updateTotal();
}

document.getElementById("model-button").addEventListener("click", changeModel);
document.getElementById("duration-button").addEventListener("click", changeDays);