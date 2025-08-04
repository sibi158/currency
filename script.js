const fromCurrency = document.getElementById('from-currency');
const toCurrency = document.getElementById('to-currency');
const resultDiv = document.getElementById('result');

// Add some common currencies
const currencyList = ['USD', 'EUR', 'GBP', 'INR', 'JPY', 'AUD', 'CAD', 'CNY'];

currencyList.forEach((currency) => {
  const option1 = document.createElement('option');
  const option2 = document.createElement('option');
  option1.value = option2.value = currency;
  option1.textContent = option2.textContent = currency;
  fromCurrency.appendChild(option1);
  toCurrency.appendChild(option2);
});

fromCurrency.value = 'USD';
toCurrency.value = 'INR';

async function convertCurrency() {
  const amount = parseFloat(document.getElementById('amount').value);
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (isNaN(amount) || amount <= 0) {
    resultDiv.innerText = "Please enter a valid amount.";
    return;
  }

  const url = `https://v6.exchangerate-api.com/v6/YOUR_API_KEY/latest/${from}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.result === "success") {
      const rate = data.conversion_rates[to];
      const converted = (amount * rate).toFixed(2);
      resultDiv.innerText = `${amount} ${from} = ${converted} ${to}`;
    } else {
      resultDiv.innerText = "Error fetching exchange rate.";
    }
  } catch (err) {
    resultDiv.innerText = "Network error.";
    console.error(err);
  }
}
