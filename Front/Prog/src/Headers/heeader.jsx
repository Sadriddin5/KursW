

import { Link } from 'react-router-dom'

import logo from './imgs/logo.png'
import './heeader.css'
export default function Heeader(){
    return(
        <>
        <div className="head">
           
                <div className="liks">
                    <Link to="/"> <img src={logo} alt="" /></Link>
                <Link to="Services">Services</Link>
                <Link to="Case">Case Studies</Link>
               
                <Link to="About"> About us  </Link>
                <Link to="Blog"> Blog </Link>
                <Link to="Contact"> Contacts </Link>
                </div>
           
            <button><p>Talk to a human</p></button>
        </div>
        </>
    )
}