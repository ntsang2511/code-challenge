const pricesUrl = "https://interview.switcheo.com/prices.json";
let tokens = {};
let tokenList = [];

async function loadTokens() {
  try {
    const res = await fetch(pricesUrl);
    tokenList = await res.json();
    tokenList = tokenList.filter(t => t.price !== null);
    tokens = {};
    tokenList.forEach(t => tokens[t.currency] = t.price);
    populateSelects();
  } catch (err) {
    console.error("Error loading tokens", err);
  }
}

function populateSelects() {
  const fromSelect = document.getElementById("fromToken");
  const toSelect = document.getElementById("toToken");

  tokenList.forEach(token => {
    const option1 = document.createElement("option");
    option1.value = token.currency;
    option1.textContent = token.currency;
    fromSelect.appendChild(option1);

    const option2 = document.createElement("option");
    option2.value = token.currency;
    option2.textContent = token.currency;
    toSelect.appendChild(option2);
  });

  fromSelect.value = "USD" in tokens ? "USD" : tokenList[0].currency;
  toSelect.value = "SWTH" in tokens ? "SWTH" : tokenList[1].currency;
}

function calculate() {
  const fromToken = document.getElementById("fromToken").value;
  const toToken = document.getElementById("toToken").value;
  const fromAmount = parseFloat(document.getElementById("fromAmount").value);

  if (!fromAmount || fromAmount <= 0) {
    document.getElementById("toAmount").value = "";
    document.getElementById("rateInfo").innerText = "";
    return;
  }

  const fromPrice = tokens[fromToken];
  const toPrice = tokens[toToken];
  const converted = (fromAmount * fromPrice) / toPrice;

  document.getElementById("toAmount").value = converted.toFixed(6);
  document.getElementById("rateInfo").innerText = 
    `1 ${fromToken} = ${(fromPrice/toPrice).toFixed(6)} ${toToken}`;
}

document.getElementById("fromToken").addEventListener("change", calculate);
document.getElementById("toToken").addEventListener("change", calculate);
document.getElementById("fromAmount").addEventListener("input", calculate);

document.getElementById("swapBtn").addEventListener("click", () => {
  const amount = document.getElementById("fromAmount").value;
  if (!amount || amount <= 0) {
    document.getElementById("message").innerText = "Please enter a valid amount!";
    document.getElementById("message").style.color = "red";
    return;
  }

  document.getElementById("message").style.color = "green";
  document.getElementById("message").innerText = "Swapping...";

  setTimeout(() => {
    document.getElementById("message").innerText = "Swap successful!";
  }, 1500);
});

// init
loadTokens();
