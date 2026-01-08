const BASE_URL = "https://cdn.jsdeliver.net/gh/fawazahned0/currency-api@1/latest/currencies/usd/innerHeight.json";

const dropdowns = document.querySelector(".dropdown select");

for(let select in countryList) {
    for (currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        select.append(newOption);
    }
}