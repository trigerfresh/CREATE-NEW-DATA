import React, { useEffect, useState } from 'react'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL

const EditUser = ({ editUser, setEditUser, fetchUsers }) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [image1, setImage1] = useState(null)
  const [image2, setImage2] = useState(null)

  useEffect(() => {
    if (editUser) {
      setName(editUser.Name)
      setEmail(editUser.Email)
      setImage1(null)
      setImage2(null)
    }
  }, [editUser])

  const handleUpdate = async (e) => {
    e.preventDefault()

    try {
      const formData = new FormData()

      formData.append('name', name)
      formData.append('email', email)

      if (image1) formData.append('image1', image1)
      if (image2) formData.append('image2', image2)

      const res = await axios.put(`${API}/${editUser.Id}`, formData)

      alert(res.data.message)

      setEditUser(null)

      fetchUsers()
    } catch (error) {
      console.log(error)
      alert(error.response?.data?.message || 'Update failed')
    }
  }

  if (!editUser) {
    return null
  }

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">Edit User</h5>
      </div>

      <div className="card-body">
        <form onSubmit={handleUpdate}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Name</label>

              <input
                type="text"
                className="form-control"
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
                accept="image/*"
                onChange={(e) => setImage1(e.target.files[0] || null)}
              />

              <small className="text-muted">
                Current: {editUser.Image1 || 'No image'}
              </small>
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Image 2</label>

              <input
                type="file"
                className="form-control"
                accept="image/*"
                onChange={(e) => setImage2(e.target.files[0] || null)}
              />

              <small className="text-muted">
                Current: {editUser.Image2 || 'No image'}
              </small>
            </div>
          </div>

          <button type="submit" className="btn btn-primary me-2">
            Update User
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setEditUser(null)}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  )
}

export default EditUser
