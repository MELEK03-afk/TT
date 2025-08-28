import React from 'react';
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
  Award,
  Zap,
  Globe,
  Mail,
  Instagram
} from 'lucide-react';
import tt from '../images/tt.png'
const HomePage = () => {
  localStorage.setItem('selecteMenu', 'Dashbord');

  const features = [
    {
      icon: MessageCircle,
      title: "Réclamations Simplifiées",
      description: "Soumettez vos réclamations en quelques clics avec un formulaire intuitif et des pièces jointes."
    },
    {
      icon: Clock,
      title: "Suivi en Temps Réel",
      description: "Suivez l'état de vos demandes en temps réel avec des notifications instantanées."
    },
    {
      icon: Shield,
      title: "Sécurité Garantie",
      description: "Vos données sont protégées avec les dernières technologies de sécurité et cryptage."
    },
    {
      icon: Users,
      title: "Support Expert",
      description: "Une équipe de techniciens qualifiés pour résoudre vos problèmes rapidement."
    },
    {
      icon: BarChart3,
      title: "Statistiques Détaillées",
      description: "Accédez à des analyses complètes de vos réclamations et temps de résolution."
    },
    {
      icon: Globe,
      title: "Disponible 24/7",
      description: "Plateforme accessible à tout moment pour gérer vos réclamations."
    }
  ];

  const stats = [
    { number: "15,000+", label: "Clients Satisfaits", icon: Users },
    { number: "98%", label: "Taux de Résolution", icon: CheckCircle },
    { number: "< 24h", label: "Temps de Réponse", icon: Clock },
    { number: "4.9/5", label: "Note Client", icon: Star }
  ];

  const testimonials = [
    {
      name: "Ahmed Ben Ali",
      role: "Client Entreprise",
      content: "Service exceptionnel ! Ma réclamation a été résolue en moins de 2 heures. Très professionnel.",
      rating: 5
    },
    {
      name: "Fatma Mansouri",
      role: "Cliente Particulier",
      content: "Interface très intuitive et suivi en temps réel. Je recommande vivement !",
      rating: 5
    },
    {
      name: "Mohamed Karray",
      role: "Client Premium",
      content: "Support technique de qualité et résolution rapide. Service client au top !",
      rating: 5
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <Award size={16} />
            <span>Leader en Télécommunications</span>
          </div>
          
          <h1 className="hero-title">
            Gestion des Réclamations
            <span className="gradient-text"> Tunisie Telecom</span>
          </h1>
          
          <p className="hero-subtitle">
            Plateforme moderne et intuitive pour soumettre, suivre et résoudre vos réclamations 
            techniques et administratives en toute simplicité.
          </p>
          
                     <div className="hero-buttons">
             <Link to="/register" className="btn btn-primary btn-lg">
               Commencer Maintenant
               <ArrowRight size={20} />
             </Link>
           </div>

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
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Pourquoi Choisir Notre Plateforme ?</h2>
            <p className="section-subtitle">
              Une expérience client exceptionnelle avec des fonctionnalités innovantes
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="feature-card fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="feature-icon">
                    <Icon size={32} />
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="statistics">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="stat-card slide-in-left" style={{ animationDelay: `${index * 0.2}s` }}>
                  <div className="stat-icon primary">
                    <Icon size={24} />
                  </div>
                  <div className="stat-value">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Ce que disent nos clients</h2>
            <p className="section-subtitle">
              Découvrez les témoignages de nos clients satisfaits
            </p>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card slide-in-right" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="testimonial-header">
                  <div className="testimonial-avatar">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="testimonial-info">
                    <h4 className="testimonial-name">{testimonial.name}</h4>
                    <p className="testimonial-role">{testimonial.role}</p>
                  </div>
                  <div className="testimonial-rating">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                </div>
                <p className="testimonial-content">"{testimonial.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

             

       {/* Footer */}
       <footer className="footer">
         <div className="container">
           <div className="footer-content">
             <div className="footer-section">
               <h3 className="footer-brand"> Tunisie Telecom</h3>
               <div className="footer-divider"></div>
               <p className="footer-copyright">© 2025 Tunisie Telecom. All rights reserved.</p>
             </div>
             <img src={tt} width={'248px'} height={'198px'} alt="" />
             <div className="footer-section">
               <h4 className="footer-title">Get in Touch</h4>
               <div className="footer-contact">
                 <div className="contact-item">
                   <Mail size={16} />
                   <span>support@tunisietelecom.tn</span>
                 </div>
                 <div className="contact-item">
                   <Instagram size={16} />
                   <a href='https://www.instagram.com/tunisietelecom/'>tunisietelecom</a>
                 </div>
               </div>
             </div>
           </div>
         </div>
       </footer>
     </div>
   );
 };

export default HomePage;
