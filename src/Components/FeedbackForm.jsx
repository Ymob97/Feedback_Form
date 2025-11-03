import React, { useState } from 'react';
import './FeedbackForm.css'; 

function FeedbackForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    feedback: ''
  });

  const [showConfirmBox, setShowConfirmBox] = useState(false);

  // Gérer les changements dans les champs
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  // Empêche le comportement par défaut du formulaire
  const handleSubmit = (event) => {
    event.preventDefault();
    setShowConfirmBox(true); // Affiche la boîte de confirmation
  };

  // Si l’utilisateur confirme
  const handleConfirm = () => {
    console.log('Soumission du retour :', formData);
    alert('Merci pour vos précieux retours !');

    // Réinitialiser le formulaire
    setFormData({ name: '', email: '', feedback: '' });
    setShowConfirmBox(false);
  };

  // Si l’utilisateur annule
  const handleCancel = () => {
    setShowConfirmBox(false);
  };

  return (
    <div className="feedback-container">
      <form onSubmit={handleSubmit} className="feedback-form">
        <h2>Formulaire de Feedback</h2>
        <p>Merci de partager vos impressions avec nous !</p>

        <label>Nom :</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Email :</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Feedback :</label>
        <textarea
          name="feedback"
          value={formData.feedback}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit">Soumettre</button>
      </form>

      {/* Boîte de confirmation */}
      {showConfirmBox && (
        <div className="confirm-overlay">
          <div className="confirm-box">
            <h3>Veuillez confirmer vos détails</h3>
            <p><strong>Nom :</strong> {formData.name}</p>
            <p><strong>Email :</strong> {formData.email}</p>
            <p><strong>Feedback :</strong> {formData.feedback}</p>

            <div className="confirm-buttons">
              <button onClick={handleConfirm} className="ok-btn">OK</button>
              <button onClick={handleCancel} className="cancel-btn">Annuler</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FeedbackForm;
