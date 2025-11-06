import React from 'react'
import { Link } from 'react-router-dom'

export default function NavBar() {
  return (
    <div style={{display:"flex", justifyContent:"center",gap:"20px"}}>
        <Link to="/">PageA</Link>
        <Link to="/pageb">PageB</Link>
        <a href="../screens/PageC.jsx">PageC</a>
    </div>
  )
}
