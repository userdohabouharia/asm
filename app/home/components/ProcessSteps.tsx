import React, { useState, useEffect } from 'react';
import { CheckCircle, Clock, AlertCircle, FileText, Send, Check, X, Plane, FileCheck, Luggage } from 'lucide-react';

type ApplicationStatus = 'pending' | 'in_progress' | 'accepted' | 'rejected';

interface SubStep {
  id: number;
  title: string;
  completed: boolean;
  description?: string;
}

const ProcessSteps = () => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [progress, setProgress] = useState<number>(0);
  const [applicationStatus, setApplicationStatus] = useState<ApplicationStatus>('pending');
  const [subSteps, setSubSteps] = useState<SubStep[]>([
    { 
      id: 1, 
      title: 'Réserver un billet d\'avion aller-retour',
      description: 'Réservez votre vol au moins 15 jours avant votre départ',
      completed: false 
    },
    { 
      id: 2, 
      title: 'Souscrire à une assurance voyage complète',
      description: 'Assurance médicale obligatoire pour la durée du séjour',
      completed: false 
    },
    { 
      id: 3, 
      title: 'Vérifier la validité des documents',
      description: 'Passeport valide 6 mois après la date de retour',
      completed: false 
    },
    { 
      id: 4, 
      title: 'Préparer les documents d\'immigration',
      description: 'Visa, lettre d\'invitation, preuves d\'hébergement',
      completed: false 
    },
    { 
      id: 5, 
      title: 'Vérifier les formalités sanitaires',
      description: 'Vaccins obligatoires et restrictions COVID-19',
      completed: false 
    },
  ]);

  // Simuler le chargement de la progression et les sous-étapes
  useEffect(() => {
    if (currentStep === 2) {
      // Définir le statut en fonction de la progression
      if (progress >= 90) {
        setApplicationStatus('accepted');
      } else if (progress <= 1) {
        setApplicationStatus('rejected');
      } else {
        setApplicationStatus('in_progress');
      }
    }
  }, [currentStep, progress]);

  // Simuler le chargement de la progression
  useEffect(() => {
    if (currentStep === 2) {
      // Réinitialiser la progression
      setProgress(0);
      
      // Simuler le chargement de la progression
      const timer = setInterval(() => {
        setProgress(prev => {
          // Arrêter la simulation à 100%
          if (prev >= 100) {
            clearInterval(timer);
            setApplicationStatus('accepted');
            return 90; // 90% pour le statut accepté
          } else if (prev >= 40 && prev < 50) {
            // Simuler un refus (1% de chance)
            if (Math.random() < 0.01) {
              clearInterval(timer);
              setApplicationStatus('rejected');
              return 1;
            }
          } else if (prev >= 45 && prev < 55) {
            // Simuler un statut en cours (50%)
            clearInterval(timer);
            setApplicationStatus('in_progress');
            return 50;
          }
          // Augmenter progressivement
          return prev + 5;
        });
      }, 500);

      return () => clearInterval(timer);
    }
  }, [currentStep]);

  // Fonction pour obtenir l'icône d'une étape
  const getStepIcon = (stepNumber: number) => {
    switch(stepNumber) {
      case 1: return <FileText className="w-6 h-6" />;
      case 2: return <FileCheck className="w-6 h-6" />;
      case 3: return <Plane className="w-6 h-6" />;
      default: return <FileText className="w-6 h-6" />;
    }
  };

  // Fonction pour obtenir le titre d'une étape
  const getStepTitle = (stepNumber: number) => {
    switch(stepNumber) {
      case 1: return '1. Soumission du dossier';
      case 2: return '2. Vérification du dossier';
      case 3: return '3. Préparation du voyage';
      default: return `Étape ${stepNumber}`;
    }
  };

  // Fonction pour obtenir la description d'une étape
  const getStepDescription = (stepNumber: number) => {
    if (stepNumber === 2) {
      if (applicationStatus === 'accepted') {
        return 'Votre dossier est accepté à 90% - En attente de finalisation';
      } else if (applicationStatus === 'rejected') {
        return 'Dossier refusé (1% de chance d\'acceptation)';
      } else if (applicationStatus === 'in_progress') {
        return `Traitement en cours (${progress}% complété)`;
      }
      return 'Votre dossier est en attente de traitement par nos services.';
    } else if (stepNumber === 1) {
      return 'Complétez le formulaire avec vos informations personnelles et téléchargez les documents nécessaires.';
    } else if (stepNumber === 3) {
      return 'Suivez ces étapes pour préparer votre voyage en toute sérénité.';
    }
    return '';
  };

  // Fonction pour gérer le clic sur une étape
  const handleStepClick = (stepNumber: number) => {
    // Ne pas permettre de revenir en arrière si l'étape 2 n'est pas terminée
    if (stepNumber === 3 && currentStep < 2) {
      return;
    }
    
    setCurrentStep(stepNumber);
    
    // Réinitialiser la progression pour l'étape 2
    if (stepNumber === 2) {
      setProgress(0);
      setApplicationStatus('pending');
    }
  };

  // Fonction pour basculer l'état d'une sous-étape
  const toggleSubStep = (id: number, e: React.MouseEvent) => {
    e.stopPropagation(); // Empêcher le déclenchement du clic sur la carte
    setSubSteps(subSteps.map(step => 
      step.id === id ? { ...step, completed: !step.completed } : step
    ));
  };

  // Vérifier si toutes les sous-étapes sont complétées
  const allSubStepsCompleted = subSteps.every(step => step.completed);

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6">
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Processus de Demande de Visa</h1>
        <p className="text-gray-600">Suivez les étapes pour compléter votre demande de visa</p>
      </div>

      <div className="space-y-4">
        {/* Étape 1 - Remplissage des informations */}
        <div 
          className={`p-5 sm:p-6 rounded-xl border-2 transition-all duration-200 ${
            currentStep === 1 
              ? 'border-blue-500 bg-blue-50 shadow-md' 
              : 'border-gray-200 hover:border-blue-300 bg-white hover:shadow-sm'
          }`}
          onClick={() => handleStepClick(1)}
        >
          <div className="flex items-start">
            <div className={`flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center ${
              currentStep > 1 ? 'bg-green-100 text-green-600' : 
              currentStep === 1 ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'
            }`}>
              {currentStep > 1 ? (
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6" />
              ) : (
                <FileText className="w-5 h-5 sm:w-6 sm:h-6" />
              )}
            </div>
            <div className="ml-3 sm:ml-4 flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900">1. Soumission du dossier</h3>
                {currentStep > 1 ? (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mt-1 sm:mt-0">
                    <Check className="w-3 h-3 mr-1" /> Terminé
                  </span>
                ) : currentStep === 1 ? (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mt-1 sm:mt-0">
                    <Clock className="w-3 h-3 mr-1" /> En cours
                  </span>
                ) : (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 mt-1 sm:mt-0">
                    En attente
                  </span>
                )}
              </div>
              
              <p className="mt-1 text-sm sm:text-base text-gray-600">
                Complétez le formulaire avec vos informations personnelles et téléchargez les documents nécessaires.
              </p>
              
              {currentStep === 1 && (
                <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h2a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-blue-800">Documents requis</h3>
                      <div className="mt-1 text-sm text-blue-700">
                        <ul className="list-disc pl-5 space-y-1">
                          <li>Formulaire de demande dûment rempli</li>
                          <li>Passeport valide (6 mois minimum après la date de retour)</li>
                          <li>Deux photos d'identité récentes (format 35x45mm)</li>
                          <li>Justificatifs de réservation d'hébergement</li>
                          <li>Preuve de ressources financières suffisantes</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {currentStep === 1 && (
                <div className="mt-4">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStepClick(2);
                    }}
                    className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center"
                  >
                    Commencer la demande
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Étape 2 - Vérification du dossier */}
        <div 
          className={`p-5 sm:p-6 rounded-xl border-2 transition-all duration-200 ${
            currentStep === 2 
              ? 'border-blue-500 bg-blue-50 shadow-md' 
              : currentStep > 2
                ? 'border-green-100 bg-white'
                : 'border-gray-200 hover:border-blue-300 bg-white hover:shadow-sm'
          } ${currentStep < 2 ? 'opacity-60' : 'cursor-pointer'}`}
          onClick={() => currentStep >= 2 && handleStepClick(2)}
        >
          <div className="flex items-start">
            <div className={`flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center ${
              currentStep > 2 ? 'bg-green-100 text-green-600' : 
              currentStep === 2 ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'
            }`}>
              {currentStep > 2 ? (
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6" />
              ) : (
                <FileCheck className="w-5 h-5 sm:w-6 sm:h-6" />
              )}
            </div>
            <div className="ml-3 sm:ml-4 flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900">2. Vérification du dossier</h3>
                {currentStep > 2 ? (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mt-1 sm:mt-0">
                    <Check className="w-3 h-3 mr-1" /> Terminé
                  </span>
                ) : currentStep === 2 ? (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mt-1 sm:mt-0">
                    <Clock className="w-3 h-3 mr-1" /> En cours
                  </span>
                ) : (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 mt-1 sm:mt-0">
                    En attente
                  </span>
                )}
              </div>
              
              <p className="mt-1 text-sm sm:text-base text-gray-600">
                {getStepDescription(2)}
              </p>
              
              {currentStep >= 2 && (
                <div className="mt-3 space-y-3">
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                      className={`h-2.5 rounded-full transition-all duration-500 ${
                        applicationStatus === 'accepted' ? 'bg-green-500' :
                        applicationStatus === 'rejected' ? 'bg-red-500' :
                        'bg-blue-600'
                      }`} 
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Statut du dossier</span>
                    <span className="font-medium">
                      {applicationStatus === 'accepted' && 'Accepté à 90%'}
                      {applicationStatus === 'rejected' && 'Refusé (1%)'}
                      {applicationStatus === 'in_progress' && `En cours (${progress}%)`}
                      {applicationStatus === 'pending' && 'En attente'}
                    </span>
                  </div>
                  
                  {applicationStatus === 'accepted' && (
                    <div className="p-3 bg-green-50 border border-green-100 rounded-lg mt-2">
                      <div className="flex">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <div className="ml-3">
                          <h3 className="text-sm font-medium text-green-800">Dossier accepté à 90%</h3>
                          <div className="mt-1 text-sm text-green-700">
                            Votre demande est en cours de finalisation. Préparez votre voyage !
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {applicationStatus === 'rejected' && (
                    <div className="p-3 bg-red-50 border border-red-100 rounded-lg mt-2">
                      <div className="flex">
                        <X className="h-5 w-5 text-red-500 flex-shrink-0" />
                        <div className="ml-3">
                          <h3 className="text-sm font-medium text-red-800">Dossier refusé (1%)</h3>
                          <div className="mt-1 text-sm text-red-700">
                            Malheureusement, votre demande n'a pas été acceptée. Contactez-nous pour plus d'informations.
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {applicationStatus === 'in_progress' && (
                    <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg mt-2">
                      <div className="flex">
                        <Clock className="h-5 w-5 text-blue-500 flex-shrink-0" />
                        <div className="ml-3">
                          <h3 className="text-sm font-medium text-blue-800">Traitement en cours</h3>
                          <div className="mt-1 text-sm text-blue-700">
                            Notre équipe examine actuellement votre dossier. Cette étape peut prendre quelques jours.
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {currentStep === 2 && (
                    <div className="mt-4 flex justify-end">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          if (applicationStatus === 'accepted') {
                            handleStepClick(3);
                          } else {
                            // Simuler un rechargement ou une nouvelle vérification
                            setProgress(0);
                            setApplicationStatus('pending');
                          }
                        }}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center"
                      >
                        {applicationStatus === 'accepted' ? 'Voir la préparation du voyage' : 'Actualiser le statut'}
                        <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Étape 3 - Préparation du voyage */}
        <div 
          className={`p-5 sm:p-6 rounded-xl border-2 transition-all duration-200 ${
            currentStep === 3 
              ? 'border-blue-500 bg-blue-50 shadow-md' 
              : currentStep > 3
                ? 'border-green-100 bg-white'
                : 'border-gray-200 hover:border-blue-300 bg-white hover:shadow-sm'
          } ${currentStep < 3 ? 'opacity-60' : 'cursor-pointer'}`}
          onClick={() => currentStep >= 3 && handleStepClick(3)}
        >
          <div className="flex items-start">
            <div className={`flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center ${
              currentStep > 3 ? 'bg-green-100 text-green-600' : 
              currentStep === 3 ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'
            }`}>
              {currentStep > 3 ? (
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6" />
              ) : (
                <Plane className="w-5 h-5 sm:w-6 sm:h-6" />
              )}
            </div>
            <div className="ml-3 sm:ml-4 flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900">3. Préparation du voyage</h3>
                {currentStep > 3 ? (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mt-1 sm:mt-0">
                    <Check className="w-3 h-3 mr-1" /> Terminé
                  </span>
                ) : currentStep === 3 ? (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mt-1 sm:mt-0">
                    <Clock className="w-3 h-3 mr-1" /> En cours
                  </span>
                ) : (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 mt-1 sm:mt-0">
                    En attente
                  </span>
                )}
              </div>
              
              <p className="mt-1 text-sm sm:text-base text-gray-600">
                Préparez votre voyage en suivant ces étapes essentielles.
              </p>
              
              {currentStep === 3 && applicationStatus === 'accepted' && (
                <div className="mt-3 space-y-3">
                  <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg">
                    <div className="flex">
                      <svg className="h-5 w-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h2a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-blue-800">Liste des préparatifs</h3>
                        <div className="mt-1 text-sm text-blue-700">
                          Voici les étapes à suivre pour préparer votre voyage en toute sérénité.
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    {subSteps.map(step => (
                      <div 
                        key={step.id} 
                        className={`flex items-start p-3 rounded-lg transition-colors ${
                          step.completed 
                            ? 'bg-green-50 border border-green-100' 
                            : 'bg-gray-50 hover:bg-gray-100 border border-gray-100'
                        }`}
                        onClick={(e) => toggleSubStep(step.id, e)}
                      >
                        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center mt-0.5 mr-3 flex-shrink-0 ${
                          step.completed 
                            ? 'bg-green-500 border-green-500' 
                            : 'border-gray-300 bg-white'
                        }`}>
                          {step.completed && (
                            <Check className="w-3 h-3 text-white" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                            <span className={`text-sm font-medium ${step.completed ? 'text-gray-500 line-through' : 'text-gray-800'}`}>
                              {step.title}
                            </span>
                            {step.completed && (
                              <span className="text-xs text-green-600 mt-1 sm:mt-0">✓ Effectué</span>
                            )}
                          </div>
                          {step.description && (
                            <p className="text-xs text-gray-500 mt-1">{step.description}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="p-3 bg-green-50 border border-green-100 rounded-lg mt-2">
                    <div className="flex">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-green-800">Prêt pour le départ !</h3>
                        <div className="mt-1 text-sm text-green-700">
                          {allSubStepsCompleted 
                            ? 'Toutes les étapes sont terminées ! Vous êtes prêt pour votre voyage.'
                            : 'Une fois toutes ces étapes terminées, vous serez prêt pour votre voyage !'}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-end mt-4">
                    <button
                      className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors flex items-center"
                      onClick={(e) => {
                        e.stopPropagation();
                        alert('Merci d\'avoir utilisé notre service de suivi de demande de visa !');
                      }}
                    >
                      Terminer la procédure
                      <Check className="w-4 h-4 ml-2" />
                    </button>
                  </div>
                </div>
              )}
              
              {currentStep === 3 && applicationStatus !== 'accepted' && (
                <div className="mt-4 p-3 bg-yellow-50 border border-yellow-100 rounded-lg">
                  <div className="flex">
                    <AlertCircle className="h-5 w-5 text-yellow-500 flex-shrink-0" />
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-yellow-800">En attente de validation</h3>
                      <div className="mt-1 text-sm text-yellow-700">
                        Cette section sera disponible une fois votre dossier accepté à 90%.
                      </div>
                      
                      {applicationStatus === 'rejected' && (
                        <div className="mt-2">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleStepClick(2);
                            }}
                            className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                          >
                            Voir le statut de mon dossier
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row justify-between items-center pt-6 border-t border-gray-200">
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleStepClick(currentStep - 1);
          }}
          disabled={currentStep === 1}
          className={`px-4 sm:px-6 py-2 rounded-lg transition-colors flex items-center ${
            currentStep === 1
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300 shadow-sm'
          }`}
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Étape précédente
        </button>
        
        <div className="mt-4 sm:mt-0">
          {currentStep < 3 ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleStepClick(currentStep + 1);
              }}
              className="px-4 sm:px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center shadow-sm"
              disabled={currentStep === 2 && applicationStatus !== 'accepted'}
            >
              {currentStep === 2 ? 'Voir la préparation du voyage' : 'Continuer'}
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default ProcessSteps;
