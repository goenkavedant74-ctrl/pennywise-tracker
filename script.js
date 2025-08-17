let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

function addTransaction() {
  const party = document.getElementById('party').value;
  const type = document.getElementById('type').value;
  const amount = parseFloat(document.getElementById('amount').value);
  const date = document.getElementById('date').value;
  const desc = document.getElementById('desc').value;

  if (!party || !amount || !date) {
    alert("Please fill all required fields");
    return;
  }

  const transaction = { party, type, amount, date, desc };
  transactions.push(transaction);
  localStorage.setItem('transactions', JSON.stringify(transactions));
  renderTransactions();

  document.getElementById('party').value = "";
  document.getElementById('amount').value = "";
  document.getElementById('date').value = "";
  document.getElementById('desc').value = "";
}

function renderTransactions() {
  const list = document.getElementById('transactions');
  list.innerHTML = "";
  let totalCredit = 0, totalDebit = 0;

  transactions.forEach((t) => {
    const div = document.createElement('div');
    div.className = `transaction ${t.type}`;
    div.innerHTML = `${t.date} - ${t.party}: ₹${t.amount} (${t.type}) <small>${t.desc}</small>`;
    list.appendChild(div);

    if (t.type === 'credit') totalCredit += t.amount;
    else totalDebit += t.amount;
  });

  const balance = totalDebit - totalCredit;
  document.getElementById('totalCredit').innerText = `Given: ₹${totalCredit}`;
  document.getElementById('totalDebit').innerText = `Got: ₹${totalDebit}`;
  document.getElementById('balance').innerText = `Balance: ₹${balance}`;
}

// Initial render
renderTransactions();