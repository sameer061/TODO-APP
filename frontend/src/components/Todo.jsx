import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

export default function Todo() {
    const [tasks, setTasks] = useState([]);
    const [inputValue, setInputvalue] = useState('');
    const [editingTask, setEditingTask] = useState(null);
    const [editValue, setEditValue] = useState('');
    
    useEffect(() => {
        fetchTask();
    }, []);

    const fetchTask = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/');
            setTasks(response.data);
            
            // Welcome message on first load
            if (response.data.length === 0) {
                setTimeout(() => {
                    Swal.fire({
                        title: 'Welcome to Todo App! 👋',
                        text: 'Start by adding your first task above',
                        icon: 'info',
                        confirmButtonText: 'Let\'s Go!',
                        confirmButtonColor: '#3b82f6',
                        background: 'linear-gradient(45deg, #f0f9ff, #e0f2fe)',
                        backdrop: 'rgba(59,130,246,0.1)',
                        showClass: {
                            popup: 'animate__animated animate__fadeInDown'
                        }
                    });
                }, 500);
            } else {
                // Show loading success for existing tasks
                Swal.fire({
                    icon: 'success',
                    title: 'Tasks Loaded!',
                    text: `Found ${response.data.length} task${response.data.length !== 1 ? 's' : ''}`,
                    toast: true,
                    position: 'top-end',
                    showConfirmButton: false,
                    timer: 2000,
                    background: '#f0fdf4',
                    color: '#166534'
                });
            }
        } catch (error) {
            console.log('Error fetching tasks:', error);
            Swal.fire({
                icon: 'error',
                title: 'Connection Error',
                text: 'Failed to load tasks. Please check your connection.',
                confirmButtonColor: '#dc2626'
            });
        }
    };

    const addTask = async () => {
        try {
            if (inputValue.trim() !== '') {
                const response = await axios.post('http://127.0.0.1:8000/add/', {
                    title: inputValue,
                    completed: false
                });
                setTasks([...tasks, response.data]);
                setInputvalue('');
                
                // Success alert
                Swal.fire({
                    icon: 'success',
                    title: 'Task Added!',
                    text: `"${response.data.title}" has been added to your list`,
                    toast: true,
                    position: 'top-end',
                    showConfirmButton: false,
                    timer: 3000,
                    timerProgressBar: true,
                    background: '#f0fdf4',
                    color: '#166534'
                });
            } else {
                // Warning for empty input
                Swal.fire({
                    icon: 'warning',
                    title: 'Oops!',
                    text: 'Please enter a task before adding',
                    toast: true,
                    position: 'top-end',
                    showConfirmButton: false,
                    timer: 2000,
                    background: '#fef3cd',
                    color: '#856404'
                });
            }
        } catch (error) {
            console.log('Error adding task:', error);
            // Error alert
            Swal.fire({
                icon: 'error',
                title: 'Error!',
                text: 'Failed to add task. Please try again.',
                confirmButtonColor: '#dc2626'
            });
        }
    };

    const deleteTask = async (taskId) => {
        const task = tasks.find(t => t.id === taskId);
        
        // Confirmation dialog
        const result = await Swal.fire({
            title: 'Delete Task?',
            text: `Are you sure you want to delete "${task.title}"?`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#dc2626',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Yes, delete it!',
            cancelButtonText: 'Cancel',
            background: '#fef2f2',
            backdrop: 'rgba(0,0,0,0.4)'
        });

        if (result.isConfirmed) {
            try {
                await axios.delete(`http://127.0.0.1:8000/delete/${taskId}/`);
                setTasks(tasks.filter(task => task.id !== taskId));
                
                // Success alert
                Swal.fire({
                    icon: 'success',
                    title: 'Deleted!',
                    text: 'Task has been deleted successfully',
                    toast: true,
                    position: 'top-end',
                    showConfirmButton: false,
                    timer: 2000,
                    timerProgressBar: true,
                    background: '#fef2f2',
                    color: '#dc2626'
                });
            } catch (error) {
                console.log('Error deleting task:', error);
                // Error alert
                Swal.fire({
                    icon: 'error',
                    title: 'Error!',
                    text: 'Failed to delete task. Please try again.',
                    confirmButtonColor: '#dc2626'
                });
            }
        }
    };

    const toggleComplete = async (taskId) => {
        try {
            const task = tasks.find(t => t.id === taskId);
            const response = await axios.put(`http://127.0.0.1:8000/update/${taskId}/`, {
                ...task,
                completed: !task.completed
            });
            setTasks(tasks.map(t => t.id === taskId ? response.data : t));
            
            // Celebration or undo alert
            if (!task.completed) {
                // Task was just completed
                Swal.fire({
                    icon: 'success',
                    title: 'Well Done! 🎉',
                    text: `"${task.title}" completed!`,
                    toast: true,
                    position: 'top-end',
                    showConfirmButton: false,
                    timer: 2000,
                    timerProgressBar: true,
                    background: '#f0fdf4',
                    color: '#166534',
                    showClass: {
                        popup: 'animate__animated animate__bounceInRight'
                    }
                });
                
                // Check if all tasks are completed
                const updatedTasks = tasks.map(t => t.id === taskId ? {...t, completed: true} : t);
                const allCompleted = updatedTasks.every(t => t.completed);
                
                if (allCompleted && updatedTasks.length > 1) {
                    setTimeout(() => {
                        Swal.fire({
                            title: 'Congratulations! 🎊',
                            text: 'You\'ve completed all your tasks!',
                            icon: 'success',
                            confirmButtonText: 'Awesome!',
                            confirmButtonColor: '#059669',
                            background: 'linear-gradient(45deg, #f0fdf4, #ecfdf5)',
                            backdrop: 'rgba(0,100,0,0.2)',
                            showClass: {
                                popup: 'animate__animated animate__bounceIn'
                            }
                        });
                    }, 1000);
                }
            } else {
                // Task was uncompleted
                Swal.fire({
                    icon: 'info',
                    title: 'Task Reopened',
                    text: `"${task.title}" marked as pending`,
                    toast: true,
                    position: 'top-end',
                    showConfirmButton: false,
                    timer: 1500,
                    background: '#f0f9ff',
                    color: '#0369a1'
                });
            }
        } catch (error) {
            console.log('Error updating task:', error);
            Swal.fire({
                icon: 'error',
                title: 'Error!',
                text: 'Failed to update task. Please try again.',
                confirmButtonColor: '#dc2626'
            });
        }
    };

    const startEditing = (task) => {
        setEditingTask(task.id);
        setEditValue(task.title);
    };

    const cancelEditing = () => {
        setEditingTask(null);
        setEditValue('');
    };

    const saveEdit = async (taskId) => {
        try {
            if (editValue.trim() !== '') {
                const task = tasks.find(t => t.id === taskId);
                const response = await axios.put(`http://127.0.0.1:8000/update/${taskId}/`, {
                    ...task,
                    title: editValue.trim()
                });
                setTasks(tasks.map(t => t.id === taskId ? response.data : t));
                setEditingTask(null);
                setEditValue('');
                
                // Success alert
                Swal.fire({
                    icon: 'success',
                    title: 'Task Updated!',
                    text: `Task updated to "${response.data.title}"`,
                    toast: true,
                    position: 'top-end',
                    showConfirmButton: false,
                    timer: 2000,
                    timerProgressBar: true,
                    background: '#f0f9ff',
                    color: '#0369a1'
                });
            } else {
                // Warning for empty input
                Swal.fire({
                    icon: 'warning',
                    title: 'Empty Task',
                    text: 'Task title cannot be empty',
                    toast: true,
                    position: 'top-end',
                    showConfirmButton: false,
                    timer: 2000,
                    background: '#fef3cd',
                    color: '#856404'
                });
            }
        } catch (error) {
            console.log('Error updating task:', error);
            Swal.fire({
                icon: 'error',
                title: 'Error!',
                text: 'Failed to update task. Please try again.',
                confirmButtonColor: '#dc2626'
            });
        }
    };

    const clearCompleted = async () => {
        const completedTasks = tasks.filter(t => t.completed);
        
        if (completedTasks.length === 0) {
            Swal.fire({
                icon: 'info',
                title: 'No Completed Tasks',
                text: 'There are no completed tasks to clear',
                toast: true,
                position: 'top-end',
                showConfirmButton: false,
                timer: 2000
            });
            return;
        }

        const result = await Swal.fire({
            title: 'Clear All Completed Tasks?',
            text: `This will delete ${completedTasks.length} completed task${completedTasks.length !== 1 ? 's' : ''}`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#dc2626',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Yes, clear them!',
            cancelButtonText: 'Cancel'
        });

        if (result.isConfirmed) {
            try {
                // Delete all completed tasks
                const deletePromises = completedTasks.map(task => 
                    axios.delete(`http://127.0.0.1:8000/delete/${task.id}/`)
                );
                
                await Promise.all(deletePromises);
                setTasks(tasks.filter(t => !t.completed));
                
                Swal.fire({
                    icon: 'success',
                    title: 'Cleared!',
                    text: `${completedTasks.length} completed task${completedTasks.length !== 1 ? 's have' : ' has'} been deleted`,
                    confirmButtonColor: '#059669'
                });
            } catch (error) {
                console.log('Error clearing completed tasks:', error);
                Swal.fire({
                    icon: 'error',
                    title: 'Error!',
                    text: 'Failed to clear completed tasks',
                    confirmButtonColor: '#dc2626'
                });
            }
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">✨ Todo App</h1>
                    <p className="text-gray-600">Stay organized and get things done!</p>
                </div>

                {/* Add Task Card */}
                <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-100">
                    <div className="flex gap-3">
                        <div className="relative flex-1">
                            <input
                                type="text"
                                placeholder="What needs to be done today?"
                                value={inputValue}
                                onChange={e => setInputvalue(e.target.value)}
                                onKeyPress={e => e.key === 'Enter' && addTask()}
                                className="w-full p-4 pr-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 text-gray-700 placeholder-gray-400"
                            />
                            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                            </div>
                        </div>
                        <button 
                            onClick={addTask}
                            disabled={!inputValue.trim()}
                            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                        >
                            Add Task
                        </button>
                    </div>
                </div>

                {/* Tasks List */}
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
                    {/* Tasks Header */}
                    <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-gray-800">
                                Your Tasks ({tasks.length})
                            </h2>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <span className="flex items-center gap-1">
                                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                    {tasks.filter(t => t.completed).length} completed
                                </span>
                                <span className="flex items-center gap-1">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    {tasks.filter(t => !t.completed).length} pending
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Tasks List */}
                    <div className="max-h-96 overflow-y-auto">
                        {tasks.length === 0 ? (
                            <div className="text-center py-12">
                                <div className="text-6xl mb-4">📝</div>
                                <p className="text-gray-500 text-lg mb-2">No tasks yet!</p>
                                <p className="text-gray-400">Add your first task above to get started.</p>
                            </div>
                        ) : (
                        tasks.map((task) => (
                            <div 
                                key={task.id} 
                                className={`group border-b border-gray-100 last:border-b-0 transition-all duration-200 hover:bg-gray-50 ${
                                    task.completed ? 'bg-green-50' : ''
                                }`}
                            >
                                {editingTask === task.id ? (
                                    // Edit mode
                                    <div className="p-6 flex items-center gap-3">
                                        <div className="w-6 h-6 flex-shrink-0"></div>
                                        <input
                                            type="text"
                                            value={editValue}
                                            onChange={e => setEditValue(e.target.value)}
                                            onKeyPress={e => {
                                                if (e.key === 'Enter') saveEdit(task.id);
                                                if (e.key === 'Escape') cancelEditing();
                                            }}
                                            className="flex-1 p-3 border-2 border-blue-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 bg-blue-50"
                                            autoFocus
                                        />
                                        <div className="flex gap-2">
                                            <button 
                                                onClick={() => saveEdit(task.id)}
                                                className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm hover:bg-green-600 transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                                            >
                                                ✓ Save
                                            </button>
                                            <button 
                                                onClick={cancelEditing}
                                                className="px-4 py-2 bg-gray-500 text-white rounded-lg text-sm hover:bg-gray-600 transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                                            >
                                                ✕ Cancel
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    // View mode
                                    <div className="p-6 flex items-center gap-4">
                                        {/* Completion checkbox */}
                                        <button 
                                            onClick={() => toggleComplete(task.id)}
                                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                                                task.completed 
                                                    ? 'bg-green-500 border-green-500 text-white' 
                                                    : 'border-gray-300 hover:border-blue-500 bg-white'
                                            }`}
                                        >
                                            {task.completed && (
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                </svg>
                                            )}
                                        </button>

                                        {/* Task content */}
                                        <div 
                                            className="flex-1 cursor-pointer"
                                            onDoubleClick={() => !task.completed && startEditing(task)}
                                        >
                                            <span className={`text-lg transition-all duration-200 ${
                                                task.completed 
                                                    ? 'line-through text-gray-500' 
                                                    : 'text-gray-800 group-hover:text-blue-600'
                                            }`}>
                                                {task.title}
                                            </span>
                                            <div className="text-xs text-gray-400 mt-1">
                                                {task.completed ? '✅ Completed' : '⏳ Pending'} • 
                                                {task.completed ? ' Double-click to edit' : ' Double-click to edit'}
                                            </div>
                                        </div>

                                        {/* Action buttons */}
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                            {!task.completed && (
                                                <button 
                                                    onClick={() => startEditing(task)}
                                                    className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all duration-200"
                                                    title="Edit task"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                    </svg>
                                                </button>
                                            )}
                                            
                                            <button 
                                                onClick={() => deleteTask(task.id)}
                                                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200"
                                                title="Delete task"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))
                        )}
                    </div>
                </div>

                {/* Footer */}
                {tasks.length > 0 && (
                    <div className="mt-6 p-4 bg-white rounded-2xl shadow-lg border border-gray-100">
                        <div className="flex items-center justify-between text-sm text-gray-600">
                            <span>
                                💪 You've completed {tasks.filter(t => t.completed).length} out of {tasks.length} tasks!
                            </span>
                            <div className="flex items-center gap-3">
                                {tasks.filter(t => t.completed).length > 0 && (
                                    <button
                                        onClick={clearCompleted}
                                        className="px-3 py-1 text-xs bg-red-100 text-red-600 rounded-md hover:bg-red-200 transition-colors"
                                    >
                                        Clear Completed
                                    </button>
                                )}
                                {tasks.filter(t => t.completed).length === tasks.length && tasks.length > 0 && (
                                    <span className="text-green-600 font-semibold animate-pulse">
                                        🎉 All done! Great job!
                                    </span>
                                )}
                            </div>
                        </div>
                        
                        {/* Progress bar */}
                        <div className="mt-3 bg-gray-200 rounded-full h-2 overflow-hidden">
                            <div 
                                className="h-full bg-gradient-to-r from-green-400 to-green-500 transition-all duration-500 ease-out"
                                style={{
                                    width: `${tasks.length > 0 ? (tasks.filter(t => t.completed).length / tasks.length) * 100 : 0}%`
                                }}
                            ></div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
