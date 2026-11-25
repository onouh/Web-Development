'use strict';

const express = require('express');
const cors = require('cors');
const postRoutes = require('./routes/postRoutes');
const { errorHandler } = require('./middleware/errorHandler');

const PORT = process.env.PORT || 3000;

const app = express();

app.use(cors());
app.use(express.json());

app.use('/posts', postRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Mini-Twitter API server running on http://localhost:${PORT}`);
});

module.exports = app;
