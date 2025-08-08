import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import ContentMain from './components/ContentMain'
import { Route, Routes } from 'react-router-dom'
import About from './components/About'
import Service from './components/Service'
import Contact from './components/Contact'
import Home from './components/Home'
import Aside from './components/Aside'
import Main from './components/Main'
import AddNewProduct from './dashboard/AddNewProduct'
import FetchAll from './dashboard/FetchAll'
import Settings from './dashboard/Settings'
import Users from './dashboard/Users';
import Customer from './dashboard/Customer';
import Blog from './components/Blog'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='header'></div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/service' element={<Service/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/blog' element={<Blog/>}/>
         
         {/* Dashboard parent with nested routes */}
        <Route path='/dashboard' element={<ContentMain />}>
          <Route index element={<AddNewProduct />} />
          <Route path='fetchall' element={<FetchAll />} />
          <Route path='settings' element={<Settings/>}/>
          <Route path='users' element={<Users/>}/>
          <Route path='customer' element={<Customer/>}/>
        </Route>
      </Routes>
      <div className='footer'></div>

    </>
  )
}

export default App
