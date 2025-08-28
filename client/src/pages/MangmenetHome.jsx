import React from 'react'
import { Link } from 'react-router-dom';

import { 
  Phone, 
  MessageCircle, 
  Clock, 
  Shield, 
  Users, 
  BarChart3,
  CheckCircle,
  ArrowRight,
  Star,
  ShieldUser ,
  Zap,
  Globe
} from 'lucide-react';
const MangmenetHome = () => {
  localStorage.setItem('selecteMenu', 'Dashbord');

  return (
      <section className="MangmenetHome">
        <div className="hero-content">
          <div className="hero-badge">
            <ShieldUser  size={16} />
            <span>Administration</span>
          </div>
          
          <h1 className="hero-title">
            Tableau de Bord Administration
            <span className="gradient-text"> Tunisie Telecom</span>
          </h1>
          
          <p className="hero-subtitle" style={{color:"white"}}>
            Espace de gestion pour superviser les réclamations, suivre les performances,
            et optimiser la résolution des tickets à l'échelle de l'organisation.
          </p>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">50,000+</span>
              <span className="stat-label">Réclamations Ouvertes</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">99.2%</span>
              <span className="stat-label">Taux de Résolution</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">2.5h</span>
              <span className="stat-label">Délai Moyen de Résolution</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="floating-card card-1">
            <MessageCircle size={24} />
            <span>Nouvelles</span>
          </div>
          <div className="floating-card card-2">
            <Clock size={24} />
            <span>En traitement</span>
          </div>
          <div className="floating-card card-3">
            <CheckCircle size={24} />
            <span>Résolues</span>
          </div>
        </div>
      </section>  )
}

export default MangmenetHome