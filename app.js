const express = require('express');
const app = express();
require('dotenv').config();

require('./models');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set('view engine', 'ejs');

const cookieParser = require('cookie-parser');
app.use(cookieParser());

app.use((req, res, next) => {
  req.user = {
  username: 'admin1',
  role: 'admin'
};

  next();
});

const itemRoutes = require('./routes/itemRoutes');
app.use(itemRoutes);

app.get('/', (req, res) => {
  res.redirect('/items');
});

app.listen(3000, () => {
  console.log('Server berjalan di http://localhost:3000');
});
