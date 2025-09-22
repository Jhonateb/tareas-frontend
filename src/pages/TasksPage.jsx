// src/pages/TasksPage.jsx
import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';

function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await api.get('/tasks');
        setTasks(response.data);
      } catch (err) {
        setError('No se pudieron cargar las tareas. Intenta recargar la página.');
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  const handleTaskAdded = (newTask) => {
    setTasks([newTask, ...tasks]);
  };

  const handleToggleDone = async (id, done) => {
    try {
      const updatedTask = await api.patch(`/tasks/${id}`, { done });
      setTasks(tasks.map(task => task.id === id ? updatedTask.data : task));
    } catch (error) {
      console.error("Error al actualizar la tarea:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(tasks.filter(task => task.id !== id));
    } catch (error) {
      console.error("Error al eliminar la tarea:", error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) return <div className="text-center mt-20 text-xl">Cargando tareas...</div>;
  if (error) return <div className="text-center mt-20 text-xl text-red-500">{error}</div>;

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">
            Lista de Tareas
          </h1>
          <button onClick={handleLogout} className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors font-semibold">
            Cerrar Sesión
          </button>
        </nav>
      </header>

      <main className="container mx-auto p-6">
        <TaskForm onTaskAdded={handleTaskAdded} />

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-700 pb-2 border-b">
            {tasks.length > 0 ? 'Tus Tareas Pendientes' : 'No hay tareas'}
          </h2>
          {tasks.length === 0 && !loading && (
            <p className="text-center text-gray-500 py-10">
              ¡Felicidades, no tienes nada pendiente! Añade una nueva tarea arriba.
            </p>
          )}
          {tasks.map(task => (
            <TaskItem 
              key={task.id} 
              task={task} 
              onToggle={handleToggleDone} 
              onDelete={handleDelete} 
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default TasksPage;