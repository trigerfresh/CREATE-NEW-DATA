require('dotenv').config()

const sql = require('mssql')

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_DATABASE,
  port: Number(process.env.DB_PORT),
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
}

console.log('Database Server:', config.server)

const poolPromise = new sql.ConnectionPool(config)
  .connect()
  .then((pool) => {
    console.log('Connected to MSSQL')
    return pool
  })
  .catch((err) => {
    console.error('Error connecting to MSSQL:', err)
    throw err
  })

module.exports = {
  sql,
  poolPromise,
}
