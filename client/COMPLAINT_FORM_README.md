# New Complaint Form Component

## Overview
The `NewComplaintForm` component is a comprehensive, user-friendly form for submitting technical and administrative complaints to the telecom service provider.

## Features

### 🎯 Complaint Types
- **Technique**: Technical issues with services
- **Administrative**: Administrative and billing issues

### 📋 Technical Categories
1. **Problème de réseau mobile** - Mobile network issues (cuttings, no signal, weak speed)
2. **Problème d'Internet fixe/ADSL/Fibre** - Fixed internet issues (cuttings, slowness, disconnections)
3. **Problème de ligne fixe** - Landline issues (no dial tone, cuttings, interference)
4. **Problème de téléphone mobile** - Mobile phone issues (settings, SIM blocking)
5. **Panne d'équipement** - Equipment failure (modem, router, box, TV decoder)

### 📋 Administrative Categories
1. **Erreur de facturation** - Billing errors (incorrect amount, double billing)
2. **Retard d'activation** - Activation delays (new line, package, internet)
3. **Demande de changement d'offre non traitée** - Untreated offer change requests
4. **Mise à jour des informations client non effectuée** - Unprocessed client information updates
5. **Problème de contrat** - Contract issues (terms, duration, termination)

### ⚡ Priority Levels
- **Faible** (Low) - Minor issues
- **Moyenne** (Medium) - Standard issues
- **Élevée** (High) - Urgent issues

### 📎 File Attachments
- Supports PDF, DOC, DOCX, JPG, PNG files
- Maximum file size: 5MB
- Drag & drop interface
- File preview with remove option

## Usage

### Basic Implementation
```jsx
import NewComplaintForm from './pages/NewComplaintForm';

function App() {
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (formData) => {
    console.log('Complaint submitted:', formData);
    // Send to your API here
  };

  return (
    <div>
      <button onClick={() => setShowForm(true)}>
        New Complaint
      </button>
      
      {showForm && (
        <NewComplaintForm
          onClose={() => setShowForm(false)}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}
```

### Form Data Structure
```javascript
{
  type: 'Technique' | 'Administrative',
  category: 'mobile_network' | 'internet' | 'landline' | 'mobile_phone' | 'equipment' | 'billing' | 'activation_delay' | 'offer_change' | 'client_info' | 'contract',
  description: 'User description of the problem',
  priority: 'low' | 'medium' | 'high',
  attachment: File | null
}
```

## Styling

The component uses CSS custom properties and follows the existing design system:
- Responsive design with mobile-first approach
- Smooth animations using Framer Motion
- Consistent with the app's color scheme
- Modern card-based layout with hover effects

## Dependencies

- React 19+
- Framer Motion (for animations)
- Lucide React (for icons)

## Customization

### Colors
The form uses CSS custom properties defined in your design system:
- `--primary-*` for primary colors
- `--gray-*` for neutral colors
- `--danger-*` for error states
- `--success-*` for success states

### Animations
All animations are handled by Framer Motion and can be customized by modifying the `initial`, `animate`, and `transition` props.

## Validation

The form includes comprehensive validation:
- Type selection required
- Category selection required
- Description minimum 20 characters
- File size limit (5MB)
- Real-time error display
- Form submission prevention until valid

## Accessibility

- Proper ARIA labels
- Keyboard navigation support
- Screen reader friendly
- High contrast design
- Focus indicators

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile responsive
- Touch-friendly interface

## Future Enhancements

- Integration with backend API
- Real-time status updates
- Email notifications
- Complaint tracking
- Multi-language support
- Advanced file validation
- Rich text editor for descriptions
