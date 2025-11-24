import './Contact.css'
import { useState } from 'react'

export const Contact = () => {
  const [status, setStatus] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = e.target
    const name = form.name.value, email = form.email.value, message = form.message.value
    // EmailJS integration - replace USER_ID, SERVICE_ID, TEMPLATE_ID before using
    if (!window.emailjs) {
      setStatus('EmailJS SDK not loaded — see README for setup.')
      return
    }
    setStatus('Sending...')
    window.emailjs.init('YOUR_EMAILJS_USER_ID') // replace with your user ID
    const templateParams = { from_name: name, from_email: email, message }
    window.emailjs.send('YOUR_SERVICE_ID','YOUR_TEMPLATE_ID', templateParams)
      .then(() => setStatus('Message sent — thank you!'))
      .catch((err) => setStatus('Error: ' + (err.text || err.message || 'failed to send')))
    form.reset()
  }

  return (
    <section id="contact" className="container">
      <div className="contact-inner fade-up">
        <h2>Contact Me</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input name="name" placeholder="Your name" required />
          <input name="email" type="email" placeholder="Your email" required />
          <textarea name="message" placeholder="Message" required></textarea>
          <button className="btn" type="submit">Send Message</button>
          {status && <p className="status">{status}</p>}
        </form>
      </div>
    </section>
  )
}
