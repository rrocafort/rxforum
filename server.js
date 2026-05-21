const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('RxForum is running');
});

app.listen(PORT, () => {
  console.log(`RxForum server started on http://localhost:${PORT}`);
});