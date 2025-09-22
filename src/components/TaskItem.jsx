// src/components/TaskItem.jsx

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className={`p-4 rounded-lg shadow-md flex items-center justify-between transition-colors ${task.done ? 'bg-green-100' : 'bg-white'}`}>
      <div className="flex-1">
        <h3 className={`text-lg font-bold text-gray-800 ${task.done ? 'line-through text-gray-500' : ''}`}>
          {task.title}
        </h3>
        {task.description && (
          <p className={`text-gray-600 text-sm mt-1 ${task.done ? 'line-through' : ''}`}>
            {task.description}
          </p>
        )}
      </div>
      <div className="flex items-center space-x-3 ml-4">
        <button
          onClick={() => onToggle(task.id, !task.done)}
          className={`px-4 py-1.5 text-sm font-semibold rounded-full text-white transition-colors ${task.done ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-green-500 hover:bg-green-600'}`}
        >
          {task.done ? 'Pendiente' : 'Completar'}
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="px-4 py-1.5 text-sm font-semibold bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default TaskItem;