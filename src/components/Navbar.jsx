import React from 'react';
import { Link } from 'react-router-dom';

function Navbar(props) {
    return (
        <div className='navbar'>
            <ul>
                <li><Link to='/'>Home</Link></li>
                <li><Link to='/about'>About</Link></li>
                <li><Link to='/service'>Service</Link></li>
                <li><Link to='/blog'>Blog</Link></li>
                <li><Link to='/dashboard'>Dashboard</Link></li>
                <li><Link to='/contact'>Contact</Link></li>
            </ul>
      </div>
    );
}

export default Navbar;