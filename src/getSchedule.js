const { hours, species } = require('../data/zoo_data');

const DAYS = ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Monday'];
const ANIMALS = species.map(({ name }) => name);

function speciesByDay() {
  return species.reduce((acc, { name, availability }) => {
    availability.forEach((day) => {
      acc[day].push(name);
    });
    return acc;
  },
  { Tuesday: [], Wednesday: [], Thursday: [], Friday: [], Saturday: [], Sunday: [], Monday: [] });
}

function zooScheduleObject(exhibition) {
  return Object.keys(hours).reduce((acc, day) => {
    if (!acc[day]) {
      acc[day] = {};
    }
    if (exhibition[day].length) {
      acc[day] = {
        officeHour: `Open from ${hours[day].open}am until ${hours[day].close}pm`,
        exhibition: exhibition[day],
      };
    } else {
      acc[day] = { officeHour: 'CLOSED', exhibition: 'The zoo will be closed!' };
    }
    return acc;
  }, {});
}

function daySchedule(zooSchedule, targetDay) {
  const positionDay = Object.keys(zooSchedule).findIndex((day) => day === targetDay);
  const [day, schedule] = Object.entries(zooSchedule)[positionDay];
  return { [day]: schedule };
}

function getSchedule(scheduleTarget) {
  const exhibitionSpecies = speciesByDay();
  const zooSchedule = zooScheduleObject(exhibitionSpecies);
  if (!scheduleTarget) {
    return zooSchedule;
  }

  const isAnimal = ANIMALS.includes(scheduleTarget);
  const isDay = DAYS.includes(scheduleTarget);

  if (isDay) {
    return daySchedule(zooSchedule, scheduleTarget);
  }

  if (isAnimal) {
    return species.find(({ name }) => name === scheduleTarget).availability;
  }

  return zooSchedule;
}

module.exports = getSchedule;
