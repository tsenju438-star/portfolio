import React from 'react'
import './Contact.css'

const Contact = () => {
  return (
    <div className='contact'>
      <h1>Let's connect and build something amazing together.</h1>
      <section>
        <aside className='mydata'>
            <table>
              <tr>
                <td>Email</td>
                <td>kishoreparanjothi79@gmail.com</td>
              </tr>
              <tr>
                <td>Mobile</td>
                <td>9751503146</td>
              </tr>
              <tr>
                <td>Location</td>
                <td>Budalur ,Thanjavur</td>
              </tr>
              <tr>
                <td>GitHub</td>
                <td><a
      href="https://github.com/pkishore79"
      target="_blank"
      rel="noopener noreferrer"
    >
      github.com/pkishore79
    </a></td>
              </tr>
              <tr>
                <td>LinkedIn</td>
                <td><a
      href="https://www.linkedin.com/in/kishore-p-431a9b251"
      target="_blank"
      rel="noopener noreferrer"
    >
      linkedin.com/in/kishore-p-431a9b251
    </a></td>
              </tr>
            </table>
        </aside>
        <aside className='form'>
          <form action="">
            <input type="text" placeholder='Your Name' required/>
            <input type="email" placeholder='Your Email' required/>
            <input type="text" placeholder='Subject' required/>
            <textarea placeholder='Message' required/>
            <button type='submit'>Send Message</button>
          </form>
        </aside>
      </section>
      <footer>&copy; 2026 Kishore</footer>
    </div>
  )
}

export default Contact