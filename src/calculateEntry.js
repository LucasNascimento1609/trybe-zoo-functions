const { prices } = require('../data/zoo_data');

function countEntrants(entrants) {
  // seu código aqui:
  return entrants.reduce((acc, { age }) => {
    if (age < 18) {
      acc.child += 1;
    } else if (age < 50) {
      acc.adult += 1;
    } else {
      acc.senior += 1;
    }
    return acc;
  }, { child: 0, adult: 0, senior: 0 });
}

function calculateEntry(entrants) {
  // seu código aqui:
  if (!entrants || Object.keys(entrants).length === 0) {
    return 0;
  }

  const { child, adult, senior } = countEntrants(entrants);
  let result = prices.child * child;
  result += prices.adult * adult;
  result += prices.senior * senior;
  return result;
}

module.exports = { calculateEntry, countEntrants };
