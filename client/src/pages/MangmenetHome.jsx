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
  return (
      <section className="MangmenetHome">
        <div className="hero-content">
          <div className="hero-badge">
            <ShieldUser  size={16} />
            <span>Administration</span>
          </div>
          
          <h1 className="hero-title">
            Gestion des Réclamations
            <span className="gradient-text"> Tunisie Telecom</span>
          </h1>
          
          <p className="hero-subtitle" style={{color:"white"}}>
            Plateforme moderne et intuitive pour soumettre, suivre et résoudre vos réclamations 
            techniques et administratives en toute simplicité.
          </p>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">50,000+</span>
              <span className="stat-label">Réclamations Traitées</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">99.2%</span>
              <span className="stat-label">Satisfaction Client</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">2.5h</span>
              <span className="stat-label">Temps Moyen de Résolution</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="floating-card card-1">
            <MessageCircle size={24} />
            <span>Nouvelle Réclamation</span>
          </div>
          <div className="floating-card card-2">
            <Clock size={24} />
            <span>En Cours</span>
          </div>
          <div className="floating-card card-3">
            <CheckCircle size={24} />
            <span>Résolu</span>
          </div>
        </div>
      </section>  )
}

export default MangmenetHome