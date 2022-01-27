const data = require('../data/zoo_data');

const { species } = data;

function countAnimals(animal) {
  // seu código aqui:
  if (!animal) {
    const result = {};
    species.forEach((specie) => {
      result[specie.name] = specie.residents.length;
    });
    return result;
  }

  const selectedAnimal = species.find((specie) => specie.name === animal.specie).residents;
  const selectedAnimalBySex = selectedAnimal.filter((resident) => resident.sex === animal.sex);

  if (Object.keys(animal).length === 2) {
    return selectedAnimalBySex.length;
  }

  return selectedAnimal.length;
}

module.exports = countAnimals;
