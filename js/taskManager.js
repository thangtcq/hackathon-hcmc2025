class TaskManager {
    constructor() {
        this.tasks = this.loadTasks();
        this.currentTaskId = null;
        this.pomodoroCount = 0;
        this.sessionCount = 0; // Count pomodoros in current cycle (resets after long break)
        this.cycleWorkCount = 0; // Count work sessions in current cycle (1 cycle = 4 work + 4 short break + 1 long break)
        this.renderTasks();
        this.updateStats();
    }

    loadTasks() {
        const saved = localStorage.getItem('pomodoroTasks');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (error) {
                console.error('Error loading tasks:', error);
                return [];
            }
        }
        return [];
    }

    saveTasks() {
        localStorage.setItem('pomodoroTasks', JSON.stringify(this.tasks));
    }

    addTask(name, estimatedPomodoros = null) {
        // If estimatedPomodoros is null, empty string, or invalid, set to null (unlimited)
        let estimated = null;
        if (estimatedPomodoros !== null && estimatedPomodoros !== '') {
            const parsed = typeof estimatedPomodoros === 'string' 
                ? parseInt(estimatedPomodoros.trim()) 
                : parseInt(estimatedPomodoros);
            if (!isNaN(parsed) && parsed > 0) {
                estimated = parsed;
            }
        }
        
        const task = {
            id: Date.now(),
            name: name.trim(),
            estimatedPomodoros: estimated, // null = unlimited, number = số chu trình (1 chu trình = 1 work + 1 break)
            completedCycles: 0, // Đếm số chu trình đã hoàn thành (1 chu trình = work + break)
            isCompleted: false,
            createdAt: new Date().toISOString()
        };
        this.tasks.push(task);
        this.saveTasks();
        this.renderTasks();
        return task;
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        if (this.currentTaskId === id) {
            this.currentTaskId = null;
        }
        this.saveTasks();
        this.renderTasks();
    }

    completePomodoro(taskId) {
        // This is called when work session completes
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            this.pomodoroCount++;
            this.sessionCount++;
            this.cycleWorkCount++; // Increment work count in current cycle
            
            this.saveTasks();
            this.renderTasks();
            this.updateStats();
            
            // Check if we need long break (after 4 work sessions in current cycle)
            return this.cycleWorkCount >= 4;
        }
        return false;
    }

    completeCycle(taskId) {
        // This is called when long break completes (1 cycle = 4 work + 4 short break + 1 long break)
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.completedCycles++;
            
            // Reset cycle counters for next cycle
            this.cycleWorkCount = 0;
            this.sessionCount = 0;
            
            // Check if task is completed (only if has estimated cycles)
            if (task.estimatedPomodoros !== null && task.completedCycles >= task.estimatedPomodoros) {
                task.isCompleted = true;
                // Stop the task - clear currentTaskId
                this.currentTaskId = null;
                this.saveTasks();
                this.renderTasks();
                this.updateStats();
                return true; // Task completed, should stop
            }
            
            this.saveTasks();
            this.renderTasks();
            this.updateStats();
        }
        return false; // Continue to next cycle
    }

    resetTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.completedCycles = 0;
            task.isCompleted = false;
            this.saveTasks();
            this.renderTasks();
        }
    }

    resetSession() {
        // This is called after long break to reset for next cycle
        this.sessionCount = 0;
        this.cycleWorkCount = 0;
        this.updateStats();
    }

    renderTasks() {
        const taskList = document.getElementById('taskList');
        if (!taskList) return;

        if (this.tasks.length === 0) {
            taskList.innerHTML = `
                <div class="empty-state">
                    <p>No tasks yet. Click "Add Task" to get started!</p>
                </div>
            `;
            return;
        }

        taskList.innerHTML = this.tasks.map(task => {
            const isUnlimited = task.estimatedPomodoros === null;
            // Handle old tasks that might have completedPomodoros instead of completedCycles
            const completedCycles = task.completedCycles !== undefined ? task.completedCycles : (task.completedPomodoros || 0);
            const progressText = isUnlimited 
                ? `${completedCycles} cycles (∞ unlimited)`
                : `${completedCycles}/${task.estimatedPomodoros} cycles`;
            const progressWidth = isUnlimited ? 0 : (completedCycles / task.estimatedPomodoros) * 100;
            
            return `
            <div class="task-item ${task.isCompleted ? 'completed' : ''} ${this.currentTaskId === task.id ? 'active' : ''} ${isUnlimited ? 'unlimited' : ''}">
                <div class="task-info">
                    <div class="task-name">${this.escapeHtml(task.name)}</div>
                    <div class="task-progress">
                        <span class="progress-text">${progressText}</span>
                        ${!isUnlimited ? `
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${progressWidth}%"></div>
                        </div>
                        ` : ''}
                    </div>
                </div>
                <div class="task-actions">
                    ${!task.isCompleted ? `
                        <button class="task-btn start-btn" data-task-id="${task.id}" title="Start working on this task">
                            ▶
                        </button>
                    ` : ''}
                    <button class="task-btn reset-btn" data-task-id="${task.id}" title="Reset progress">
                        ↻
                    </button>
                    <button class="task-btn delete-btn" data-task-id="${task.id}" title="Delete task">
                        ×
                    </button>
                </div>
            </div>
            `;
        }).join('');

        // Add event listeners
        taskList.querySelectorAll('.start-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const taskId = parseInt(e.target.closest('.start-btn').dataset.taskId);
                this.startTask(taskId);
            });
        });

        taskList.querySelectorAll('.reset-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const taskId = parseInt(e.target.closest('.reset-btn').dataset.taskId);
                this.resetTask(taskId);
            });
        });

        taskList.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const taskId = parseInt(e.target.closest('.delete-btn').dataset.taskId);
                if (confirm('Are you sure you want to delete this task?')) {
                    this.deleteTask(taskId);
                }
            });
        });
    }

    startTask(taskId) {
        // Set currentTaskId FIRST before any timer operations
        this.currentTaskId = taskId;
        this.renderTasks();
        
        // Switch to Timer tab
        const timerTab = document.querySelector('[data-tab="timer"]');
        if (timerTab) {
            timerTab.click();
        }
        
        // Wait a bit for tab switch, then reset timer with task mode duration
        setTimeout(() => {
            const workBtn = document.querySelector('[data-mode="work"]');
            if (workBtn && pomodoroTimer) {
                // Ensure currentTaskId is set (double check)
                this.currentTaskId = taskId;
                
                // Force reset timer with task mode duration
                pomodoroTimer.setMode('work');
                
                // Update UI to show work mode is active
                document.querySelectorAll('.mode-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                workBtn.classList.add('active');
                
                // Force update display to show correct time
                pomodoroTimer.updateDisplay();
                pomodoroTimer.updateProgress();
                
                // Auto start timer if not running
                setTimeout(() => {
                    const startBtn = document.getElementById('startBtn');
                    if (startBtn && startBtn.style.display !== 'none') {
                        startBtn.click();
                    }
                }, 50);
            }
        }, 50);
    }

    updateStats() {
        const taskPomodoroCount = document.getElementById('taskPomodoroCount');
        const currentSessionCount = document.getElementById('currentSessionCount');
        
        if (taskPomodoroCount) {
            taskPomodoroCount.textContent = this.pomodoroCount;
        }
        
        if (currentSessionCount) {
            currentSessionCount.textContent = `${this.sessionCount}/4`;
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    getCurrentTask() {
        return this.tasks.find(t => t.id === this.currentTaskId);
    }
}

// Initialize task manager
const taskManager = new TaskManager();

