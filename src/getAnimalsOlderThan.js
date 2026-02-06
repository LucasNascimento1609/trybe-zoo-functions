const { species } = require('../data/zoo_data');

function getAnimalsOlderThan(animal, age) {
  const targetSpecie = species.find(({ name }) => name === animal);

  if (targetSpecie) {
    return targetSpecie.residents.every((resident) => resident.age >= age);
  }

  return false;
}

module.exports = getAnimalsOlderThan;
