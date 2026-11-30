require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const Employee = require('./models/Employee')

const app = express()

app.use(cors())
app.use(express.json())

// Home
app.get('/', (req, res) => {
  res.send('Employee Management API is running')
})

// GET ALL EMPLOYEES
app.get('/api/employees', async (req, res) => {
  try {
    const employees = await Employee.find()

    res.json(employees)
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching employees'
    })
  }
})

// GET ONE EMPLOYEE
app.get('/api/employees/:id', async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id)

    if (!employee) {
      return res.status(404).json({
        message: 'Employee not found'
      })
    }

    res.json(employee)
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching employee'
    })
  }
})

// CREATE EMPLOYEE
app.post('/api/employees', async (req, res) => {
  try {
    const employee = await Employee.create(req.body)

    res.status(201).json(employee)
  } catch (error) {
    res.status(400).json({
      message: 'Error adding employee'
    })
  }
})

// UPDATE EMPLOYEE
app.put('/api/employees/:id', async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!employee) {
      return res.status(404).json({
        message: 'Employee not found'
      })
    }

    res.json(employee)
  } catch (error) {
    res.status(400).json({
      message: 'Error updating employee'
    })
  }
})

// DELETE EMPLOYEE
app.delete('/api/employees/:id', async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(
      req.params.id
    )

    if (!employee) {
      return res.status(404).json({
        message: 'Employee not found'
      })
    }

    res.json({
      message: 'Employee deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      message: 'Error deleting employee'
    })
  }
})

// DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected')

    app.listen(process.env.PORT || 5000, () => {
      console.log('Server running on port 5000')
    })
  })
  .catch((error) => {
    console.log('MongoDB connection error:', error.message)
  })