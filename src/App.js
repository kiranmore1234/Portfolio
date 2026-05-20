import Navbar from './Component/Navbar/Navbar';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.min.js'
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Component/Pages/Home.jsx';
import About from './Component/Pages/About.jsx';
import Skill from './Component/Pages/Skill.jsx';
import Portfolio from './Component/Pages/Portfolio.jsx';
import Contact from './Component/Pages/Contact.jsx';
import Education from './Component/Pages/Education.jsx';
function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/home' element={<Home/>}></Route>
          <Route path='/about' element={<About/>}></Route>
          <Route path='/skill' element={<Skill/>}></Route>
          <Route path='/portfolio' element={<Portfolio/>}></Route>
          <Route path='/contact' element={<Contact/>}></Route>
          <Route path='/education' element={<Education/>}></Route>
        </Routes>
      </BrowserRouter>
    
    </div>
  );
}

export default App;
