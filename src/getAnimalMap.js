const { species } = require('../data/zoo_data');

function filterResidentsBySex(residents, { sex }) {
  if (sex) {
    return residents.filter(({ sex: residentSex }) => residentSex === sex);
  }
  return residents;
}

function sortResidentsNames(residents, { sorted }) {
  return sorted ? residents.sort() : residents;
}

function getAnimalMap(options) {
  return species.reduce((acc, specie) => {
    let result;
    if (options && options.includeNames) {
      const residents = filterResidentsBySex(specie.residents, options);
      const residentsNames = residents.map(({ name }) => name);
      result = { [specie.name]: sortResidentsNames(residentsNames, options) };
    } else {
      result = specie.name;
    }
    acc[specie.location].push(result);
    return acc;
  }, { NE: [], NW: [], SE: [], SW: [] });
}

module.exports = getAnimalMap;
