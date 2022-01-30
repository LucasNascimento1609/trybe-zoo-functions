const { species, employees } = require('../data/zoo_data');

function getOldestFromFirstSpecies(id) {
  // seu código aqui:
  const firstSpecieId = employees.find((employee) => employee.id === id).responsibleFor[0];
  const specieResidents = species.find((specie) => specie.id === firstSpecieId).residents;
  specieResidents.sort((a, b) => b.age - a.age);

  return Object.values(specieResidents[0]);
}

module.exports = getOldestFromFirstSpecies;
