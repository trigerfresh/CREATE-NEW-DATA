const { sql, poolPromise } = require('../config/db.js')

const createUser = async (name, email, image1, image2) => {
  const pool = await poolPromise
  const result = await pool
    .request()
    .input('Name', sql.NVarChar, name)
    .input('Email', sql.NVarChar, email)
    .input('Image1', sql.NVarChar, image1)
    .input('Image2', sql.NVarChar, image2)
    .input('Active', sql.NVarChar, '0')
    .query(`insert into users (Name, Email, Image1, Image2, Active)
        output inserted.*
        values(@Name, @Email, @Image1, @Image2, @Active)`)
  return result.recordset[0]
}

const getUsers = async () => {
  const pool = await poolPromise

  const result = await pool
    .request()
    .input('Active', sql.NVarChar, '0')
    .query(`select * from users where Active = @Active order by Id desc `)
  return result.recordset
}

const getUsersById = async (id) => {
  const pool = await poolPromise
  const result = await pool
    .request()
    .input('Id', sql.Int, id)
    .query(`select * from users where Id = @Id`)
  return result.recordset[0]
}

const updateUser = async (id, name, email, image1, image2) => {
  const pool = await poolPromise
  const result = await pool
    .request()
    .input('Id', sql.Int, id)
    .input('Name', sql.NVarChar, name)
    .input('Email', sql.NVarChar, email)
    .input('Image1', sql.NVarChar, image1)
    .input('Image2', sql.NVarChar, image2)
    .query(
      `update users set Name = @Name, Email = @Email, Image1 = @Image1, Image2 = @Image2 output inserted.* where Id = @Id`,
    )
  return result.recordset[0]
}

const deleteUser = async (id) => {
  const pool = await poolPromise
  const result = await pool
    .request()
    .input('Id', sql.Int, id)
    .query(`update users set Active = '1' output inserted.* where Id = @Id`)
  return result.recordset[0]
}

const restoreUser = async (id) => {
  const pool = await poolPromise
  const result = await pool
    .request()
    .input('Id', sql.Int, id)
    .query(`update users set Active = '0' output inserted.* where Id = @Id`)

  return result.recordset[0]
}

module.exports = {
  createUser,
  getUsers,
  getUsersById,
  updateUser,
  deleteUser,
  restoreUser,
}
