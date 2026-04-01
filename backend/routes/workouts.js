const express = require('express')
const router = express.Router()
const Workout = require('../models/Workout')

// POST - create workout
router.post('/', async (req, res) => {
    try {
        const workout = new Workout(req.body)
        const savedWorkout = await workout.save()
        res.status(201).json(savedWorkout)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
})

module.exports = router