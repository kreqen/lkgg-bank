const formatNumber = (number) => new Intl.NumberFormat('ru-RU').format(number);

const amount = document.querySelector('#amount');
const months = document.querySelector('#months');
const amountOutput = document.querySelector('#amountOutput');
const monthsOutput = document.querySelector('#monthsOutput');
const profitOutput = document.querySelector('#profitOutput');
const rateOutput = document.querySelector('#rateOutput');

function updateCalculator() {
  const deposit = Number(amount.value);
  const term = Number(months.value);
  const rate = term >= 12 ? 22 : term >= 6 ? 20 : 18;
  const profit = Math.round(deposit * (rate / 100) * (term / 12));
  amountOutput.textContent = `${formatNumber(deposit)} сум`;
  monthsOutput.textContent = `${term} ${term === 3 ? 'месяца' : 'месяцев'}`;
  profitOutput.textContent = `${formatNumber(profit)} сум`;
  rateOutput.textContent = `${rate}%`;
}

if (amount && months) {
  amount.addEventListener('input', updateCalculator);
  months.addEventListener('input', updateCalculator);
  updateCalculator();
}

const menuButton = document.querySelector('#menuButton');
const nav = document.querySelector('#nav');
menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav?.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
});

const themeToggle = document.querySelector('#themeToggle');
themeToggle?.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('lkgg-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});
if (localStorage.getItem('lkgg-theme') === 'dark') document.body.classList.add('dark');

const cardInput = document.querySelector('#cardInput');
cardInput?.addEventListener('input', () => {
  const digits = cardInput.value.replace(/\D/g, '').slice(0, 16);
  cardInput.value = digits.replace(/(.{4})/g, '$1 ').trim();
});

document.querySelector('#transferForm')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const digits = cardInput.value.replace(/\D/g, '');
  const sum = Number(document.querySelector('#sumInput').value);
  const message = document.querySelector('#transferMessage');
  if (digits.length !== 16) {
    message.textContent = 'Введите 16 цифр номера карты.';
    return;
  }
  message.textContent = `Демо-перевод на ${formatNumber(sum)} сум подготовлен. Реального списания не произойдёт.`;
});

const modal = document.querySelector('#clientModal');
document.querySelectorAll('[data-open-modal]').forEach((button) => button.addEventListener('click', () => modal.showModal()));
document.querySelector('#modalClose')?.addEventListener('click', () => modal.close());
modal?.addEventListener('click', (event) => {
  if (event.target === modal) modal.close();
});
document.querySelector('#clientForm')?.addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#clientMessage').textContent = 'Заявка принята в демо-режиме. Спасибо!';
  event.target.reset();
});
