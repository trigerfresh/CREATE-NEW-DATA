import axios from 'axios'

const API = import.meta.env.VITE_API_URL
const IMAGE_URL = import.meta.env.VITE_IMAGE_URL

const ReadUser = ({ users = [], fetchUsers, setEditUser, showDeleted }) => {
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure want to delete?')) return
    try {
      const res = await axios.delete(`${API}/${id}`)
      alert(res.data.message)
      fetchUsers()
    } catch (err) {
      console.log(err)
      alert('Delete Failed')
    }
  }

  const handleRestore = async (id) => {
    try {
      const res = await axios.patch(`${API}/${id}`)
      alert(res.data.message)
      fetchUsers()
    } catch (err) {
      console.error(err)
      alert('Restore Failed')
    }
  }

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-dark text-white">
        <h5 className="mb-0">{showDeleted ? 'Deleted Users' : 'All Users'}</h5>
      </div>

      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Image 1</th>
                <th>Image 2</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {(users?.length ?? 0) === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center text-muted py-4">
                    No users found
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user.Id}>
                    <td>{user.Id}</td>
                    <td>{user.Name}</td>
                    <td>{user.Email}</td>

                    <td>
                      {user.Image1 ? (
                        <img
                          src={`${IMAGE_URL}/${encodeURIComponent(user.Image1)}`}
                          width="60"
                          height="60"
                          alt="Image 1"
                          style={{ objectFit: 'cover', borderRadius: '8px', border: '1px solid #dee2e6' }}
                        />
                      ) : (
                        'No Image'
                      )}
                    </td>

                    <td>
                      {user.Image2 ? (
                        <img
                          src={`${IMAGE_URL}/${encodeURIComponent(user.Image2)}`}
                          width="60"
                          height="60"
                          alt="Image 2"
                          style={{ objectFit: 'cover', borderRadius: '8px', border: '1px solid #dee2e6' }}
                        />
                      ) : (
                        'No Image'
                      )}
                    </td>

                    <td>
                      {!showDeleted ? (
                        <>
                          <button
                            className="btn btn-primary btn-sm me-2"
                            onClick={() => setEditUser(user)}
                          >
                            Edit
                          </button>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(user.Id)}
                          >
                            Delete
                          </button>
                        </>
                      ) : (
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handleRestore(user.Id)}
                        >
                          Restore
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default ReadUser
