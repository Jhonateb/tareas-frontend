// src/pages/LoginPage.jsx
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../services/api'; 

function LoginPage() {
  const [isRegistering, setIsRegistering] = useState(false); 
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' }); 
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await api.post('/auth/register', { username, password });
      setMessage({ type: 'success', text: '¡Usuario registrado con éxito! Ahora puedes iniciar sesión.' });
      setIsRegistering(false); 
      setUsername('');
      setPassword('');
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Error al registrar.' });
      console.error('Error de registro:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' }); 

    if (isRegistering) {
      handleRegister();
    } else {
      try {
        await login(username, password);
        navigate('/tasks'); 
      } catch (err) {
        setMessage({ type: 'error', text: 'Credenciales incorrectas. Inténtalo de nuevo.' });
        console.error('Error de login:', err);
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="p-8 bg-white rounded-lg shadow-md w-full max-w-sm">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
          {isRegistering ? 'Crear Cuenta' : 'Iniciar Sesión'}
        </h1>

        {message.text && (
          <p className={`p-3 rounded-lg mb-4 text-center text-sm ${
            message.type === 'success' ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'
          }`}>
            {message.text}
          </p>
        )}
        
        <div className="mb-4">
          <label className="block text-gray-700 mb-2 font-semibold">Usuario</label>
          <input
            type="text"
            placeholder="Tu nombre de usuario"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 mb-2 font-semibold">Contraseña</label>
          <input
            type="password"
            placeholder="Mínimo 6 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors font-bold">
          {isRegistering ? 'Registrarse' : 'Entrar'}
        </button>
        
        <div className="text-center mt-4">
          <button 
            type="button" 
            onClick={() => setIsRegistering(!isRegistering)} 
            className="text-sm text-blue-500 hover:underline"
          >
            {isRegistering ? '¿Ya tienes una cuenta? Inicia Sesión' : '¿No tienes cuenta? Regístrate'}
          </button>
        </div>
      </form>
    </div>
  );
}
export default LoginPage;