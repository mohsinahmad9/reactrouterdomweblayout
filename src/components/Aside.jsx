import React from 'react';
import { Link } from 'react-router-dom';

function Aside(props) {
    return (
       <div className='aside'>
            <ul>
              <li><Link to='/dashboard/'>Add a new Product</Link></li>
              <li><Link to='/dashboard/fetchall'>Fetch All Data</Link></li>
              <li><Link to='/dashboard/users'>Users</Link></li>
              <li><Link to='/dashboard/customer'>Customers</Link></li>
              <li><Link to='/dashboard/settings'>Setting</Link></li>
            </ul>
        </div>
    );
}

export default Aside;