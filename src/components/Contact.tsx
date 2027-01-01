import './contact.css'

function Contact() {
  const year = new Date().getFullYear()

  return (
    <footer id="contact" className="contact">
      <h2>Let’s work together</h2>
      <p>I’m open to frontend and full stack roles.</p>
      <a className="button" href="mailto:vinittiwari4596@gmail.com">Email me</a>
      <div>
        <a href="https://www.linkedin.com/in/vinittiwari1" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="https://github.com/vinitTiwari17" target="_blank" rel="noreferrer">GitHub</a>
      </div>
      <p>© {year} Vinit Tiwari</p>
    </footer>
  )
}

export default Contact