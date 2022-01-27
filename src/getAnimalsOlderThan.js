const data = require('../data/zoo_data');

function getAnimalsOlderThan(animal, age) {
  // seu código aqui:
  const { species } = data;
  const { residents } = species.find((specie) => animal.includes(specie.name));
  return residents.every((resident) => resident.age >= age);
}

module.exports = getAnimalsOlderThan;
