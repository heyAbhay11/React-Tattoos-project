import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Artists from './pages/Artists.jsx'
import Contact from './pages/Contact.jsx'
import Piercing from './pages/Piercing.jsx'
import Apply from './pages/Apply.jsx'
import Nav from './component/Nav.jsx'
import Boston from './pages/Boston.jsx'
import Davissquare from './pages/Davissquare.jsx'
import Wellington from './pages/Wellington.jsx'
import Consultationform from './pages/Consultationform.jsx'
import Notfound from './component/Notfound.jsx'



const App = () => {
  return (
    <div className='bg-black' >
      <Nav />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/artists' element={<Artists />} />
        <Route path='/piercing' element={<Piercing />} />
        <Route path='/apply' element={<Apply />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/davissquare' element={<Davissquare />} />
        <Route path='/wellington' element={<Wellington />} />
        <Route path='/boston' element={<Boston />} />
        <Route path='/consultationform' element={<Consultationform />} />
        <Route path='*' element={<Notfound />} />
      </Routes>
    </div>

  )
}

export default App
