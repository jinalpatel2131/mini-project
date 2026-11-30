import { useEffect, useState } from 'react'

function Employees() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)

  async function getEmployees() {
    try {
      const response = await fetch(
        'http://localhost:5000/api/employees'
      )

      const data = await response.json()

      setEmployees(data)
      setLoading(false)
    } catch (error) {
      alert('Error loading employees')
      setLoading(false)
    }
  }

  useEffect(() => {
    getEmployees()
  }, [])

  async function deleteEmployee(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this employee?'
    )

    if (!confirmDelete) {
      return
    }

    async function editEmployee(employee) {
  const name = prompt('Enter employee name', employee.name)
  const email = prompt('Enter employee email', employee.email)
  const phone = prompt('Enter phone', employee.phone)
  const department = prompt(
    'Enter department',
    employee.department
  )
  const salary = prompt('Enter salary', employee.salary)

  if (!name || !email || !phone || !department || !salary) {
    alert('All fields are required')
    return
  }

  try {
    const response = await fetch(
      `http://localhost:5000/api/employees/${employee._id}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          department,
          salary,
          joiningDate: employee.joiningDate
        })
      }
    )

    if (response.ok) {
      alert('Employee updated successfully')
      getEmployees()
    } else {
      alert('Error updating employee')
    }
  } catch (error) {
    alert('Server connection failed')
  }
}

    try {
      const response = await fetch(
        `http://localhost:5000/api/employees/${id}`,
        {
          method: 'DELETE'
        }
      )

      if (response.ok) {
        alert('Employee deleted successfully')
        getEmployees()
      }
    } catch (error) {
      alert('Error deleting employee')
    }
  }

  if (loading) {
    return <h2 className="container">Loading...</h2>
  }

  return (
    <div className="container">
      <h1>Employee List</h1>

      {employees.length === 0 ? (
        <p>No employees found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Department</th>
              <th>Salary</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee) => (
              <tr key={employee._id}>
                <td>{employee.name}</td>
                <td>{employee.email}</td>
                <td>{employee.phone}</td>
                <td>{employee.department}</td>
                <td>{employee.salary}</td>

                <td>
                    <button
                      onClick={() => editEmployee(employee)}
                   >
                      Edit
                  </button>
                  <button
                    onClick={() => deleteEmployee(employee._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default Employees