const API_URL = 'http://localhost:3000/api';
let tasks = [];
let editingTaskId = null;

// DOM elements
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const themeToggle = document.getElementById('themeToggle');
const editModal = new bootstrap.Modal(document.getElementById('editModal'));
const editTaskInput = document.getElementById('editTaskInput');

// Event listeners
taskForm.addEventListener('submit', addTask);

// Load theme and tasks when page loads
window.addEventListener('load', () => {
    loadTheme();
    loadTasks();
});

// Theme functionality
function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// Load tasks from backend
async function loadTasks() {
    try {
        const response = await fetch(`${API_URL}/tasks`);
        tasks = await response.json();
        renderTasks();
    } catch (error) {
        console.error('Error loading tasks:', error);
        showError('Failed to load tasks. Please check if the server is running.');
    }
}

// Add new task
async function addTask(e) {
    e.preventDefault();
    const text = taskInput.value.trim();
    
    if (text) {
        try {
            const response = await fetch(`${API_URL}/tasks`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text })
            });
            
            if (response.ok) {
                const newTask = await response.json();
                tasks.push(newTask);
                taskInput.value = '';
                renderTasks();
                showSuccess('Task added successfully!');
            } else {
                throw new Error('Failed to add task');
            }
        } catch (error) {
            console.error('Error adding task:', error);
            showError('Failed to add task. Please try again.');
        }
    }
}

// Toggle task completion
async function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        try {
            const response = await fetch(`${API_URL}/tasks/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ completed: !task.completed })
            });
            
            if (response.ok) {
                const updatedTask = await response.json();
                task.completed = updatedTask.completed;
                renderTasks();
            } else {
                throw new Error('Failed to update task');
            }
        } catch (error) {
            console.error('Error updating task:', error);
            showError('Failed to update task. Please try again.');
        }
    }
}

// Edit task functions
function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        editingTaskId = id;
        editTaskInput.value = task.text;
        editModal.show();
    }
}

async function saveEdit() {
    if (editingTaskId && editTaskInput.value.trim()) {
        try {
            const response = await fetch(`${API_URL}/tasks/${editingTaskId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: editTaskInput.value.trim() })
            });
            
            if (response.ok) {
                const updatedTask = await response.json();
                const task = tasks.find(t => t.id === editingTaskId);
                if (task) {
                    task.text = updatedTask.text;
                    renderTasks();
                    editModal.hide();
                    showSuccess('Task updated successfully!');
                }
            } else {
                throw new Error('Failed to update task');
            }
        } catch (error) {
            console.error('Error updating task:', error);
            showError('Failed to update task. Please try again.');
        }
    }
}

// Delete task
async function deleteTask(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        try {
            const response = await fetch(`${API_URL}/tasks/${id}`, { 
                method: 'DELETE' 
            });
            
            if (response.ok) {
                tasks = tasks.filter(t => t.id !== id);
                renderTasks();
                showSuccess('Task deleted successfully!');
            } else {
                throw new Error('Failed to delete task');
            }
        } catch (error) {
            console.error('Error deleting task:', error);
            showError('Failed to delete task. Please try again.');
        }
    }
}

// Render tasks to DOM
function renderTasks() {
    taskList.innerHTML = '';
    
    if (tasks.length === 0) {
        taskList.innerHTML = `
            <div class="text-center py-4" style="color: var(--completed-color);">
                <i class="fas fa-clipboard-list fa-3x mb-3"></i>
                <p>No tasks yet. Add your first task above!</p>
            </div>
        `;
        return;
    }
    
    tasks.forEach(task => {
        const taskDiv = document.createElement('div');
        taskDiv.className = `task-item ${task.completed ? 'completed' : ''}`;
        
        taskDiv.innerHTML = `
            <div class="task-content" onclick="toggleTask(${task.id})">
                <div class="task-checkbox ${task.completed ? 'completed' : ''}">
                    ${task.completed ? '<i class="fas fa-check"></i>' : ''}
                </div>
                <span class="task-text ${task.completed ? 'completed' : ''}">${task.text}</span>
            </div>
            <div class="task-actions">
                <button class="action-btn edit-btn" onclick="editTask(${task.id})" title="Edit task">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn delete-btn" onclick="deleteTask(${task.id})" title="Delete task">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        
        taskList.appendChild(taskDiv);
    });
}

// Notification functions
function showSuccess(message) {
    showNotification(message, 'success');
}

function showError(message) {
    showNotification(message, 'error');
}

function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type === 'success' ? 'success' : 'danger'} position-fixed`;
    notification.style.cssText = `
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        animation: slideIn 0.3s ease;
    `;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        ${message}
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);