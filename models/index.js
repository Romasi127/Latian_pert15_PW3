const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: 'localhost',
    dialect: 'mysql'
  }
);

sequelize.authenticate()
  .then(() => console.log('Database terhubung'))
  .catch(err => console.error('Gagal konek DB:', err));

const Item = require('./item')(sequelize, DataTypes);
const User = require('./user')(sequelize, DataTypes);

sequelize.sync({ alter: true })
  .then(() => console.log('Tabel berhasil dibuat'))
  .catch(err => console.error(err));

module.exports = {
  sequelize,
  Item,
  User
};
