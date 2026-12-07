const userModel = require('../models/userModels.js')

const create = async (req, res) => {
  try {
    const { name, email } = req.body
    const image1 = req.files?.image1 ? req.files.image1[0].filename : null
    const image2 = req.files?.image2 ? req.files.image2[0].filename : null

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Name & Email is required',
      })
    }

    const user = await userModel.createUser(name, email, image1, image2)
    res.status(201).json({
      success: false,
      message: 'User created successful',
      data: user,
    })
  } catch (err) {
    console.error(err.message)
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: err.message,
    })
  }
}

const gUsers = async (req, res) => {
  try {
    const users = await userModel.getUsers()
    res.status(200).json({
      success: true,
      data: users,
    })
  } catch (err) {
    console.error(err.message)
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: err.message,
    })
  }
}

const gUsersBYId = async (req, res) => {
  try {
    const { id } = req.params
    const user = await userModel.getUsersById(id)

    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found',
      })
    }
    res.status(200).json({
      success: true,
      data: user,
    })
  } catch (err) {
    console.error(err.message)
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: err.message,
    })
  }
}

const updateUser = async (req, res) => {
  try {
    const { id } = req.params
    const { name, email } = req.body

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Email & Name is required.',
      })
    }

    const oldUser = await userModel.getUsersById(id)
    if (!oldUser) {
      return res.status(404).json({
        success: false,
        message: 'User Not Found',
      })
    }

    let image1 = oldUser.image1
    let image2 = oldUser.image2

    if (req.files?.image1) {
      image1 = req.files?.image1[0].filename
    }

    if (req.files?.image2) {
      image2 = req.files?.image2[0].filename
    }

    const user = await userModel.updateUser(id, name, email, image1, image2)
    res.status(200).json({
      success: true,
      message: 'User updated successfully',
      data: user,
    })
  } catch (err) {
    console.error(err.message)
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: err.message,
    })
  }
}

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params
    const user = await userModel.deleteUser(id)
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      })
    }
    res.status(200).json({
      success: true,
      message: 'User deleted successful.',
    })
  } catch (err) {
    console.error(err.message)

    res.status(500).json({
      success: false,
      message: 'Server error',
      error: err.message,
    })
  }
}

const restoreUser = async (req, res) => {
  try {
    const { id } = req.params
    const user = await userModel.restoreUser(id)
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'User restore successful.',
    })
  } catch (err) {
    console.error(err.message)

    res.status(500).json({
      success: false,
      message: 'Server error',
      error: err.message,
    })
  }
}

module.exports = {
  deleteUser,
  restoreUser,
  gUsersBYId,
  updateUser,
  create,
  gUsers,
}
