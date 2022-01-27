const data = require('../data/zoo_data');

function getEmployeeByName(employeeName) {
  // seu código aqui:
  if (!employeeName) {
    return {};
  }

  const { employees } = data;
  return employees.find((emp) => employeeName === emp.firstName || employeeName === emp.lastName);
}

module.exports = getEmployeeByName;
