
import React, { useState } from 'react'
import './Contact.css'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const buildMailtoLink = () => {
    const subject = encodeURIComponent(`Contact request from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`)
    return `mailto:kmore7402@gmail.com?subject=${subject}&body=${body}`
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const mailtoLink = buildMailtoLink()
    window.location.href = mailtoLink
    setSubmitted(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section className='contact-section'>
      <div className='container contact-grid'>
        <div className='contact-copy'>
          <span className='section-eyebrow'>Contact</span>
          <h2>Let's build something great together</h2>
          <p>Reach out for freelance work, full-time roles, or collaboration on modern React + .NET Core applications.</p>

          <div className='contact-info'>
            <div>
              <strong>Email</strong>
              <a href='mailto:kmore7402@gmail.com'>kmore7402@gmail.com</a>
            </div>
            <div>
              <strong>Phone</strong>
              <a href='tel:+919579610191'>+91 9579610191</a>
            </div>
            {/* <div>
              <strong>LinkedIn</strong>
              <a href='https://www.linkedin.com/in/kiran-more-80b814245/' target='_blank' rel='noreferrer'>linkedin.com/in/kiran-more-80b814245</a>
            </div> */}
            <div>
              <strong>GitHub</strong>
              <a href='https://github.com/' target='_blank' rel='noreferrer'>github.com/kiranmore</a>
            </div>
            <div>
              <strong>Location</strong>
              <span>Bangalore (Open to Remote/Pune), India</span>
            </div>
          </div>
        </div>

        <form className='contact-form' onSubmit={handleSubmit}>
          <div className='form-group'>
            <label htmlFor='name'>Name</label>
            <input
              id='name'
              name='name'
              type='text'
              value={form.name}
              onChange={handleChange}
              placeholder='Enter your name'
              required
            />
          </div>

          <div className='form-group'>
            <label htmlFor='email'>Email</label>
            <input
              id='email'
              name='email'
              type='email'
              value={form.email}
              onChange={handleChange}
              placeholder='Enter your email'
              required
            />
          </div>

          <div className='form-group'>
            <label htmlFor='message'>Message</label>
            <textarea
              id='message'
              name='message'
              rows='5'
              value={form.message}
              onChange={handleChange}
              placeholder='Tell me about your project'
              required
            />
          </div>

          <button type='submit' className='btn btn-primary contact-submit'>Send Message</button>
          {submitted && <p className='submit-note'>Opening your email client with the message ready to send.</p>}
        </form>
      </div>
    </section>
  )
}

export default Contact;