const { species } = require('../data/zoo_data');

function countAnimals(animal) {
  if (!animal) {
    return species.reduce((acc, { name, residents }) => {
      acc[name] = residents.length;
      return acc;
    }, {});
  }

  const { specie, sex } = animal;
  const { residents } = species.find(({ name }) => name === specie);

  if (!sex) {
    return residents.length;
  }
  return residents.filter((resident) => resident.sex === sex).length;
}

module.exports = countAnimals;
