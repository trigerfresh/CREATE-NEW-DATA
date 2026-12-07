import React, { useState } from 'react'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL

const AddUser = ({ fetchUsers, onClose }) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [image1, setImage1] = useState(null)
  const [image2, setImage2] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const formData = new FormData()

      formData.append('name', name)
      formData.append('email', email)
      if (image1) formData.append('image1', image1)
      if (image2) formData.append('image2', image2)

      const res = await axios.post(API, formData)
      alert(res.data.success)
      setName('')
      setEmail('')
      setImage1(null)
      setImage2(null)

      e.target.reset()
      fetchUsers()
      if (onClose) onClose()
    } catch (err) {
      console.log(err)
      alert(err.response?.data?.message || 'Create Data Is Failed')
    }
  }
  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-success text-white">
        <h5 className="mb-0">Add User</h5>
      </div>

      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Image 1</label>
              <input
                type="file"
                className="form-control"
                placeholder="Select Image"
                accept="image/*"
                onChange={(e) => setImage1(e.target.files[0] || null)}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Image 2</label>
              <input
                type="file"
                className="form-control"
                placeholder="Select Image"
                accept="image/*"
                onChange={(e) => setImage2(e.target.files[0] || null)}
                required
              />
            </div>
          </div>
          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-success">
              Add User
            </button>
            {onClose && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddUser
