const { prices } = require('../data/zoo_data');

function countEntrants(entrants) {
  const template = { child: 0, adult: 0, senior: 0 };

  return entrants.reduce((acc, { age }) => {
    if (age < 18) {
      acc.child += 1;
    } else if (age >= 50) {
      acc.senior += 1;
    } else {
      acc.adult += 1;
    }
    return acc;
  }, template);
}

function calculateEntry(entrants) {
  if (!entrants || Object.keys(entrants).length === 0) {
    return 0;
  }

  const { child, adult, senior } = countEntrants(entrants);
  let totalPrice = child * prices.child;
  totalPrice += adult * prices.adult;
  totalPrice += senior * prices.senior;

  return totalPrice;
}

module.exports = { calculateEntry, countEntrants };
