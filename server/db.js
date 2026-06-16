const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'database.json');

const initializeDB = () => {
  if (!fs.existsSync(dbPath)) {
    const initialData = {
      users: [],
      rideGroups: [],
      corridors: [
        { _id: '1', name: 'Wakad → Hinjewadi Ph 2', shift: 'morning', saarthisCount: 4, trustScore: 4.8 },
        { _id: '2', name: 'Kothrud → Hinjewadi Ph 1', shift: 'morning', saarthisCount: 2, trustScore: 4.5 },
        { _id: '3', name: 'Baner → Hinjewadi Ph 3', shift: 'morning', saarthisCount: 3, trustScore: 4.9 },
        { _id: '4', name: 'Hinjewadi Ph 2 → Wakad', shift: 'evening', saarthisCount: 3, trustScore: 4.7 },
        { _id: '5', name: 'Hinjewadi Ph 1 → Kothrud', shift: 'evening', saarthisCount: 2, trustScore: 4.2 },
        { _id: '6', name: 'Hinjewadi Ph 3 → Baner', shift: 'evening', saarthisCount: 1, trustScore: 4.9 },
      ]
    };
    fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2));
  }
};

const readDB = () => {
  initializeDB();
  const data = fs.readFileSync(dbPath, 'utf8');
  return JSON.parse(data);
};

const writeDB = (data) => {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

module.exports = { readDB, writeDB };
