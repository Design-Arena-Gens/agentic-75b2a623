'use client';

import { useState } from 'react';

const slides = [
  {
    id: 1,
    title: "Entraînement en Binôme",
    content: (
      <div className="intro-slide">
        <h2>Entraînement en Binôme</h2>
        <p className="subtitle">Formation 2* APNEA DIVER FASSAS/CMAS</p>
        <p className="subtitle">Cours Théorique Pédagogique</p>
        <p className="instructor">Instructeur: Mohammed Amine Kerkeb<br/>2* APNEA INSTRUCTOR FASSAS/CMAS</p>
      </div>
    )
  },
  {
    id: 2,
    title: "Importance du Binôme en Apnée",
    content: (
      <>
        <h2>Importance du Binôme en Apnée</h2>
        <h3>Pourquoi l'entraînement en binôme est essentiel ?</h3>
        <ul>
          <li>La sécurité est la priorité absolue en apnée</li>
          <li>Surveillance constante pendant toute la plongée</li>
          <li>Intervention rapide en cas d'incident (samba, syncope)</li>
          <li>Motivation mutuelle et progression commune</li>
          <li>Apprentissage des techniques de sauvetage</li>
        </ul>
        <div className="warning-box">
          <strong>⚠️ RÈGLE D'OR :</strong> Ne jamais plonger seul ! Un apnéiste seul est un apnéiste en danger.
        </div>
      </>
    )
  },
  {
    id: 3,
    title: "Rôles et Responsabilités",
    content: (
      <>
        <h2>Rôles et Responsabilités</h2>
        <div className="grid-2">
          <div className="card">
            <h4>L'Apnéiste (Plongeur)</h4>
            <ul>
              <li>Communiquer son plan de plongée</li>
              <li>Signaler son état physique/mental</li>
              <li>Respecter ses limites</li>
              <li>Exécuter les signes convenus</li>
              <li>Prévenir le binôme de toute difficulté</li>
            </ul>
          </div>
          <div className="card">
            <h4>Le Sécurité Surface (Binôme)</h4>
            <ul>
              <li>Observer l'apnéiste en continu</li>
              <li>Chronométrer la plongée</li>
              <li>Surveiller les signes de détresse</li>
              <li>Intervenir si nécessaire</li>
              <li>Gérer la récupération</li>
            </ul>
          </div>
        </div>
        <div className="highlight-box">
          <strong>Communication claire = Sécurité optimale</strong>
        </div>
      </>
    )
  },
  {
    id: 4,
    title: "Briefing Pré-Plongée",
    content: (
      <>
        <h2>Briefing Pré-Plongée</h2>
        <h3>Éléments essentiels à communiquer :</h3>
        <ul>
          <li><strong>Objectif de la plongée :</strong> Profondeur, durée, type d'exercice</li>
          <li><strong>État physique :</strong> Fatigue, stress, condition du jour</li>
          <li><strong>Signes de communication :</strong> OK, problème, remontée</li>
          <li><strong>Protocole d'intervention :</strong> Quand et comment intervenir</li>
          <li><strong>Temps de récupération :</strong> Ratio plongée/repos adapté</li>
        </ul>
        <div className="highlight-box">
          <p><strong>Temps minimum recommandé :</strong></p>
          <p>Ratio 1:3 → Pour 1 minute d'apnée, 3 minutes de récupération</p>
          <p>Ratio 1:4 pour les apnées profondes ou intensives</p>
        </div>
      </>
    )
  },
  {
    id: 5,
    title: "Techniques de Surveillance en Surface",
    content: (
      <>
        <h2>Techniques de Surveillance en Surface</h2>
        <h3>Positionnement du binôme :</h3>
        <ul>
          <li>Se placer au-dessus du point de descente</li>
          <li>Maintenir un contact visuel constant</li>
          <li>Surveiller les bulles et mouvements</li>
          <li>Observer le comportement à la remontée</li>
        </ul>
        <h3>Signes d'alerte à surveiller :</h3>
        <ul>
          <li>Mouvements anormaux ou saccadés</li>
          <li>Perte de bulles ou bulles irrégulières</li>
          <li>Remontée trop rapide ou trop lente</li>
          <li>Absence de signe OK en surface</li>
          <li>Visage crispé, regard vide</li>
        </ul>
        <div className="warning-box">
          <strong>Les 10 premières secondes en surface sont critiques !</strong>
        </div>
      </>
    )
  },
  {
    id: 6,
    title: "Protocole de Sécurité en Profondeur",
    content: (
      <>
        <h2>Protocole de Sécurité en Profondeur</h2>
        <h3>Canard de sécurité (-15m minimum) :</h3>
        <ul>
          <li>Descendre à la rencontre de l'apnéiste</li>
          <li>Effectuer un contact visuel et physique</li>
          <li>Vérifier l'état de conscience (regard, réactivité)</li>
          <li>Accompagner les derniers mètres de remontée</li>
        </ul>
        <div className="highlight-box">
          <h4>Technique du canard :</h4>
          <ul>
            <li>Timing : Descendre quand l'apnéiste amorce sa remontée</li>
            <li>Profondeur : Minimum -15m, idéalement -20m</li>
            <li>Contact : Main sur l'épaule, échange de regard</li>
            <li>Accompagnement : Remonter légèrement en dessous</li>
          </ul>
        </div>
      </>
    )
  },
  {
    id: 7,
    title: "Gestion de la Récupération",
    content: (
      <>
        <h2>Gestion de la Récupération</h2>
        <h3>Phase de récupération en surface :</h3>
        <ul>
          <li><strong>0-10 secondes :</strong> Surveillance maximale (risque syncope)</li>
          <li><strong>Signes OK :</strong> Verbal + visuel obligatoires</li>
          <li><strong>Respiration :</strong> Profonde, calme, contrôlée</li>
          <li><strong>Communication :</strong> "Je vais bien" + contact visuel</li>
        </ul>
        <div className="grid-2">
          <div className="card">
            <h4>Récupération normale</h4>
            <ul>
              <li>Respiration régulière</li>
              <li>Regard clair</li>
              <li>Réponses cohérentes</li>
              <li>Contrôle moteur OK</li>
            </ul>
          </div>
          <div className="card">
            <h4>Signes d'alerte</h4>
            <ul>
              <li>Hyperventilation</li>
              <li>Regard vide/confus</li>
              <li>Absence de réponse</li>
              <li>Mouvements anormaux</li>
            </ul>
          </div>
        </div>
      </>
    )
  },
  {
    id: 8,
    title: "Reconnaissance et Gestion des Incidents",
    content: (
      <>
        <h2>Reconnaissance et Gestion des Incidents</h2>
        <h3>La Samba (perte de contrôle moteur) :</h3>
        <ul>
          <li>Mouvements involontaires, tremblements</li>
          <li>Maintenir les voies aériennes hors de l'eau</li>
          <li>Parler à la personne, stimulation verbale</li>
          <li>Récupération généralement rapide (10-30 secondes)</li>
        </ul>
        <h3>La Syncope (perte de conscience) :</h3>
        <ul>
          <li>Absence totale de réaction</li>
          <li>Sortir immédiatement le visage de l'eau</li>
          <li>Retirer le masque, insufflations si besoin</li>
          <li>Appeler les secours si pas de reprise rapide</li>
        </ul>
        <div className="warning-box">
          <strong>PRÉVENTION :</strong> La majorité des incidents sont évitables avec une bonne préparation et une surveillance attentive.
        </div>
      </>
    )
  },
  {
    id: 9,
    title: "Techniques de Sauvetage",
    content: (
      <>
        <h2>Techniques de Sauvetage</h2>
        <h3>Procédure d'intervention :</h3>
        <div className="highlight-box">
          <ol style={{listStyle: 'decimal', paddingLeft: '20px'}}>
            <li><strong>Approche :</strong> Rapide mais contrôlée</li>
            <li><strong>Prise de contact :</strong> Par derrière, sous les aisselles</li>
            <li><strong>Maintien en surface :</strong> Tête hors de l'eau, masque retiré</li>
            <li><strong>Stimulation :</strong> Verbale et physique (tapes sur les joues)</li>
            <li><strong>Insufflations :</strong> Si pas de respiration spontanée</li>
            <li><strong>Sortie de l'eau :</strong> Si pas d'amélioration rapide</li>
          </ol>
        </div>
        <h3>Pratique régulière obligatoire :</h3>
        <ul>
          <li>Exercices de remorquage</li>
          <li>Simulation de sauvetage</li>
          <li>Retrait du masque</li>
          <li>Insufflations en surface</li>
        </ul>
      </>
    )
  },
  {
    id: 10,
    title: "Check-list de Sécurité",
    content: (
      <>
        <h2>Check-list de Sécurité</h2>
        <h3>Avant chaque session :</h3>
        <ul>
          <li>✓ Briefing complet effectué</li>
          <li>✓ Signes de communication validés</li>
          <li>✓ Matériel vérifié (masque, palmes, lest)</li>
          <li>✓ Conditions météo/mer acceptables</li>
          <li>✓ Moyens de communication (sifflet, téléphone)</li>
        </ul>
        <h3>Pendant la session :</h3>
        <ul>
          <li>✓ Surveillance continue et active</li>
          <li>✓ Respect des temps de récupération</li>
          <li>✓ Communication régulière</li>
          <li>✓ Écoute de son corps et de son binôme</li>
        </ul>
        <div className="highlight-box" style={{textAlign: 'center', marginTop: '30px'}}>
          <h3 style={{color: '#667eea'}}>Un binôme solide = Une apnée en sécurité</h3>
          <p style={{fontSize: '1.2rem', marginTop: '15px'}}>La confiance se construit par la pratique et la communication</p>
        </div>
      </>
    )
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const downloadSlide = () => {
    window.print();
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Formation 2* APNEA DIVER FASSAS/CMAS</h1>
        <p>Entraînement en Binôme - Cours Théorique</p>
      </div>

      <div className="controls">
        <button onClick={prevSlide} className="btn btn-primary">
          ← Précédent
        </button>
        <button onClick={nextSlide} className="btn btn-primary">
          Suivant →
        </button>
        <button onClick={downloadSlide} className="btn btn-download">
          📥 Télécharger/Imprimer
        </button>
      </div>

      <div className="slide-container">
        <div className="slide-number">
          Slide {currentSlide + 1} / {slides.length}
        </div>
        <div className="slide">
          {slides[currentSlide].content}
        </div>
      </div>

      <div style={{textAlign: 'center', color: 'white', marginTop: '30px', opacity: 0.8}}>
        <p>Utilisez les boutons pour naviguer entre les slides</p>
        <p>Cliquez sur "Télécharger/Imprimer" pour sauvegarder en PDF ou imprimer</p>
      </div>
    </div>
  );
}
