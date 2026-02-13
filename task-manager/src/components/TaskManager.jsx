import React, { useState } from 'react';
import TaskList from './TaskList';

function TaskManager() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');
    const [editIndex, setEditIndex] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (title === '' || description === '') {
            setError('Both fields are required.');
            return;
        }
        else if (isNaN(title) || isNaN(description)) {
            setError('Title and description must be valid strings.');
            return;
        }

        setError('');

        if (editIndex !== null) {
            const updatedTasks = tasks.map((task, index) =>
                index === editIndex ? { title, description } : task
            );
            setTasks(updatedTasks);
            setEditIndex(null);
        } else {
            setTasks([...tasks, { title, description }]);
        }

        setTitle('');
        setDescription('');
    };

    const handleEdit = (index) => {
        const taskToEdit = tasks[index];
        setTitle(taskToEdit.title);
        setDescription(taskToEdit.description);
        setEditIndex(index);
    };

    const handleDelete = (index) => {
        const newTasks = tasks.filter((_, i) => i !== index);
        setTasks(newTasks);
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
            <div className="w-full max-w-2xl bg-white shadow-lg rounded-xl p-6">
                
          
                <form onSubmit={handleSubmit} className="space-y-4">

                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Task Title"
                        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />

                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Task Description"
                        rows="3"
                        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />

                    {error && (
                        <p className="text-red-500 text-sm">{error}</p>
                    )}

                    <div className="flex gap-3">
                        <button
                            type="submit"
                            className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
                        >
                            {editIndex !== null ? 'Update Task' : 'Add Task'}
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setTitle('');
                                setDescription('');
                                setEditIndex(null);
                            }}
                            className="flex-1 bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500 transition"
                        >
                            Clear
                        </button>
                    </div>
                </form>

                <div className="mt-6">
                    <TaskList
                        tasks={tasks}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                </div>

            </div>
        </div>
    );
}

export default TaskManager;
