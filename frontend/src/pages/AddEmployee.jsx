import { useState } from 'react'

function AddEmployee() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [department, setDepartment] = useState('')
  const [salary, setSalary] = useState('')
  const [joiningDate, setJoiningDate] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()

    if (
      name === '' ||
      email === '' ||
      phone === '' ||
      department === '' ||
      salary === '' ||
      joiningDate === ''
    ) {
      alert('Please fill all fields')
      return
    }

    try {
      const response = await fetch(
        'http://localhost:5000/api/employees',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            phone,
            department,
            salary,
            joiningDate
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        alert(data.message || 'Error adding employee')
        return
      }

      alert('Employee added successfully!')

      setName('')
      setEmail('')
      setPhone('')
      setDepartment('')
      setSalary('')
      setJoiningDate('')
    } catch (error) {
      alert('Server connection failed')
    }
  }

  return (
    <div className="container">
      <h1>Add Employee</h1>

      <form className="form" onSubmit={handleSubmit}>

        <label>Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Phone</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <label>Department</label>
        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option value="">Select Department</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Sales">Sales</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
        </select>

        <label>Salary</label>
        <input
          type="number"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />

        <label>Joining Date</label>
        <input
          type="date"
          value={joiningDate}
          onChange={(e) => setJoiningDate(e.target.value)}
        />

        <button type="submit">Add Employee</button>

      </form>
    </div>
  )
}

export default AddEmployee