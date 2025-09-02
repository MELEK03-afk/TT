import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {FileText,SquareUser } from 'lucide-react'
import TT from '../images/tt.png'
const ManagementDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user'));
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
                style={{ width: '90px', height: '90px',position:"relative",left:"70%",top:"13%" ,objectFit: 'contain', marginRight: '8px' }} 
              />
              {/* <h3>Tunisie Telecom</h3> */}
        </Link>
        <div className='ManagementDashboard-1-1'>
          {user.role === 'Admin' &&(
            <Link  className='sss' to='user' onClick={()=>handleMenuSelect('user')} style={{textDecoration:"none",display:"flex",gap:"8%",borderBottom:selecteMenu === 'user'?"3px solid white":""}}> <SquareUser size={29} style={{color:"white"}}/><h4>Utilisateurs</h4></Link>
          )}
            <Link className='sss' to='reclamation' onClick={()=>handleMenuSelect('reclamation')} style={{textDecoration:"none",display:"flex",gap:"8%",borderBottom:selecteMenu === 'reclamation'?"3px solid white":""}}> <FileText size={29} style={{color:"white"}}/><h4>Reclamation</h4></Link>
        </div>
      </div>
      <div className='ManagementDashboard-2'>
        <Outlet/>
      </div>
    </div>
  )
}

export default ManagementDashboard