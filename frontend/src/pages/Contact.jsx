import { useState } from 'react'

function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    setError('')
    setSuccess('')

    if (name === '' || email === '' || message === '') {
      setError('All fields are required')
      return
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email')
      return
    }

    setSuccess('Form submitted successfully!')

    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <div className="container">
      <h1>Contact Us</h1>

      <form onSubmit={handleSubmit} className="form">

        <label>Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Message</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button type="submit">Submit</button>

        {error && <p className="error">{error}</p>}

        {success && <p className="success">{success}</p>}

      </form>
    </div>
  )
}

export default Contact