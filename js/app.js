// Wait for DOM to be ready
function initializeApp() {
    // Wait for pomodoroTimer to be initialized
    if (typeof pomodoroTimer === 'undefined') {
        setTimeout(initializeApp, 10);
        return;
    }
    // DOM Elements
    const settingsBtn = document.getElementById('settingsBtn');
    const settingsModal = document.getElementById('settingsModal');
    const closeSettings = document.getElementById('closeSettings');
    const saveSettings = document.getElementById('saveSettings');
    const resetSettings = document.getElementById('resetSettings');
    const startBtn = document.getElementById('startBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const resetBtn = document.getElementById('resetBtn');
    const modeButtons = document.querySelectorAll('.mode-btn');

    if (!settingsBtn || !settingsModal || !startBtn || !pauseBtn || !resetBtn) {
        console.error('Required DOM elements not found');
        return;
    }

    // Settings Modal
    settingsBtn.addEventListener('click', () => {
        // Refresh settings form with current values before opening
        settingsManager.updateSettingsForm();
        settingsModal.classList.add('active');
    });

    if (closeSettings) {
        closeSettings.addEventListener('click', () => {
            settingsModal.classList.remove('active');
        });
    }

    settingsModal.addEventListener('click', (e) => {
        if (e.target === settingsModal) {
            settingsModal.classList.remove('active');
        }
    });

    // Close modal with ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && settingsModal.classList.contains('active')) {
            settingsModal.classList.remove('active');
        }
    });

    // Save Settings
    if (saveSettings) {
        saveSettings.addEventListener('click', () => {
            // Validate and parse inputs
            const workDuration = validateNumberInput(document.getElementById('workDuration'), 1, 60, 25);
            const shortBreakDuration = validateNumberInput(document.getElementById('shortBreakDuration'), 1, 30, 5);
            const longBreakDuration = validateNumberInput(document.getElementById('longBreakDuration'), 1, 60, 15);
            const theme = document.getElementById('themeSelect').value;
            const fontSize = document.getElementById('fontSizeSelect').value;
            const soundEnabled = document.getElementById('soundEnabled').checked;
            const soundType = document.getElementById('soundSelect').value;
            
            // Batch update all settings at once
            settingsManager.updateSettings({
                workDuration: workDuration,
                shortBreakDuration: shortBreakDuration,
                longBreakDuration: longBreakDuration,
                theme: theme,
                fontSize: fontSize,
                soundEnabled: soundEnabled,
                soundType: soundType
            });
            
            // Update timer if mode changed
            if (pomodoroTimer) {
                pomodoroTimer.reset();
            }
            
            settingsModal.classList.remove('active');
            
            // Show notification
            showNotification('Settings saved successfully!');
        });
    }

    // Reset Settings
    if (resetSettings) {
        resetSettings.addEventListener('click', () => {
            if (confirm('Are you sure you want to reset all settings to default?')) {
                settingsManager.resetSettings();
                pomodoroTimer.reset();
                showNotification('Settings reset to default!');
            }
        });
    }

    // Tab Selection
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Update tab buttons
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update tab contents
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === `${targetTab}Tab`) {
                    content.classList.add('active');
                }
            });
        });
    });

    // Mode Selection
    modeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            modeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const mode = btn.getAttribute('data-mode');
            pomodoroTimer.setMode(mode);
        });
    });

    // Task Management
    const addTaskBtn = document.getElementById('addTaskBtn');
    const addTaskModal = document.getElementById('addTaskModal');
    const closeTaskModal = document.getElementById('closeTaskModal');
    const saveTaskBtn = document.getElementById('saveTaskBtn');
    const cancelTaskBtn = document.getElementById('cancelTaskBtn');
    const taskNameInput = document.getElementById('taskNameInput');
    const taskPomodorosInput = document.getElementById('taskPomodorosInput');

    if (addTaskBtn && addTaskModal) {
        addTaskBtn.addEventListener('click', () => {
            taskNameInput.value = '';
            taskPomodorosInput.value = ''; // Default to unlimited
            addTaskModal.classList.add('active');
        });
    }

    if (closeTaskModal) {
        closeTaskModal.addEventListener('click', () => {
            addTaskModal.classList.remove('active');
        });
    }

    if (cancelTaskBtn) {
        cancelTaskBtn.addEventListener('click', () => {
            addTaskModal.classList.remove('active');
        });
    }

    if (addTaskModal) {
        addTaskModal.addEventListener('click', (e) => {
            if (e.target === addTaskModal) {
                addTaskModal.classList.remove('active');
            }
        });
    }

    // Handle input change for estimated pomodoros - allow going back to unlimited
    if (taskPomodorosInput) {
        taskPomodorosInput.addEventListener('input', (e) => {
            const value = e.target.value;
            // If value is less than 1, set to empty (unlimited)
            if (value !== '' && (parseInt(value) < 1 || isNaN(parseInt(value)))) {
                e.target.value = '';
            }
        });

        taskPomodorosInput.addEventListener('change', (e) => {
            const value = e.target.value;
            // On blur/change, if value is less than 1, set to empty (unlimited)
            if (value !== '' && (parseInt(value) < 1 || isNaN(parseInt(value)))) {
                e.target.value = '';
            }
        });

        // Handle when user clicks the decrease button (spinner)
        taskPomodorosInput.addEventListener('keydown', (e) => {
            // Allow arrow down to decrease
            if (e.key === 'ArrowDown') {
                const currentValue = parseInt(e.target.value) || 0;
                if (currentValue <= 1) {
                    e.preventDefault();
                    e.target.value = '';
                }
            }
        });
    }

    if (saveTaskBtn) {
        saveTaskBtn.addEventListener('click', () => {
            const taskName = taskNameInput.value.trim();
            const pomodoros = taskPomodorosInput.value.trim(); // Empty string = unlimited
            
            if (taskName) {
                if (typeof taskManager !== 'undefined') {
                    // Pass null if empty, otherwise pass the value
                    const estimatedPomodoros = pomodoros === '' ? null : pomodoros;
                    taskManager.addTask(taskName, estimatedPomodoros);
                    addTaskModal.classList.remove('active');
                    const message = pomodoros === '' 
                        ? 'Task added! (Unlimited pomodoros)' 
                        : `Task added! (${pomodoros} pomodoro${parseInt(pomodoros) > 1 ? 's' : ''})`;
                    showNotification(message);
                }
            } else {
                alert('Please enter a task name');
            }
        });
    }

    // Close task modal with ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && addTaskModal && addTaskModal.classList.contains('active')) {
            addTaskModal.classList.remove('active');
        }
    });

    // Timer Controls
    startBtn.addEventListener('click', () => {
        pomodoroTimer.start();
        startBtn.style.display = 'none';
        pauseBtn.style.display = 'inline-block';
    });

    pauseBtn.addEventListener('click', () => {
        pomodoroTimer.pause();
        startBtn.style.display = 'inline-block';
        pauseBtn.style.display = 'none';
    });

    resetBtn.addEventListener('click', () => {
        pomodoroTimer.reset();
        startBtn.style.display = 'inline-block';
        pauseBtn.style.display = 'none';
    });

    // Initialize progress ring on load and window resize
    window.addEventListener('resize', () => {
        if (pomodoroTimer) {
            pomodoroTimer.updateProgressRingCircumference();
            pomodoroTimer.updateProgress();
        }
    });
}

// Start initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

// Helper function to validate number inputs
function validateNumberInput(inputElement, min, max, defaultValue) {
    if (!inputElement) return defaultValue;
    const value = parseInt(inputElement.value);
    if (isNaN(value) || value < min || value > max) {
        inputElement.value = defaultValue;
        return defaultValue;
    }
    return value;
}

// Notification function
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        left: 20px;
        max-width: 400px;
        margin: 0 auto;
        background: var(--primary-color);
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 2000;
        animation: slideIn 0.3s ease;
        word-wrap: break-word;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add animation styles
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

