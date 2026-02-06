const { species, employees } = require('../data/zoo_data');

function getOldestFromFirstSpecies(id) {
  const firstSpecieId = employees.find((employee) => employee.id === id).responsibleFor[0];
  const animalResidents = species.find((animal) => animal.id === firstSpecieId).residents;
  animalResidents.sort((a, b) => b.age - a.age);
  return Object.values(animalResidents[0]);
}

module.exports = getOldestFromFirstSpecies;
