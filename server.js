const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.type('text/plain').send('Hello, World!\n');
});

const server = app.listen(PORT, () => {
  console.log(`Server running at http://127.0.0.1:${server.address().port}/`);
});
