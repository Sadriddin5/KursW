import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import Header1 from './Headers/heeader.jsx'
import Futer from './Headers/futer.jsx'
import Servs from './Pages/services.jsx'
import Adding from './Pages/FreeSeoAnalysis.jsx'
import Search from './Pages/searchEngine.jsx'
import About from './Pages/about.jsx'
import Case from './Pages/caseStud.jsx'
import LogoCase from './Pages/caseLogo.jsx'
import HeroCase from './Pages/сareersHero.jsx'
import Blog from './Pages/blog.jsx'
import Max from './Pages/maximize.jsx'
import Contact from './Pages/contact.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Header1/>
     <Routes>
      <Route path='/' element={<App/>}/>
      <Route path='/Services' element={<Servs/>}/>
      <Route path='/Adding' element={<Adding/>}/>
      <Route path='/Services/Search' element={<Search/>}/>
      <Route path='/About' element={<About/>}/>
      <Route path='/Case' element={<Case/>}/>
      <Route path='/Blog' element={<Blog/>}/>
      <Route path='/Case/LogoCase' element={<LogoCase/>}/>
      <Route path='/About/HeroCase' element={<HeroCase/>}/>
      <Route path='/Blog/Maxim' element={<Max/>}/>
      <Route path='/Contact' element={<Contact/>}/>



    </Routes>
    <Futer/>

    </BrowserRouter>
  </StrictMode>,
)
