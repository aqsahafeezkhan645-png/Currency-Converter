const BASE_URL =
  "https://latest.currency-api.pages.dev/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const message = document.querySelector(".message");


// ================= UPDATE FLAG =================

const updateflag = (element) => {

  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc =
    `https://flagsapi.com/${countryCode}/flat/64.png`;

  let img =
    element.parentElement.querySelector("img");  img.src = newSrc;
};


// ================= DROPDOWNS =================

for (let select of dropdowns) {

  for (let currCode in countryList) {

    let newOption = document.createElement("option");

    newOption.innerText = currCode;

    newOption.value = currCode;

    // default values

    if (select.name === "from" && currCode === "USD") {
      newOption.selected = true;
    }

    else if (select.name === "to" && currCode === "PKR") {
      newOption.selected = true;
    }

    select.append(newOption);
  }

  select.addEventListener("change", (evt) => {
    updateflag(evt.target);
  });
}


// ================= BUTTON =================

btn.addEventListener("click", async (evt) => {

  evt.preventDefault();

  let amount = document.querySelector(".amount input");

  let amountVal = parseFloat(amount.value);

  if (isNaN(amountVal) || amountVal < 1) {

    amountVal = 1;

    amount.value = "1";
  }

  // API URL

  const URL =
    `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;

  // fetch data

  let response = await fetch(URL);

  let data = await response.json();

  // exchange rate

  let rate =
    data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

  // final amount

  let finalAmount = amountVal * rate;

  // display

  message.innerText =
    `${amountVal} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`;
});