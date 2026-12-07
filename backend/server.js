const express = require('express')
const cors = require('cors')
const path = require('path')
const fs = require('fs')

require('dotenv').config()

const userRoutes = require('./routes/userRoutes.js')
// require('./config/db.js')

const app = express()
app.use(express.json())
app.use(
  express.urlencoded({
    extended: true,
  }),
)
app.use(cors())
const uploadPath = path.join(__dirname, 'uploads')

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true })
}

app.use('/uploads', express.static(uploadPath))

// Routes
app.use('/api/users', userRoutes)

app.get('/', (req, res) => {
  res.send('API is running')
  console.log('API is running')
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
