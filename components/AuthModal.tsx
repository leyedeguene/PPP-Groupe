import React, { useState } from 'react';
import Modal from './Modal';
import { useAuth } from '../contexts/AuthContext';
import type { User, Zone } from '../types';

interface AuthModalProps {
  onClose: () => void;
  users: User[];
  zones: Zone[];
  onRegister: (userData: Omit<User, 'id' | 'role' | 'ecoPoints' | 'rank'>) => void;
}

const InputField: React.FC<{label: string, name: string, type?: string, required?: boolean, defaultValue?: string, placeholder?: string}> = 
({ label, name, type = 'text', required = true, defaultValue, placeholder }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
        <input 
            type={type} 
            id={name} 
            name={name} 
            defaultValue={defaultValue}
            placeholder={placeholder}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm" 
            required={required} 
        />
    </div>
);


const AuthModal: React.FC<AuthModalProps> = ({ onClose, users, zones, onRegister }) => {
  const { login } = useAuth();
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');

  // FIX: Corrected the type from HTMLFormEvent to HTMLFormElement.
  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;

    const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (foundUser) {
        // In a real app, you would also check the password.
        login(foundUser);
        onClose();
    } else {
        setError("Aucun utilisateur trouvé avec cet e-mail.");
    }
  };

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const confirmPassword = formData.get('confirmPassword') as string;
    const zone = formData.get('zone') as string;

    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      setError('Cet e-mail est déjà utilisé.');
      return;
    }

    onRegister({ name, email, zone });
    // The App component will handle login and closing the modal
  };

  return (
    <Modal title={isRegistering ? "S'inscrire (Citoyen)" : "Se connecter"} onClose={onClose}>
      {isRegistering ? (
        <form onSubmit={handleRegister}>
          <p className="text-gray-600 mb-4">Créez votre compte pour devenir un éco-citoyen actif !</p>
          {error && <p className="text-red-500 text-sm mb-4 bg-red-50 p-3 rounded-md">{error}</p>}
          <div className="space-y-4">
             <InputField label="Nom complet" name="name" type="text" placeholder="Ex: Mariama Diallo" />
             <InputField label="Adresse e-mail" name="email" type="email" placeholder="mariama.diallo@example.com" />
             <div>
                <label htmlFor="zone" className="block text-sm font-medium text-gray-700">Votre zone</label>
                <select id="zone" name="zone" defaultValue="" className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md" required>
                  <option value="" disabled>-- Sélectionner une zone --</option>
                  {zones.map(z => <option key={z.id} value={z.name}>{z.name}</option>)}
                </select>
             </div>
             <InputField label="Mot de passe" name="password" type="password" />
             <InputField label="Confirmer le mot de passe" name="confirmPassword" type="password" />
          </div>
          <div className="mt-6 flex justify-between items-center">
             <button type="button" onClick={() => { setIsRegistering(false); setError(''); }} className="text-sm text-green-600 hover:underline">
                Déjà un compte ? Se connecter
             </button>
             <div className="flex items-center space-x-2">
                <button type="button" onClick={onClose} className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">Annuler</button>
                <button type="submit" className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700">S'inscrire</button>
             </div>
          </div>
        </form>
      ) : (
        <form onSubmit={handleLogin}>
          <p className="text-gray-600 mb-4">
            Connectez-vous pour accéder à votre espace personnel.
          </p>
          {error && <p className="text-red-500 text-sm mb-4 bg-red-50 p-3 rounded-md">{error}</p>}
          <div className="space-y-4">
             <InputField label="Adresse e-mail" name="email" type="email" placeholder="amadou.sow@example.com" />
             <InputField label="Mot de passe" name="password" type="password" defaultValue="password" />
          </div>
          <div className="mt-6 flex justify-between items-center">
             <button type="button" onClick={() => { setIsRegistering(true); setError(''); }} className="text-sm text-green-600 hover:underline">
                Pas encore de compte ? S'inscrire
             </button>
             <div className="flex items-center space-x-2">
                <button type="button" onClick={onClose} className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">Annuler</button>
                <button type="submit" className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700">Se connecter</button>
             </div>
          </div>
        </form>
      )}
    </Modal>
  );
};

export default AuthModal;