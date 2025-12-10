
import React from 'react';

type StatusType = 'pending' | 'in_progress' | 'completed' | 'rejected' | 'accepted';

interface StepCardProps {
  stepNumber: number;
  title: string;
  description: string;
  status?: StatusType;
  progress?: number;
  isActive?: boolean;
  children?: React.ReactNode;
}

const StepCard: React.FC<StepCardProps> = ({
  stepNumber,
  title,
  description,
  status = 'pending',
  progress = 0,
  isActive = false,
}) => {
  const getStatusColor = () => {
    switch (status) {
      case 'completed':
      case 'accepted':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusText = () => {
    if (status === 'in-progress' && progress !== undefined) {
      return `En cours (${progress}%)`;
    }
    switch (status) {
      case 'completed':
      case 'accepted':
        return 'Approuvé';
      case 'in_progress':
        return 'En cours de traitement';
      case 'rejected':
        return 'Refusé';
      default:
        return 'En attente';
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'completed':
      case 'accepted':
        return (
          <svg className="w-5 h-5 mr-1.5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        );
      case 'rejected':
        return (
          <svg className="w-5 h-5 mr-1.5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        );
      case 'in_progress':
        return (
          <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5 mr-1.5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clipRule="evenodd" />
          </svg>
        );
    }
  };

  return (
    <div className="space-y-2">
      <div 
        className={`relative p-6 rounded-lg border-2 transition-all duration-300 ${
          isActive 
            ? 'border-blue-500 bg-blue-50 scale-[1.02] shadow-lg' 
            : 'border-gray-200 bg-white hover:shadow-md'
        }`}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start">
            <div 
              className={`flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full ${
                isActive 
                  ? 'bg-blue-600 text-white' 
                  : status === 'completed' || status === 'accepted'
                    ? 'bg-green-100 text-green-600'
                    : status === 'rejected'
                      ? 'bg-red-100 text-red-600'
                      : 'bg-gray-200 text-gray-600'
              } font-bold text-lg mr-4`}
            >
              {status === 'completed' || status === 'accepted' ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              ) : status === 'rejected' ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              ) : (
                stepNumber
              )}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
              <p className="text-gray-600 mt-1">{description}</p>
            </div>
          </div>
          
          <div className="flex items-center">
            {getStatusIcon()}
            <span 
              className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor()} border`}
            >
              {getStatusText()}
            </span>
          </div>
        </div>
        
        {(status === 'in-progress' || status === 'completed' || status === 'accepted') && progress !== undefined && (
          <div className="mt-4">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Progression</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className={`h-2.5 rounded-full transition-all duration-500 ${
                  status === 'accepted' || progress >= 90 ? 'bg-green-500' : 'bg-blue-600'
                }`}
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}
        
        {isActive && (
          <div className="absolute -top-3 right-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
            Étape actuelle
          </div>
        )}
      </div>
      
      {/* Contenu supplémentaire (sous-étapes, etc.) */}
      {children && (
        <div className="ml-12 mt-2">
          {children}
        </div>
      )}
    </div>
  );
};

export default StepCard;