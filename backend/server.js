const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const app = express()

// ✅ middleware FIRST
app.use(cors())
app.use(express.json())

// ✅ routes AFTER middleware
const workoutRoutes = require('./routes/workouts')
app.use('/api/workouts', workoutRoutes)

// connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err))

// test route
app.get('/', (req, res) => {
    res.send('API is running...')
})

const PORT = 5000

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})