function addToHistory(amount, fromCurrency, toCurrency, convertedAmount, rate) {
    const historyList = document.getElementById('historyList');
    const listItem = document.createElement('li');

    const now = new Date();
    const formattedDate = `${now.getDate().toString().padStart(2, '0')}.${(now.getMonth() + 1).toString().padStart(2, '0')}.${now.getFullYear()}, ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    listItem.textContent =, fromCurrency, toCurrency, convertedAmount, rate) {
    const historyList = document.getElementById('historyList');
    con
    historyList.prepend(listItem);
}

function clearHistory() {
    const historyList = document.getElementById('historyList');
    historyList.innerHTML = '';
}



document.getElementById('clearHistoryBtn')?.addEventListener('click', clearHistory);