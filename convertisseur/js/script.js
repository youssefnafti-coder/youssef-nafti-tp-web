"use strict";

// Length and mass: factor = value of 1 unit in the base unit (meter, kilogram)
const factorUnit = (label, factor) => ({
    label,
    toBase: value => value * factor,
    fromBase: value => value / factor
});

// Temperature: the base unit is Celsius
const categories = {
    length: {
        meter: factorUnit("Meter (m)", 1),
        kilometer: factorUnit("Kilometer (km)", 1000),
        centimeter: factorUnit("Centimeter (cm)", 0.01)
    },
    mass: {
        kilogram: factorUnit("Kilogram (kg)", 1),
        gram: factorUnit("Gram (g)", 0.001),
        tonne: factorUnit("Tonne (t)", 1000)
    },
    temperature: {
        celsius: {
            label: "Celsius (°C)",
            toBase: value => value,
            fromBase: value => value
        },
        fahrenheit: {
            label: "Fahrenheit (°F)",
            toBase: value => (value - 32) * 5 / 9,
            fromBase: value => value * 9 / 5 + 32
        },
        kelvin: {
            label: "Kelvin (K)",
            toBase: value => value - 273.15,
            fromBase: value => value + 273.15
        }
    }
};

// DOM elements
const form = document.querySelector("#converterForm");
const categorySelect = document.querySelector("#category");
const valueInput = document.querySelector("#value");
const fromSelect = document.querySelector("#fromUnit");
const toSelect = document.querySelector("#toUnit");
const swapButton = document.querySelector("#swapButton");
const result = document.querySelector("#result");

// Fill both lists with the units of the chosen category
function fillUnits() {
    const units = categories[categorySelect.value];
    fromSelect.innerHTML = "";
    toSelect.innerHTML = "";

    for (const [key, unit] of Object.entries(units)) {
        for (const select of [fromSelect, toSelect]) {
            const option = document.createElement("option");
            option.value = key;
            option.textContent = unit.label;
            select.appendChild(option);
        }
    }

    // Choose a different target unit by default
    toSelect.value = Object.keys(units)[1];
}

// Display a result or an error message
function showMessage(message, isError) {
    result.textContent = message;

    if (isError) {
        result.classList.add("error");
    } else {
        result.classList.remove("error");
    }
}

function convert() {
    // A number input gives "" when it is empty or not a number
    if (valueInput.value === "") {
        showMessage("Please enter a valid number.", true);
        return;
    }

    const value = Number(valueInput.value);
    const units = categories[categorySelect.value];
    const from = units[fromSelect.value];
    const to = units[toSelect.value];

    const converted = to.fromBase(from.toBase(value));
    // Keep 10 significant digits to hide errors like 0.30000000000000004
    const rounded = Number(converted.toPrecision(10));

    showMessage(`${value} ${from.label} = ${rounded} ${to.label}`, false);
}

function swapUnits() {
    [fromSelect.value, toSelect.value] = [toSelect.value, fromSelect.value];
    convert();
}

// Events
form.addEventListener("submit", event => {
    event.preventDefault();
    convert();
});

categorySelect.addEventListener("change", () => {
    fillUnits();
    convert();
});

valueInput.addEventListener("input", convert);
fromSelect.addEventListener("change", convert);
toSelect.addEventListener("change", convert);
swapButton.addEventListener("click", swapUnits);

// First display
fillUnits();