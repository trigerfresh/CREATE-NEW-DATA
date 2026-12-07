import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'
import ReadUser from './Components/ReadUser'
import EditUser from './Components/EditUser'
import AddUser from './Components/AddUsers'

const API = import.meta.env.VITE_API_URL

function App() {
  const [users, setUsers] = useState([])
  const [editUser, setEditUser] = useState(null)
  const [showDeleted, setShowDeleted] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)

  const fetchUsers = async () => {
    try {
      const res = await axios.get(API, {
        params: {
          active: showDeleted ? '1' : '0',
        },
      })
      setUsers(res.data.data || [])
    } catch (err) {
      console.error(err)
      setUsers([])
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [showDeleted])

  return (
    <div className="container py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <h2 className="mb-0 fw-bold">User Management System</h2>

        <div className="d-flex flex-wrap gap-2">
          <button
            className={`btn ${!showDeleted ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => {
              setEditUser(null)
              setShowDeleted(false)
            }}
          >
            Active Users
          </button>

          <button
            className={`btn ${showDeleted ? 'btn-danger' : 'btn-outline-danger'}`}
            onClick={() => {
              setEditUser(null)
              setShowAddForm(false)
              setUsers([])
              setShowDeleted(true)
            }}
          >
            Deleted Users
          </button>

          <button
            className="btn btn-success"
            onClick={() => {
              setEditUser(null)
              setShowDeleted(false)
              setShowAddForm((prev) => !prev)
            }}
          >
            {showAddForm && !editUser && !showDeleted ? 'Close Form' : '+ Add User'}
          </button>
        </div>
      </div>

      {showAddForm && !editUser && !showDeleted && (
        <AddUser
          fetchUsers={fetchUsers}
          onClose={() => setShowAddForm(false)}
        />
      )}

      {editUser && (
        <EditUser
          editUser={editUser}
          setEditUser={setEditUser}
          fetchUsers={fetchUsers}
        />
      )}

      {!showAddForm && !editUser && (
        <ReadUser
          users={users}
          fetchUsers={fetchUsers}
          setEditUser={(user) => {
            setShowAddForm(false)
            setEditUser(user)
          }}
          showDeleted={showDeleted}
        />
      )}
    </div>
  )
}

export default App
