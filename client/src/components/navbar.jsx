import React from 'react'
import { Link } from 'react-router-dom'

export default function navbar() {
  return (
    <>
     <nav>
      
        <Link to={"/register"} >Register</Link>
        <Link to={"/login"}>Login</Link>
     </nav>
    </>
  )
}
