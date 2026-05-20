import React, { useState } from 'react'
import './Portfolio.css'
import hrImage from './240_F_818899015_QR8sYqNv28eGQHtSXMzwMYQLSOHWA8wi.jpg'
import retailImage from './person-front-computer-working-html_23-2150040428.avif'
import medcareImage from './240_F_611644841_5UV3aBfBksfGQqvwg2ngQWyecCKEc27V.jpg'

const Portfolio = () => {
  const [activeProject, setActiveProject] = useState(null)

  const projects = [
    {
      id: 1,
      title: 'HR Wave',
      image: hrImage,
      summary: 'Human Resource Management System with employee workflows, dashboards, and secure SQL Server architecture.',
      details: [
        'Employee onboarding, profile management, and role-based HR workflows.',
        'Attendance tracking, leave approval, payroll automation, and compliance reporting.',
        'Manager dashboards with headcount, overtime, and performance trends.',
        'Secure authentication and authorization across employee, manager, and admin roles.',
        'Integrated SQL Server reporting for payroll summaries and analytics.'
      ],
      tech: ['React.js', '.NET Core', 'ASP.NET MVC', 'C#', 'SQL Server'],
      liveUrl: 'https://example.com/hr-wave',
      repoUrl: 'https://github.com/kiranmore/hr-wave'
    },
    {
      id: 2,
      title: 'RetailWave',
      image: retailImage,
      summary: 'Smart inventory and sales management system for retail operations with dynamic dashboards and order automation.',
      details: [
        'Real-time inventory tracking, stock alerts, and supplier management.',
        'POS checkout, barcode scanning, discount handling, and invoice generation.',
        'Sales dashboards with revenue, category, and product performance insights.',
        'Customer loyalty, order history, and support ticket workflows.',
        'Automated order fulfillment from checkout to shipping and invoice tracking.'
      ],
      tech: ['React.js', 'Bootstrap', '.NET Core', 'C#', 'SQL Server'],
      liveUrl: 'https://example.com/retail-wave',
      repoUrl: 'https://github.com/kiranmore/retail-wave'
    },
    {
      id: 3,
      title: 'MedCare 365',
      image: medcareImage,
      summary: 'Healthcare management platform supporting patient records, appointments, billing, and secure medical workflows.',
      details: [
        'Patient registration, scheduling, and provider availability management.',
        'Electronic medical records with diagnostics, prescriptions, and visit history.',
        'Billing workflows for payments, insurance claims, and invoices.',
        'Notifications for appointment reminders, renewals, and lab result alerts.',
        'Role-based permissions to protect patient privacy and staff access.'
      ],
      tech: ['React.js', '.NET Core', 'ASP.NET MVC', 'C#', 'SQL Server'],
      liveUrl: 'https://example.com/medcare-365',
      repoUrl: 'https://github.com/kiranmore/medcare-365'
    }
  ]

  return (
    <div className='portfolio-section'>
      <div className='container py-5'>
        <div className='portfolio-header text-center mb-5'>
          <span className='text-secondary text-uppercase small fw-semibold'>Project Showcase</span>
          <h1 className='display-5 fw-bold mt-3'>Featured Projects</h1>
          <p className='lead'>Interactive case studies with screenshots, live demos, GitHub repos, and technology stacks.</p>
        </div>

        <div className='row row-cols-1 row-cols-md-2 row-cols-xl-3 project-grid'>
          {projects.map((project) => (
            <div key={project.id} className='col'>
              <div className='card project-card h-100'>
                <img src={project.image} className='project-image' alt={project.title} />
                <div className='project-body d-flex flex-column'>
                  <span className='project-meta'>Full Stack Application</span>
                  <h5 className='project-title fw-bold'>{project.title}</h5>
                  <p className='project-text'>{project.summary}</p>
                  <ul className='project-tech-list'>
                    {project.tech.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                  <div className='project-links mt-auto'>
                    <a href={project.liveUrl} className='btn btn-outline-light btn-sm' target='_blank' rel='noreferrer'>Live Demo</a>
                    <a href={project.repoUrl} className='btn btn-primary btn-sm' target='_blank' rel='noreferrer'>GitHub</a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {activeProject && (
          <div className='card project-details-panel mt-5 p-4'>
            <div className='row g-4 align-items-start'>
              <div className='col-lg-8'>
                <h3 className='project-detail-heading'>{activeProject.title} - Project Overview</h3>
                <div className='project-detail-lines mt-3'>
                  {activeProject.details.map((line, lineIndex) => (
                    <p key={lineIndex}>{line}</p>
                  ))}
                </div>
              </div>
              <div className='col-lg-4'>
                <div className='project-detail-meta'>
                  <p className='mb-3 text-secondary'>Key technologies</p>
                  <ul className='tech-list'>
                    {activeProject.tech.map((item, index) => (
                      <li key={index} className='tech-pill'>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className='d-flex justify-content-end mt-4'>
              <button className='btn btn-outline-light project-btn' onClick={() => setActiveProject(null)}>
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Portfolio;