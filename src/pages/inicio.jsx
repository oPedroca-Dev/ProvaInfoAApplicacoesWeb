import React from 'react'
import { Link } from 'react-router'

import './inicio.scss'
function inicio(){
    return(
        <div>
            <h1>Pedro</h1>
            <nav className="nav-links">
            <a href="/multiplicar">Multiplicação</a>
            <br />
            <a href="/divisao">Divisao</a>
        </nav>
        </div>
    )
}
export default inicio