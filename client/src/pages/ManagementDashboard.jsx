import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {FileText,SquareUser } from 'lucide-react'
import TT from '../images/tt.png'
const ManagementDashboard = () => {
  const [selecteMenu, setSelecteMenu] = useState(() => localStorage.getItem('selecteMenu') || 'Dashbord');
  const handleMenuSelect = (menu) => {
  setSelecteMenu(menu);
  localStorage.setItem('selecteMenu', menu);
  };  
  return (
    <div className='ManagementDashboard'>
      <div className='ManagementDashboard-1'>
        <Link style={{textDecoration:"none",display:"flex",cursor:"pointer"}} to='/'>
              <img 
                src={TT} 
                alt="Tunisie Telecom Logo" 
                style={{ width: '70px', height: '70px',position:"relative",left:"20%",top:"13%" ,objectFit: 'contain', marginRight: '8px' }} 
              />
              <h3>Tunisie Telecom</h3>
        </Link>
        <div className='ManagementDashboard-1-1'>
            <Link style={{display:"flex",gap:"8%"}}> <SquareUser size={29} style={{color:"white"}}/><h4>User</h4></Link>
            <Link to='reclamation' style={{display:"flex",gap:"8%"}}> <FileText size={29} style={{color:"white"}}/><h4>Reclamation</h4></Link>
            <Link></Link>
        </div>
      </div>
      <div className='ManagementDashboard-2'>
        <Outlet/>
      </div>
    </div>
  )
}

export default ManagementDashboard