class PomodoroTimer {
    constructor() {
        this.currentMode = 'work';
        // Wait for settingsManager to be initialized, then get duration
        this.timeLeft = 25 * 60; // Default fallback
        this.isRunning = false;
        this.interval = null;
        this.pomodoroCount = this.loadPomodoroCount();
        // Initialize with correct duration from settings
        if (typeof settingsManager !== 'undefined') {
            this.timeLeft = this.getDuration();
        }
        this.updateDisplay();
        this.updatePomodoroCount();
        // Update progress ring circumference
        this.updateProgressRingCircumference();
    }

    loadPomodoroCount() {
        const today = new Date().toDateString();
        const saved = localStorage.getItem('pomodoroCount');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                if (data.date === today) {
                    return data.count || 0;
                }
            } catch (error) {
                console.error('Error parsing pomodoro count:', error);
                localStorage.removeItem('pomodoroCount');
            }
        }
        return 0;
    }

    savePomodoroCount() {
        const today = new Date().toDateString();
        localStorage.setItem('pomodoroCount', JSON.stringify({
            date: today,
            count: this.pomodoroCount
        }));
    }

    setMode(mode) {
        this.currentMode = mode;
        // Get new duration based on current mode and task state
        const newDuration = this.getDuration();
        this.pause();
        this.timeLeft = newDuration;
        this.updateDisplay();
        this.updateProgress();
        this.updateProgressRingCircumference();
        
        // Reset button states when changing mode
        const startBtn = document.getElementById('startBtn');
        const pauseBtn = document.getElementById('pauseBtn');
        if (startBtn && pauseBtn) {
            startBtn.style.display = 'inline-block';
            pauseBtn.style.display = 'none';
        }
    }

    getDuration() {
        // In task mode, use fixed times: 25 min work, 5 min short break, 30 min long break
        if (typeof taskManager !== 'undefined' && taskManager.currentTaskId) {
            switch (this.currentMode) {
                case 'work':
                    return 25 * 60; // Fixed 25 minutes
                case 'shortBreak':
                    return 5 * 60; // Fixed 5 minutes
                case 'longBreak':
                    return 30 * 60; // Fixed 30 minutes
                default:
                    return 25 * 60;
            }
        }
        
        // In normal timer mode, use settings
        switch (this.currentMode) {
            case 'work':
                return settingsManager.getSetting('workDuration') * 60;
            case 'shortBreak':
                return settingsManager.getSetting('shortBreakDuration') * 60;
            case 'longBreak':
                return settingsManager.getSetting('longBreakDuration') * 60;
            default:
                return 25 * 60;
        }
    }

    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.interval = setInterval(() => {
                this.tick();
            }, 1000);
        }
    }

    pause() {
        this.isRunning = false;
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
    }

    reset() {
        this.pause();
        this.timeLeft = this.getDuration();
        this.updateDisplay();
        this.updateProgress();
        // Update progress ring circumference in case of responsive changes
        this.updateProgressRingCircumference();
    }

    tick() {
        if (this.timeLeft > 0) {
            this.timeLeft--;
            this.updateDisplay();
            this.updateProgress();
        } else {
            this.complete();
        }
    }

    complete() {
        this.pause();
        this.playSound();
        
        // Add completion animation
        this.showCompletionAnimation();
        
        if (this.currentMode === 'work') {
            this.pomodoroCount++;
            this.updatePomodoroCount();
            this.savePomodoroCount();
            
            // Update task manager if in task mode
            let needsLongBreak = false;
            if (typeof taskManager !== 'undefined' && taskManager.currentTaskId) {
                needsLongBreak = taskManager.completePomodoro(taskManager.currentTaskId);
            }
            
            // Auto switch to break after work
            setTimeout(() => {
                // Check if we need long break (after 4 pomodoros in session)
                const breakMode = needsLongBreak ? 'longBreak' : 'shortBreak';
                this.setMode(breakMode);
                
                // Update UI to show break mode is active
                document.querySelectorAll('.mode-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                const breakBtn = document.querySelector(`[data-mode="${breakMode}"]`);
                if (breakBtn) {
                    breakBtn.classList.add('active');
                }
                
                // Don't reset here - reset happens in completeCycle after long break
                
                // Auto start break timer if in task mode
                if (typeof taskManager !== 'undefined' && taskManager.currentTaskId) {
                    setTimeout(() => {
                        const startBtn = document.getElementById('startBtn');
                        if (startBtn && startBtn.style.display !== 'none') {
                            startBtn.click();
                        }
                    }, 100);
                }
            }, 3000); // Increased delay to show animation
        } else if (this.currentMode === 'shortBreak') {
            // After short break, continue to next work session
            setTimeout(() => {
                this.setMode('work');
                
                // Update UI to show work mode is active
                document.querySelectorAll('.mode-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                const workBtn = document.querySelector('[data-mode="work"]');
                if (workBtn) {
                    workBtn.classList.add('active');
                }
                
                // Auto start if in task mode
                if (typeof taskManager !== 'undefined' && taskManager.currentTaskId) {
                    setTimeout(() => {
                        const startBtn = document.getElementById('startBtn');
                        if (startBtn && startBtn.style.display !== 'none') {
                            startBtn.click();
                        }
                    }, 100);
                }
            }, 3000);
        } else if (this.currentMode === 'longBreak') {
            // After long break completes, we've finished one full cycle (4 work + 4 short break + 1 long break)
            let shouldStop = false;
            if (typeof taskManager !== 'undefined' && taskManager.currentTaskId) {
                // Check if task is completed after this cycle
                shouldStop = taskManager.completeCycle(taskManager.currentTaskId);
            }
            
            // If task is completed, stop. Otherwise continue to next cycle (start with work)
            if (!shouldStop) {
                // Continue to next cycle - start with work session
                setTimeout(() => {
                    this.setMode('work');
                    
                    // Update UI to show work mode is active
                    document.querySelectorAll('.mode-btn').forEach(btn => {
                        btn.classList.remove('active');
                    });
                    const workBtn = document.querySelector('[data-mode="work"]');
                    if (workBtn) {
                        workBtn.classList.add('active');
                    }
                    
                    // Auto start if in task mode
                    if (typeof taskManager !== 'undefined' && taskManager.currentTaskId) {
                        setTimeout(() => {
                            const startBtn = document.getElementById('startBtn');
                            if (startBtn && startBtn.style.display !== 'none') {
                                startBtn.click();
                            }
                        }, 100);
                    }
                }, 3000);
            } else {
                // Task completed, show completion message and stop
                setTimeout(() => {
                    this.pause();
                    // Reset button states
                    const startBtn = document.getElementById('startBtn');
                    const pauseBtn = document.getElementById('pauseBtn');
                    if (startBtn && pauseBtn) {
                        startBtn.style.display = 'inline-block';
                        pauseBtn.style.display = 'none';
                    }
                    
                    if (typeof taskManager !== 'undefined') {
                        taskManager.currentTaskId = null;
                        // Show notification
                        if (typeof showNotification === 'function') {
                            showNotification('Task completed! Great work! 🎉');
                        }
                    }
                }, 3000);
            }
        }
    }

    showCompletionAnimation() {
        const timerCircle = document.querySelector('.timer-circle');
        const timerText = document.querySelector('.timer-text');
        const progressCircle = document.querySelector('.progress-ring-circle');
        
        if (timerCircle && timerText && progressCircle) {
            // Add completion class for animation
            timerCircle.classList.add('timer-complete');
            timerText.classList.add('timer-text-complete');
            progressCircle.classList.add('progress-complete');
            
            // Show completion message
            this.showCompletionMessage();
            
            // Remove animation classes after animation completes
            setTimeout(() => {
                timerCircle.classList.remove('timer-complete');
                timerText.classList.remove('timer-text-complete');
                progressCircle.classList.remove('progress-complete');
            }, 2500);
        }
    }

    showCompletionMessage() {
        const message = this.currentMode === 'work' 
            ? 'Work session completed! Time for a break!' 
            : 'Break time is over! Ready to work?';
        
        const icon = this.currentMode === 'work' ? '🎉' : '⏰';
        
        // Remove any existing notification first
        const existingNotification = document.querySelector('.completion-notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create completion notification
        const notification = document.createElement('div');
        notification.className = 'completion-notification';
        notification.innerHTML = `
            <div class="completion-content">
                <div class="completion-icon">${icon}</div>
                <div class="completion-text">${message}</div>
            </div>
        `;
        document.body.appendChild(notification);
        
        // Force reflow to ensure element is rendered
        notification.offsetHeight;
        
        // Trigger animation - use requestAnimationFrame for better timing
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                notification.classList.add('show');
            });
        });
        
        // Remove after animation
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 500);
        }, 3000);
    }

    updateDisplay() {
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        
        document.getElementById('minutes').textContent = 
            minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = 
            seconds.toString().padStart(2, '0');
    }

    updateProgressRingCircumference() {
        // Calculate and set stroke-dasharray based on current circle radius
        const circle = document.querySelector('.progress-ring-circle');
        if (circle) {
            const radius = parseFloat(circle.getAttribute('r')) || 140;
            const circumference = 2 * Math.PI * radius;
            circle.style.strokeDasharray = circumference;
            // Store circumference for later use
            circle.dataset.circumference = circumference;
            // Ensure circle is visible
            circle.style.display = 'block';
            circle.style.visibility = 'visible';
        }
    }

    updateProgress() {
        const total = this.getDuration();
        const remaining = this.timeLeft;
        const percentage = (total - remaining) / total;
        
        const circle = document.querySelector('.progress-ring-circle');
        if (circle) {
            // Use stored circumference or calculate it
            let circumference = parseFloat(circle.dataset.circumference);
            if (!circumference) {
                const radius = parseFloat(circle.getAttribute('r')) || 140;
                circumference = 2 * Math.PI * radius;
                circle.style.strokeDasharray = circumference;
                circle.dataset.circumference = circumference;
            }
            const offset = circumference - (percentage * circumference);
            circle.style.strokeDashoffset = offset;
        }
    }

    updatePomodoroCount() {
        const countElement = document.getElementById('pomodoroCount');
        if (countElement) {
            countElement.textContent = this.pomodoroCount;
        }
    }

    playSound() {
        if (settingsManager.getSetting('soundEnabled')) {
            // Simple beep sound using Web Audio API
            try {
                // Try to resume audio context if suspended (required by some browsers)
                let audioContext = this.audioContext;
                if (!audioContext) {
                    audioContext = new (window.AudioContext || window.webkitAudioContext)();
                    this.audioContext = audioContext;
                }
                
                if (audioContext.state === 'suspended') {
                    audioContext.resume().then(() => {
                        this.playSoundInternal(audioContext);
                    }).catch(error => {
                        console.log('Audio resume failed:', error);
                    });
                } else {
                    this.playSoundInternal(audioContext);
                }
            } catch (error) {
                console.log('Audio not available:', error);
            }
        }
    }

    playSoundInternal(audioContext) {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    }
}

// Initialize timer after DOM and settings are ready
let pomodoroTimer;
function initializeTimer() {
    if (typeof settingsManager === 'undefined') {
        // Wait for settingsManager
        setTimeout(initializeTimer, 10);
        return;
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            pomodoroTimer = new PomodoroTimer();
        });
    } else {
        pomodoroTimer = new PomodoroTimer();
    }
}
initializeTimer();

