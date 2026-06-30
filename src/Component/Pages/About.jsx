import React from 'react'
import './About.css'
import person from '../Pages/person-front-computer-working-html_23-2150040428.avif'

const About = () => {
  return (
    <section className='about-section'>
      <div className='container'>
        <div className='about-header'>
          <div>
            <span className='about-eyebrow'>About Me</span>
            <h2>Professional Full Stack Developer with enterprise application expertise</h2>
            <p className='about-intro'>
              I build premium, modern web applications using React.js, TypeScript, ASP.NET Core, SQL Server, and clean API-driven architecture.
              My work combines polished UI, secure backend services, and scalable systems for enterprise-grade deployments.
            </p>
          </div>
          <div className='about-image-wrapper'>
            <img src={person} alt='Kiran working' className='about-image' />
          </div>
        </div>

        <div className='about-highlights'>
          <div className='highlight-card'>
            <h3>3+ Years Experience</h3>
            <p>Delivering full stack applications for enterprise workflows, user dashboards, and scalable back-end systems.</p>
          </div>
          <div className='highlight-card'>
            <h3>API Integration</h3>
            <p>Designed secure REST APIs, JWT authentication flows, and backend services with strong API validation.</p>
          </div>
          <div className='highlight-card'>
            <h3>Agile Delivery</h3>
            <p>Experienced in Agile teams, sprint planning, standups, Jira management, and collaborative product development.</p>
          </div>
          <div className='highlight-card'>
            <h3>Frontend + Backend</h3>
            <p>Expertise across React.js UI, .NET Core API, Entity Framework data layer, and SQL Server database design.</p>
          </div>
        </div>

        <div className='about-grid'>
          <article className='about-card'>
            <h3>Career Achievements</h3>
            <ul>
              <li>Built HR Wave, RetailWave, and MedCare 365 platforms with full end-to-end delivery.</li>
              <li>Improved overall performance and reliability across critical business workflows.</li>
              <li>Created reusable UI components, API modules, and database schemas for faster launches.</li>
            </ul>
          </article>

          <article className='about-card'>
            <h3>Experience</h3>
            <p className='company-name'>Voltstream Technologies Pvt Ltd</p>
            <p className='company-role'>Full Stack Developer • Apr 2023 – Present</p>
            <ul>
              <li>Delivered responsive React.js dashboards and interactive enterprise frontends.</li>
              <li>Developed .NET Core Web APIs with SQL Server and Entity Framework Core.</li>
              <li>Implemented CI/CD pipelines using Azure DevOps and GitHub Actions.</li>
            </ul>
          </article>

          <article className='about-card'>
            <h3>Technical Expertise</h3>
            <ul>
              <li>React.js, TypeScript, Bootstrap, Tailwind CSS, Framer Motion</li>
              <li>.NET Core, ASP.NET MVC, C#, REST APIs, Entity Framework</li>
              <li>SQL Server, database schema design, query optimization</li>
            </ul>
          </article>

          <article className='about-card'>
            <h3>Contact</h3>
            <ul>
              <li><strong>Email:</strong> kmore7402@gmail.com</li>
              <li><strong>Phone:</strong> +91 9579610191</li>
              <li><strong>Location:</strong> Bangalore (Open to Remote/Pune), India</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}

export default About
