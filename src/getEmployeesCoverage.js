const { employees, species } = require('../data/zoo_data');

function mapSpeciesLocation(animalsIds, targetAttribute) {
  const filteredAnimals = species.filter(({ id }) => animalsIds.includes(id));
  return filteredAnimals.map((animal) => animal[targetAttribute]);
}

function createEmployeeCoverage(employee) {
  return {
    id: employee.id,
    fullName: `${employee.firstName} ${employee.lastName}`,
    species: mapSpeciesLocation(employee.responsibleFor, 'name'),
    locations: mapSpeciesLocation(employee.responsibleFor, 'location'),
  };
}

function getEmployee(id, name) {
  return employees.findLast((employee) => employee.id === id
    || employee.firstName === name
    || employee.lastName === name);
}

function getEmployeesCoverage({ id, name } = {}) {
  if (!name && !id) {
    return employees.map((employee) => createEmployeeCoverage(employee));
  }

  const selectedEmployee = getEmployee(id, name);

  if (!selectedEmployee) throw new Error('Informações inválidas');

  return createEmployeeCoverage(selectedEmployee);
}

module.exports = getEmployeesCoverage;
