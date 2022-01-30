const { employees, species } = require('../data/zoo_data');

function getEmployee(name, id) {
  if (name) {
    return employees.find((employee) => employee.firstName === name || employee.lastName === name);
  }
  return employees.find((employee) => employee.id === id);
}

function getSpeciesAndLocation(foundEmployee) {
  const foundSpecies = [];
  const foundSpeciesLocation = [];
  foundEmployee.responsibleFor.forEach((specieId) => {
    foundSpecies.push(species.find((specie) => specie.id === specieId).name);
    foundSpeciesLocation.push(species.find((specie) => specie.id === specieId).location);
  });
  return [foundSpecies, foundSpeciesLocation];
}

function getAllEmployeesCoverage() {
  const result = [];
  employees.forEach((employee) => {
    const employeeObject = {
      id: employee.id,
      fullName: `${employee.firstName} ${employee.lastName}`,
      species: getSpeciesAndLocation(employee)[0],
      locations: getSpeciesAndLocation(employee)[1],
    };
    result.push(employeeObject);
  });
  return result;
}

function getEmployeesCoverage({ name, id } = {}) {
  if (!name && !id) {
    return getAllEmployeesCoverage();
  }

  const foundEmployee = getEmployee(name, id);
  if (!foundEmployee) {
    throw new Error('Informações inválidas');
  }

  return {
    id: foundEmployee.id,
    fullName: `${foundEmployee.firstName} ${foundEmployee.lastName}`,
    species: getSpeciesAndLocation(foundEmployee)[0],
    locations: getSpeciesAndLocation(foundEmployee)[1],
  };
}

module.exports = getEmployeesCoverage;
