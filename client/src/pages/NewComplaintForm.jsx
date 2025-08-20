import React, { useState } from 'react';
import { motion } from "framer-motion";
import {FileText,Wifi,Phone,Smartphone,HardDrive,CreditCard,Clock,RefreshCw,User,FileText as FileTextIcon,Upload,X, AlertCircle} from 'lucide-react';
import { useNavigate } from "react-router-dom";
import toast,{Toaster}  from 'react-hot-toast'
import axios from 'axios'
const NewComplaintForm = ({ onClose, onSubmit }) => {
  const user = JSON.parse(localStorage.getItem('user'))
  const [formData, setFormData] = useState({
    type: '',
    category: '',
    description: '',
    email:user.email,
    fullName:user.fullName,
    phone:user.phone,
    userId:user.id,
    priority: 'medium',
    attachment: null
  });
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const complaintTypes = {
    'Technique': {
      icon: <Wifi className="category-icon" />,
      categories: [
        { value: 'mobile_network', label: 'Problème de réseau mobile', description: 'Coupures, pas de signal, faible débit' },
        { value: 'internet', label: 'Problème d\'Internet fixe/ADSL/Fibre', description: 'Coupures, lenteur, déconnexions' },
        { value: 'landline', label: 'Problème de ligne fixe', description: 'Pas de tonalité, coupures, interférences' },
        { value: 'mobile_phone', label: 'Problème de téléphone mobile', description: 'Paramétrage, blocage SIM' },
        { value: 'equipment', label: 'Panne d\'équipement', description: 'Modem, routeur, box, décodeur TV' }
      ]
    },
    'Administrative': {
      icon: <FileTextIcon className="category-icon" />,
      categories: [
        { value: 'billing', label: 'Erreur de facturation', description: 'Montant incorrect, double facturation' },
        { value: 'activation_delay', label: 'Retard d\'activation', description: 'Nouvelle ligne, forfait, internet' },
        { value: 'offer_change', label: 'Demande de changement d\'offre non traitée', description: 'Modification de forfait ou service' },
        { value: 'client_info', label: 'Mise à jour des informations client non effectuée', description: 'Données personnelles incorrectes' },
        { value: 'contract', label: 'Problème de contrat', description: 'Conditions, durée, résiliation' }
      ]
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear category when type changes
    if (name === 'type') {
      setFormData(prev => ({
        ...prev,
        category: ''
      }));
    }
    
    // Clear errors
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.size <= 5 * 1024 * 1024) { // 5MB limit
      setFormData(prev => ({
        ...prev,
        attachment: file
      }));
      setErrors(prev => ({
        ...prev,
        attachment: ''
      }));
    } else if (file) {
      setErrors(prev => ({
        ...prev,
        attachment: 'Le fichier doit faire moins de 5MB'
      }));
    }
  };

  const removeAttachment = () => {
    setFormData(prev => ({
      ...prev,
      attachment: null
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.type) {
      newErrors.type = 'Veuillez sélectionner un type de réclamation';
    }
    
    if (!formData.category) {
      newErrors.category = 'Veuillez sélectionner une catégorie';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Veuillez décrire votre problème';
    } else if (formData.description.trim().length < 20) {
      newErrors.description = 'La description doit contenir au moins 20 caractères';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


const handleSubmit = async (e) => {
  e.preventDefault();
    if (!validateForm()) {
      return;
    }
  // Front-end validation
  if (!formData.type || !formData.category || !formData.description.trim()) {
    toast.error("Tous les champs obligatoires doivent être remplis");
    return;
  }

  if (formData.description.trim().length < 20) {
    toast.error("La description doit contenir au moins 20 caractères");
    return;
  }
  
  try {
    const complaintData = new FormData();
    complaintData.append("type", formData.type);
    complaintData.append("category", formData.category);
    complaintData.append("description", formData.description);
    complaintData.append("email", formData.email);
    complaintData.append("fullName", formData.fullName);
    complaintData.append("phone", formData.phone);
    complaintData.append("userId", formData.userId);
    complaintData.append("priority", formData.priority);
    if (formData.attachment) {
      complaintData.append("attachment", formData.attachment);
    }

    const res = await axios.post("http://localhost:5000/api/NewReclamation",
      complaintData
    );

    if (res.status === 201) {
      toast.success("Réclamation envoyée avec succès !");
      setFormData({
        type: "",
        category: "",
        description: "",
        priority: "medium",
        attachment: null,
      });

      // Optional: navigate to tickets page or dashboard
      setTimeout(() => {
        navigate("/tickets");
        window.location.reload();
      }, 1000);
    }
  } catch (error) {
    console.error(error);
    toast.error(error.response?.data?.message || "Erreur serveur");
  }
};

  return (
    <motion.div className="complaint-form-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div className="complaint-form-modal" initial={{ opacity: 0, scale: 0.9, y: 20 }}animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <div className="complaint-form-header">
          <div className="complaint-form-title">
            <FileText className="complaint-form-icon" />
            <h2>Nouvelle Réclamation</h2>
          </div>
          <button 
            className="complaint-form-close"
            onClick={onClose}
            type="button"
          >
            <X size={20} />
          </button>
        </div>

        <form  className="complaint-form">
          {/* Type Selection */}
          <div className="form-section">
            <h3 className="section-title">Type de Réclamation</h3>
            <div className="type-selection">
              {Object.entries(complaintTypes).map(([type, config]) => (
                <motion.div
                  key={type}
                  className={`type-option ${formData.type === type ? 'selected' : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, type, category: '' }))}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="type-icon">
                    {config.icon}
                  </div>
                  <div className="type-content">
                    <h4>{type}</h4>
                    <p>Sélectionnez cette option pour les problèmes {type.toLowerCase()}s</p>
                  </div>
                  <div className="type-radio">
                    <div className={`radio-circle ${formData.type === type ? 'checked' : ''}`}></div>
                  </div>
                </motion.div>
              ))}
            </div>
            {errors.type && <div className="form-error">{errors.type}</div>}
          </div>

          {/* Category Selection */}
          {formData.type && (
            <motion.div 
              className="form-section"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="section-title">Catégorie Spécifique</h3>
              <div className="category-grid">
                {complaintTypes[formData.type].categories.map((category) => (
                  <motion.div
                    key={category.value}
                    className={`category-option ${formData.category === category.value ? 'selected' : ''}`}
                    onClick={() => setFormData(prev => ({ ...prev, category: category.value }))}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="category-content">
                      <h4>{category.label}</h4>
                      <p>{category.description}</p>
                    </div>
                    <div className="category-radio">
                      <div className={`radio-circle ${formData.category === category.value ? 'checked' : ''}`}></div>
                    </div>
                  </motion.div>
                ))}
              </div>
              {errors.category && <div className="form-error">{errors.category}</div>}
            </motion.div>
          )}

          {/* Priority Selection */}
          <div className="form-section">
            <h3 className="section-title">Priorité</h3>
            <div className="priority-selection">
              {[
                { value: 'Low', label: 'Faible', color: '#10b981', description: 'Problème mineur' },
                { value: 'Medium', label: 'Moyenne', color: '#f59e0b', description: 'Problème standard' },
                { value: 'High', label: 'Élevée', color: '#ef4444', description: 'Problème urgent' }
              ].map((priority) => (
                <motion.div
                  key={priority.value}
                  className={`priority-option ${formData.priority === priority.value ? 'selected' : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, priority: priority.description }))}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div 
                    className="priority-indicator"
                    style={{ backgroundColor: priority.color }}
                  ></div>
                  <div className="priority-content">
                    <h4>{priority.label}</h4>
                    <p>{priority.description}</p>
                  </div>
                  <div className="priority-radio">
                    <div className={`radio-circle ${formData.priority === priority.description ? 'checked' : ''}`}></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="form-section">
            <h3 className="section-title">Description du Problème</h3>
            <div className="form-group">
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Décrivez votre problème en détail... (minimum 20 caractères)"
                className={`form-textarea ${errors.description ? 'error' : ''}`}
                rows={6}
              />
              <div className="character-count">
                {formData.description.length}/500
              </div>
            </div>
            {errors.description && <div className="form-error">{errors.description}</div>}
          </div>

          {/* File Attachment */}
          <div className="form-section">
            <h3 className="section-title">Pièce Jointe (Optionnel)</h3>
            <div className="file-upload-area">
              {!formData.attachment ? (
                <label className="file-upload-label">
                  <input
                    type="file"
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    className="file-input"
                  />
                  <div className="file-upload-content">
                    <Upload className="upload-icon" />
                    <p>Cliquez pour sélectionner un fichier</p>
                    <span className="file-types">PDF, DOC, JPG, PNG (max 5MB)</span>
                  </div>
                </label>
              ) : (
                <div className="file-preview">
                  <div className="file-info">
                    <FileTextIcon className="file-icon" />
                    <div className="file-details">
                      <p className="file-name">{formData.attachment.name}</p>
                      <p className="file-size">
                        {(formData.attachment.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="remove-file-btn"
                    onClick={removeAttachment}
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
            </div>
            {errors.attachment && <div className="form-error">{errors.attachment}</div>}
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={onClose} disabled={isSubmitting}            >
              Annuler
            </button>
            <button type="submit" onClick={handleSubmit} className="btn btn-primary" disabled={isSubmitting}            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="loading-icon" />
                  Envoi en cours...
                </>
              ) : (
                <>
                  <FileText size={16} />
                  Envoyer la Réclamation
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default NewComplaintForm;
