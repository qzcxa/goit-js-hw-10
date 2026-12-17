import { PREP_TIME } from './js/menu';

const form = document.querySelector('.form');
const orderLog = document.querySelector('.order-log');

form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const drinkData = data.get('drink');
  const stateData = data.get('state');
  const delay = PREP_TIME[drinkData];
  const shouldResolve = stateData === 'fulfilled';
  const row = addOrderRow(drinkData);
  makeOrder(delay, shouldResolve)
    .then(delay => {
      row.classList.replace('row-pending', 'row-ok');
      row.textContent = `✅ ${drinkData} · готове · ${delay} ms`;
    })
    .catch(delay => {
      row.classList.replace('row-pending', 'row-err');
      row.textContent = `❌ ${drinkData} · скасовано · ${delay} ms`;
    })
    .finally(() => {
      const time = new Date().toLocaleTimeString('uk-UA');
      row.textContent += ` · ${time}`;
    });
});

function makeOrder(delay, shouldResolve) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldResolve) {
        resolve(delay);
      } else {
        reject(delay);
      }
    }, delay);
  });
}

function addOrderRow(drink) {
  const newDrink = document.createElement('li');
  newDrink.classList.add('row-pending');
  newDrink.textContent = `⏳ ${drink} · у роботі…`;
  orderLog.append(newDrink);
  return newDrink;
}
