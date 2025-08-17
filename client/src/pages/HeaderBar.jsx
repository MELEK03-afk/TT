import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import tt from '../images/tt.png'
import {User,Slash,LogOut,ShieldUser ,Bell,Menu,X,Phone,MessageCircle,FileText,BarChart3,Users,Shield}from 'lucide-react';

const HeaderBar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.clear();
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <img src={tt} alt="" />
          <span>Tunisie Telecom CRM</span>
        </Link>

        <nav className="nav">
          <ul className="nav-links">
            {user && (
              <>
                <li>
                  <Link to="/dashboard" className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}>
                    <BarChart3 size={16} /> Tableau de bord
                  </Link>
                </li>
                <li>
                  <Link to="/tickets" className={`nav-link ${isActive('/tickets') ? 'active' : ''}`}>
                    <FileText size={16} /> Mes Tickets
                  </Link>
                </li>
              </>
            )}
           
          </ul>
           {!user &&(
            <Link to='/register' >
          <button className='Connexion-bt'>Connexion / Inscription</button>   
          </Link>)}
          {user && (
            <div className="user-menu">
              <button className="user-button" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
                <div className="user-avatar">{user?.firstName?.charAt(0)?.toUpperCase() || 'U'}</div>
                <span>{user?.firstName || 'Utilisateur'}</span>
                <svg className={`dropdown-arrow ${isDropdownOpen ? 'rotate' : ''}`} width="16" height="16" viewBox="0 0 24 24">
                  <polyline points="6,9 12,15 18,9"></polyline>
                </svg>
              </button>

              <div className={`user-dropdown ${isDropdownOpen ? 'show' : ''}`}>
                <div className="dropdown-header">
                  <div className="user-info">
                    <div className="user-name">{user?.firstName} {user?.lastName}</div>
                    <div className="user-email">{user?.email}</div>
                    <div className="user-role">
                      {user?.role === 'Admin' && 'Administrateur'}
                      {user?.role === 'technician' && 'Technicien'}
                      {user?.role === 'client' && 'Client'}
                    </div>
                  </div>
                </div>

                <Link to="/profile" className="dropdown-item"><User size={16} /> Mon Profil</Link>
                <Link to="/notifications" className="dropdown-item"><Bell size={16} /> Notifications</Link>
                {user?.role === 'Admin' && (
                  <Link to="/dashboard" className="dropdown-item"><ShieldUser  size={16} /> Administration</Link>
                )}
                <button onClick={handleLogout} className="dropdown-item"><LogOut size={16} /> Déconnexion</button>
              </div>
            </div>
          )}

          <button className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {isMobileMenuOpen && (
          <div className="mobile-menu">
            <div className="mobile-menu-header">
              {user && (
                <div className="mobile-user-info">
                  <div className="mobile-user-avatar">{user?.firstName?.charAt(0)?.toUpperCase() || 'U'}</div>
                  <div className="mobile-user-details">
                    <div className="mobile-user-name">{user?.firstName} {user?.lastName}</div>
                    <div className="mobile-user-email">{user?.email}</div>
                  </div>
                </div>
              )}
            </div>

            <nav className="mobile-nav">
              <ul className="mobile-nav-links">
                <li><Link to="/dashboard" className={`mobile-nav-link ${isActive('/dashboard') ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}><BarChart3 size={20} /> Tableau de bord</Link></li>
                <li><Link to="/tickets" className={`mobile-nav-link ${isActive('/tickets') ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}><FileText size={20} /> Mes Tickets</Link></li>
                {user?.role === 'client' && (
                  <li><Link to="/tickets/create" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}><MessageCircle size={20} /> Nouveau Ticket</Link></li>
                )}
                {(user?.role === 'Admin' || user?.role === 'technician') && (
                  <>
                    <li><Link to="/Admin" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}><Shield size={20} /> Administration</Link></li>
                    <li><Link to="/Admin/tickets" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}><FileText size={20} /> Gestion Tickets</Link></li>
                  </>
                )}
                {user?.role === 'Admin' && (
                  <li><Link to="/Admin/users" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}><Users size={20} /> Utilisateurs</Link></li>
                )}
                <li><Link to="/profile" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}><User size={20} /> Mon Profil</Link></li>
                <li><Link to="/notifications" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}><Bell size={20} /> Notifications</Link></li>
                {user?.role === 'Admin' && (
                  <li><Link to="/Admin/ShieldUser " className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}><ShieldUser  size={20} /> Paramètres</Link></li>
                )}
                <li><button onClick={handleLogout} className="mobile-nav-link logout"><LogOut size={20} /> Déconnexion</button></li>
              </ul>
            </nav>
          </div>
        )}
      </div>

      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={() => setIsMobileMenuOpen(false)} />
      )}
    </header>
  );
};

export default HeaderBar;
