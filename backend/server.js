const express = require('express');
const cors = require('cors');
require('dotenv').config();

const nasaRoutes = require('./routes/nasaRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/nasa', nasaRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Servidor corriendo en puerto ${process.env.PORT}`);
});
