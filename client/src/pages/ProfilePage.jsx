import React, { useState, useEffect } from 'react';
import { authAPI, apiUtils } from '../services/api.js';
import toast,{Toaster}  from 'react-hot-toast'
import axios from 'axios';
const ProfilePage = () => {
  const user=JSON.parse(localStorage.getItem('user'))
  const [loading, setLoading] = useState(false);
  const [rong, setRong] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const[fullName,setFullName]=useState(user.fullName)
  const[email,setEmail]=useState(user.email)
  const[phone,setphone]=useState(user.phone)
  const[currentPassword,setPassword]=useState('')
  const[newpassword,setNewPassword]=useState('')
  const[ConfPassword,setConfPassword]=useState('')

  const [errors, setErrors] = useState({});





  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Le nom complet est requis';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'L\'email est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Format d\'email invalide';
    }
    
    if (formData.phone && !/^[0-9+\-\s()]+$/.test(formData.phone)) {
      newErrors.phone = 'Format de téléphone invalide';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePasswordForm = () => {
    const newErrors = {};
    
    if (!passwordData.currentPassword) {
      newErrors.currentPassword = 'Le mot de passe actuel est requis';
    }
    
    if (!passwordData.newPassword) {
      newErrors.newPassword = 'Le nouveau mot de passe est requis';
    } else if (passwordData.newPassword.length < 5) {
      newErrors.newPassword = 'Le mot de passe doit contenir au moins 5 caractères';
    }
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

 

  const handleProfileUpdate = async (e) => {
    console.log(fullName);
    
    try {
      const res= await axios.put('http://localhost:5000/api/updateProfile', {
        email,
        phone,
        fullName
      },
      {
        headers: {
          Authorization: `Bearer ${user.token}`, // 🔑 send JWT
        },
      })
      if (res.status === 200) {
        const updatedUser = res.data.data.user;
        localStorage.setItem("user", JSON.stringify(updatedUser));
        toast.success("Profile updated successfuly")
        window.location.reload()
      }
    } catch (error) {
      console.log(error);
      
    }
  };

  const handlePasswordUpdate = async (e) => {
    if (newpassword != ConfPassword) {
      setRong(true)
      return toast.error('is Not matched')
    }
    try {
      const res= await axios.put('http://localhost:5000/api/updatePassword', {
        currentPassword,
        newpassword
      },
      {
        headers: {
          Authorization: `Bearer ${user.token}`, // 🔑 send JWT
        },
      })
      if (res.status === 200) {
        toast.success("Profile updated successfuly")
        window.location.reload()
      }
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="loading-spinner"></div>
        <p>Chargement du profil...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="profile-error">
        <div className="error-icon">⚠️</div>
        <h2>Erreur</h2>
        <p>Impossible de charger les données utilisateur</p>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <Toaster/>
      <div className="container">
        {/* Header */}
        <div className="profile-header">
          <div className="profile-avatar">
            <div className="avatar-circle">
              {user.fullName ? user.fullName.charAt(0).toUpperCase() : 'U'}
            </div>
          </div>
          <div className="profile-info">
            <h1>{user.fullName}</h1>
            <p className="user-email">{user.email}</p>
            <span className="user-role">{user.role}</span>
          </div>
        </div>

        {/* Message Display */}
        {message.text && (
          <div className={`message ${message.type}`}>
            <span className="message-icon">
              {message.type === 'success' ? '✅' : '❌'}
            </span>
            {message.text}
          </div>
        )}

        <div className="profile-content">
          {/* Profile Information Form */}
          
          <div className="profile-section">
            <div className="section-header">
              <h2>Informations Personnelles</h2>
              <p>Mettez à jour vos informations de base</p>
            </div>
            
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="fullName">Nom Complet</label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={fullName}
                    onChange={(e)=>setFullName(e.target.value)}
                    className={errors.fullName ? 'error' : ''}
                    placeholder="Votre nom complet"
                  />
                  {errors.fullName && <span className="error-message">{errors.fullName}</span>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Adresse Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    className={errors.email ? 'error' : ''}
                    placeholder="votre.email@exemple.com"
                  />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="phone">Numéro de Téléphone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={phone}
                    onChange={(e)=>setphone(e.target.value)}
                  className={errors.phone ? 'error' : ''}
                  placeholder="+216 XX XXX XXX"
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>
              
              <div className="form-actions">
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  onClick={handleProfileUpdate}
                  disabled={updating}
                >
                  {updating ? (
                    <>
                      <span className="loading-icon">⏳</span>
                      Mise à jour...
                    </>
                  ) : (
                    'Mettre à jour le profil'
                  )}
                </button>
              </div>
          </div>

          {/* Password Change Section */}
          <div className="profile-section">
              <div className="section-header">
              <h2>Sécurité</h2>
              <p>Changez votre mot de passe</p>
            </div>
            
            {!showPasswordForm ? (
              <div className="password-section">
                <p>Pour des raisons de sécurité, vous devez entrer votre mot de passe actuel pour le modifier.</p>
                <button 
                  className="btn btn-outline"
                  onClick={() => setShowPasswordForm(true)}
                >
                  Changer le mot de passe
                </button>
              </div>
            ) : (
              <div  className="password-form">
                <div className="form-group">
                  <label htmlFor="currentPassword">Mot de passe actuel</label>
                  <input
                    type="password"
                    id="currentPassword"
                    name="currentPassword"
                    onChange={(e)=> setPassword(e.target.value)}
                    className={errors.currentPassword ? 'error' : ''}
                    placeholder="Entrez votre mot de passe actuel"
                  />
                  {errors.currentPassword && <span className="error-message">{errors.currentPassword}</span>}
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="newPassword">Nouveau mot de passe</label>
                    <input
                      type="password"
                      id="newPassword"
                      name="newPassword"
                      style={{border:rong === true?"3px solid red":""}}
                      onChange={(e)=> setNewPassword(e.target.value)}
                      className={errors.newPassword ? 'error' : ''}
                      placeholder="Nouveau mot de passe"
                    />
                    {errors.newPassword && <span className="error-message">{errors.newPassword}</span>}
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="confirmPassword">Confirmer le mot de passe</label>
                    <input
                      type="password"
                      style={{border:rong === true?"3px solid red":""}}
                      id="confirmPassword"
                      name="confirmPassword"
                      onChange={(e)=> setConfPassword(e.target.value)}
                      className={errors.confirmPassword ? 'error' : ''}
                      placeholder="Confirmez le nouveau mot de passe"
                    />
                    {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
                  </div>
                </div>
                
                <div className="form-actions">
                  <button 
                    type="button" 
                    className="btn btn-secondary"
                    onClick={() => {
                      setShowPasswordForm(false);
                      setErrors({});
                    }}
                    disabled={updating}
                  >
                    Annuler
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={updating}
                    onClick={handlePasswordUpdate}
                  >
                    {updating ? (
                      <>
                        <span className="loading-icon">⏳</span>
                        Mise à jour...
                      </>
                    ) : (
                      'Changer le mot de passe'
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProfilePage;