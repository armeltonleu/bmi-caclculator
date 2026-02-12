let metric = document.getElementById("metric");
let imperial = document.getElementById("imperial");
let metricHeight = document.getElementById("calc__metric--height");
let metricWeight = document.getElementById("calc__metric--weight");
let imperialHeightFt = document.getElementById("calc__imperial-height--ft");
let imperialHeightIn = document.getElementById("calc__imperial-height--in");
let imperialWeightSt = document.getElementById("calc__imperial-weight--st");
let imperialWeightLbs = document.getElementById("calc__imperial-weight--lbs");
let resultNumbersValue = document.getElementById("calc__result-numbers-value");
let resultSuggestionsBold = document.getElementById(
  "calc__result-suggestions-bold",
);
let instructions = document.getElementById("calc__instructions");
let finalResults = document.getElementById("calc__result");

let height,
  weight,
  result,
  system = "metric";

function display(element, state) {
  if ((state = "hide")) {
    element.classList.toggle("show");
    console.log(`${element} got class ${state} added to his classlist`);
    element.classList.toggle("hide");
    console.log(`${element} got class ${state} removed from his classlist`);
  }
  if ((state = "show")) {
    element.classList.toggle("hide");
    console.log(`${element} got class ${state} removed from his classlist`);
    element.classList.toggle("show");
    console.log(`${element} got class ${state} added to his classlist`);
  }
}

function bmi(height, weight) {
  if (height > 0 && weight > 0) {
    result = weight / height ** 2;
    resultNumbersValue.textContent = result.toFixed(1);
  } else {
    display(instructions, "show");
    display(finalResults, "hide");
  }
}

metric.addEventListener("change", () => {
  if (metric.checked) {
    system = "metric";
  }
});
imperial.addEventListener("change", () => {
  if (imperial.checked) {
    system = "imperial";
  }
});

if ((system = "metric")) {
  metricListen();
}
if ((system = "imperial")) {
  imperialListen();
}

function metricListen() {
  metricHeight.addEventListener("input", () => {
    if (metricHeight.value.trim().length === 0) {
      console.log("pas de hauteur");
    } else {
      height = metricHeight.value / 100;
    }
    bmi(height, weight);

    display(instructions, "hide");
    display(finalResults, "show");
  });
  metricWeight.addEventListener("input", () => {
    if (metricWeight.value.trim().length === 0) {
      console.log("pas de poids");
    } else {
      weight = metricWeight.value;
    }
    bmi(height, weight);

    display(instructions, "hide");
    display(finalResults, "show");
  });
}

function imperialListen() {
  imperialHeightFt.addEventListener("input", () => {
    if (imperialHeightFt.value.trim().length === 0) {
      console.log("pas de hauteur");
    } else {
      imperialHeightIn.value = (imperialHeightFt.value * 12).toFixed(1);
      height = imperialHeightFt.value / 3.281;
    }
    bmi(height, weight);
  });
  imperialHeightIn.addEventListener("input", () => {
    if (imperialHeightIn.value.trim().length === 0) {
      console.log("pas de hauteur");
    } else {
      imperialHeightFt.value = (imperialHeightIn.value / 12).toFixed(1);
      height = imperialHeightIn.value / 39.37;
    }
    bmi(height, weight);
  });

  imperialWeightLbs.addEventListener("input", () => {
    if (imperialWeightLbs.value.trim().length === 0) {
      console.log("pas de poids");
    } else {
      imperialWeightSt.value = (imperialWeightLbs.value * 14).toFixed(1);
      weight = imperialWeightLbs.value * 453.6;
    }
    bmi(height, weight);
  });
  imperialWeightSt.addEventListener("input", () => {
    if (imperialWeightSt.value.trim().length === 0) {
      console.log("pas de poids");
    } else {
      imperialWeightLbs.value = (imperialWeightSt.value / 14).toFixed(1);
      weight = imperialWeightSt.value * 6.35;
    }
    bmi(height, weight);
  });
}
