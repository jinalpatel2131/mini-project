function Home() {
  return (
    <div className="container">
      <h1>Welcome to Employee Management System</h1>

      <p>
        This website helps us manage company employees.
      </p>

      <div className="dashboard">
        <div className="card">
          <h2>Total Employees</h2>
          <h1>0</h1>
        </div>

        <div className="card">
          <h2>Departments</h2>
          <h1>0</h1>
        </div>

        <div className="card">
          <h2>Management</h2>
          <h1>Easy</h1>
        </div>
      </div>
    </div>
  )
}

export default Home