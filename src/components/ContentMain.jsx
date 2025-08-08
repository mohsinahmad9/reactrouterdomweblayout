import React from 'react';
import Aside from './Aside';
import Main from './Main';
import { Outlet } from 'react-router-dom';



function ContentMain(props) {
    return (
      <div className="content">
        <Aside />
        <div className="main">
          <Outlet />
        </div>
      </div>
    );
}

export default ContentMain;