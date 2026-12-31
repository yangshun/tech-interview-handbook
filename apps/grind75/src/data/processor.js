const fs = require('fs');
const path = require('path');

const data = JSON.parse(
  String(fs.readFileSync(path.resolve(__dirname, 'questions-list.json'))),
);

// Fs.writeFileSync(
//   path.resolve(__dirname, 'questions-list.json'),
//   JSON.stringify(
//     data.map((item) => ({
//       ...item,
//       routines: JSON.parse(item.routines),
//     })),
//     null,
//     2,
//   ),
// );

const topics = new Set(data.map(({ topic }) => topic));
console.info('"' + Array.from(topics).sort().join('" | "') + '"');
