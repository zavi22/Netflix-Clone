import React, { useEffect, useRef } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import search_icon from '../../assets/search_icon.svg'
import bell_icon from '../../assets/bell_icon.svg'
import profile_img from '../../assets/profile_img.png'
import caret_icon from '../../assets/caret_icon.svg'
import { Link } from 'react-router-dom'

const Navbar = () => {

  const navRef = useRef();
  useEffect(()=>{
    window.addEventListener('scroll', ()=>{
        if(window.scrollY >= 80){
          //what "current" do overhere it takes the real navbar element and add a CSS class nav-dark to it.
          navRef.current.classList.add('nav-dark')
        }else{
          navRef.current.classList.remove('nav-dark')
        }
    })
  },[])

  return (
    <div className='navbar' ref={navRef}>
      <div className="navbar-left">
        <img src={logo} alt="" />
        <ul>
            <li>Home</li>
            <li>TV Shows</li>
            <li>Movies</li>
            <li>New & Popular</li>
            <li>My List</li>
            <li>Browse by languages</li>
        </ul>
      </div>
      <div className="navbar-right">
        <img src={search_icon} alt="" className='icons' />
        <p></p>
        <img src={bell_icon} alt="" className='icons' />
        <div className="navbar-profile">
            <img src={profile_img} alt="" className='profile' />
            <img src={caret_icon} alt="" />
            <Link to={'/login'} className="dropdown">
              <p>Sign out of Netflix</p>
            </Link>
        </div>
      </div>
    </div>
  )
}

export default Navbar
