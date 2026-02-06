const { species } = require('../data/zoo_data');

function mapAnimalNames(animal, { sorted, sex }) {
  let { residents } = animal;

  if (sex) {
    residents = residents.filter((resident) => resident.sex === sex);
  }

  const animalNames = residents.map((resident) => resident.name);

  if (sorted) {
    animalNames.sort();
  }

  return { [animal.name]: animalNames };
}

function getAnimalMap(options) {
  const emptyMap = { NE: [], NW: [], SE: [], SW: [] };
  return species.reduce((map, animal) => {
    if (options && options.includeNames) {
      const animalNames = mapAnimalNames(animal, options);
      map[animal.location].push(animalNames);
    } else {
      map[animal.location].push(animal.name);
    }
    return map;
  }, emptyMap);
}

module.exports = getAnimalMap;
