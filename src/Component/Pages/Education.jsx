import React from 'react'
import svg from './icons8-education-30.png'
import png from './icons8-forward-button-64.png'
const Education = () => {
  return (
    <div className='png' style={{height : "100vh"}}>
      <h1 className='mx-auto text-light'>My<span className='text-warning ms-3'>Education</span></h1>
      <div className="container-fluid mt-5 p-5 ms">
  <div className="row">
    <div className='col-md p-4 '>
    <div className="card bg-dark text-light exam">
    <img src={svg} alt='svg' className='ms-4 mt-4 bg-warning' width={30} height={30}/>
      <div className="card-body">
        <h5 className="card-title fw-bold fs-2">Bachelor Of Science (Chemistry)</h5>
        <p className="card-text fs-5">Bachelor of Science in Chemistry from BAMU University, completed in 2023.
           This program provided comprehensive knowledge in organic chemistry, inorganic chemistry, physical chemistry,
           and analytical chemistry, along with laboratory skills and research methodology.
        
        </p>
      </div>
        <img src={png} alt='png' width={40} height={40} className='ms-4 mb-4 bg-warning'/>
    </div>
    </div>
  </div>

<div className='row'>
  <div className="col-md p-4">
    <div className="card bg-dark text-light exam">
    <img src={svg} alt='svg' className='ms-4 mt-4 bg-warning ' width={30} height={30}/>
      <div className="card-body">
        <h5 className="card-title fw-bold fs-2">HSC Science</h5>
         <p className="card-text fs-5 ma-auto">HSC stands for Higher Secondary Certificate, and is a two-year program in classes 11 and 12
           that leads to a higher secondary exam. Science is one of the three streams
           in the HSC program, along with commerce and art. Some popular subjects in the science stream include:  
</p>
      </div>
      <img src={png} alt='png' width={40} height={40} className='ms-4 mb-4 bg-warning'/>
    </div>
  </div>
  </div>

<div className="row">
    <div className="col-md p-4">
    <div className="card bg-dark text-light exam">
    <img src={svg} alt='svg' className='ms-4 mt-4 bg-warning' width={30} height={30}/>
      <div className="card-body">
        <h5 className="card-title fw-bold fs-2">SSC 10<sup>t</sup><sup>h</sup></h5>
        <p className="card-text fs-5">For 75 years we have been creating authentic and reliable legal information: Legal Commentaries,
           Statutory Law and Law Reports. Supreme Court Cases (SCC) is the most cited law report by the Supreme Court of India.
           All that expertise andThe Secondary School Certificate (SSC) or  </p>
      </div>
      <img src={png} alt='png' width={40} height={40} className='ms-4 mb-4 bg-warning'/>
    </div>
  </div>
</div>
</div>
</div>
  )
}

export default Education;