import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
  <nav className="navbar navbar-expand-lg bg-light p-0">
  <div className="container-fluid bg-primary">
    <img src="https://edupolyoldsite.vercel.app/common/assets/edupoly-logo-dark.png" width="200px"/>
    <div>
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link className="nav-link text-white fs-5 fw-bold" to={"/Home"}>Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white fs-5 fw-bold" to={"/About"}>About</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white fs-5 fw-bold" to={"/Courses"}>Courses</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white fs-5 fw-bold" to={"/Tutorials"}>Tutorials</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white fs-5 fw-bold" to={"/Leads"}>Leads</Link>
        </li>
   
      </ul>
    </div>
  </div>
</nav>
  )
}

export default Navbar