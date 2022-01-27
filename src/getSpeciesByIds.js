const data = require('../data/zoo_data');

function getSpeciesByIds(...ids) {
  // seu código aqui:
  if (ids.length === 0) {
    return [];
  }

  const { species } = data;

  return species.filter((specie) => ids.includes(specie.id));
}

module.exports = getSpeciesByIds;
