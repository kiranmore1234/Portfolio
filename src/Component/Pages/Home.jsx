import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import './Home.css'
import image from './KiranPhoto.png'
import resumePdf from './Kiran_More_FullStack_Developer_3Years.pdf'

const Home = () => {
  const [typedIndex, setTypedIndex] = useState(0)
  const [typedText, setTypedText] = useState('')
  const words = [
    'Full Stack Developer',
    'React.js | .NET Core | SQL Server',
    'Enterprise Application Development',
    'API Integration & Scalable Systems'
  ]

  useEffect(() => {
    let currentChar = 0
    let timeout = null
    const currentWord = words[typedIndex]

    const type = () => {
      if (currentChar <= currentWord.length) {
        setTypedText(currentWord.slice(0, currentChar))
        currentChar += 1
        timeout = setTimeout(type, 80)
      } else {
        timeout = setTimeout(() => {
          setTypedIndex((prev) => (prev + 1) % words.length)
        }, 1600)
      }
    }

    type()
    return () => clearTimeout(timeout)
  }, [typedIndex])

  return (
    <main className='home-page'>
      <section className='hero-section'>
        <div className='container hero-grid'>
          <div className='hero-copy'>
            <span className='hero-eyebrow'>Hello, I’m</span>
            <h1 className='hero-name'>Kiran <span>More</span></h1>
            <p className='hero-title'>{typedText}<span className='cursor'>|</span></p>
            <p className='hero-description'>Premium Full Stack Developer building modern React and .NET Core applications with professional UX, enterprise APIs, SQL Server, and Agile delivery.</p>
            <div className='hero-actions'>
              <a href={resumePdf} download='Kiran_More_FullStack_Developer_3Years.pdf' target='_blank' rel='noreferrer' className='btn btn-primary hero-btn'>Download Resume</a>
              <a href='mailto:kmore7402@gmail.com' className='btn btn-secondary hero-btn'>Hire Me</a>
              <NavLink className='btn btn-outline hero-btn' to='/contact'>Contact</NavLink>
            </div>
            <div className='hero-badges'>
              <div className='hero-badge'>3+ Years Experience</div>
              <div className='hero-badge'>Enterprise App Development</div>
              <div className='hero-badge'>API Integration</div>
              <div className='hero-badge'>Frontend + Backend Expertise</div>
            </div>
          </div>

          <div className='hero-panel'>
            <div className='hero-image-frame'>
              <img src={image} alt='Kiran More' className='hero-image' />
            </div>
            <div className='hero-socials'>
              <a href='https://github.com/' target='_blank' rel='noreferrer'>GitHub</a>
              {/* <a href='https://www.linkedin.com/in/kiran-more-80b814245/' target='_blank' rel='noreferrer'>LinkedIn</a> */}
              <a href='mailto:kmore7402@gmail.com'>Email</a>
            </div>
          </div>
        </div>
      </section>

      <section className='tech-stack-section'>
        <div className='container'>
          <div className='section-header'>
            <span className='section-eyebrow'>Recommended Stack</span>
            <h2>Best Portfolio Tech Stack for You</h2>
          </div>
          <div className='stack-grid'>
            <article className='stack-card'>
              <h3>Frontend</h3>
              <ul>
                <li>React</li>
                <li>TypeScript</li>
                <li>Tailwind CSS</li>
                <li>Framer Motion</li>
                <li>React Router</li>
              </ul>
            </article>
            <article className='stack-card'>
              <h3>Backend</h3>
              <ul>
                <li>ASP.NET Core Web API</li>
                <li>Entity Framework Core</li>
                <li>SQL Server</li>
                <li>JWT Authentication</li>
              </ul>
            </article>
            <article className='stack-card'>
              <h3>Deployment</h3>
              <ul>
                <li>Vercel (Frontend)</li>
                <li>Render or Azure (Backend)</li>
                <li>CI/CD Pipelines</li>
                <li>Azure DevOps</li>
              </ul>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home;