const { hours, species } = require('../data/zoo_data');

const DAYS = ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Monday'];
const ANIMALS = species.map(({ name }) => name);

function getAnimals(day) {
  const availableSpecies = species.filter((animal) => animal.availability.includes(day));
  return availableSpecies.map(({ name }) => name);
}

function createSchedule() {
  return DAYS.reduce((acc, day) => {
    let officeHour = `Open from ${hours[day].open}am until ${hours[day].close}pm`;
    let exhibition = getAnimals(day);

    if (day === 'Monday') {
      officeHour = 'CLOSED';
      exhibition = 'The zoo will be closed!';
    }

    acc[day] = { officeHour, exhibition };
    return acc;
  }, {});
}

function getSchedule(scheduleTarget) {
  const schedule = createSchedule();

  if (DAYS.includes(scheduleTarget)) {
    return { [scheduleTarget]: schedule[scheduleTarget] };
  }

  if (ANIMALS.includes(scheduleTarget)) {
    return species.find(({ name }) => name === scheduleTarget).availability;
  }

  return schedule;
}

module.exports = getSchedule;
