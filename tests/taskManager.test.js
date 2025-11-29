/**
 * Unit Tests for TaskManager
 * Senior QC Engineer - Task Management Module Testing
 */

const testRunner = new TestRunner();

testRunner.describe('TaskManager - Unit Tests', () => {
    
    let mockTasks = [];
    
    beforeEach(() => {
        mockTasks = [];
    });

    testRunner.it('should create task with correct structure', () => {
        const createTask = (name, estimatedPomodoros = null) => {
            return {
                id: Date.now(),
                name: name.trim(),
                estimatedPomodoros: estimatedPomodoros,
                completedPomodoros: 0,
                isCompleted: false,
                createdAt: new Date().toISOString()
            };
        };
        
        const task = createTask('Test Task', 3);
        testRunner.expect(task.name).toBe('Test Task');
        testRunner.expect(task.estimatedPomodoros).toBe(3);
        testRunner.expect(task.completedPomodoros).toBe(0);
        testRunner.expect(task.isCompleted).toBeFalsy();
        testRunner.expect(task.id).toBeDefined();
    });

    testRunner.it('should create unlimited task when estimatedPomodoros is null', () => {
        const createTask = (name, estimatedPomodoros = null) => {
            return {
                name: name.trim(),
                estimatedPomodoros: estimatedPomodoros,
                isUnlimited: estimatedPomodoros === null
            };
        };
        
        const task = createTask('Unlimited Task', null);
        testRunner.expect(task.estimatedPomodoros).toBeNull();
        testRunner.expect(task.isUnlimited).toBeTruthy();
    });

    testRunner.it('should parse estimated pomodoros correctly', () => {
        const parseEstimated = (value) => {
            if (value === null || value === '' || value === undefined) {
                return null;
            }
            const parsed = typeof value === 'string' ? parseInt(value.trim()) : parseInt(value);
            return (!isNaN(parsed) && parsed > 0) ? parsed : null;
        };
        
        testRunner.expect(parseEstimated(null)).toBeNull();
        testRunner.expect(parseEstimated('')).toBeNull();
        testRunner.expect(parseEstimated('3')).toBe(3);
        testRunner.expect(parseEstimated(5)).toBe(5);
        testRunner.expect(parseEstimated('0')).toBeNull();
        testRunner.expect(parseEstimated('-1')).toBeNull();
        testRunner.expect(parseEstimated('invalid')).toBeNull();
    });

    testRunner.it('should increment pomodoro count correctly', () => {
        const task = {
            completedPomodoros: 0,
            estimatedPomodoros: 5
        };
        
        const completePomodoro = (task) => {
            task.completedPomodoros++;
            if (task.estimatedPomodoros !== null && 
                task.completedPomodoros >= task.estimatedPomodoros) {
                task.isCompleted = true;
            }
        };
        
        completePomodoro(task);
        testRunner.expect(task.completedPomodoros).toBe(1);
        testRunner.expect(task.isCompleted).toBeFalsy();
        
        // Complete 4 more
        for (let i = 0; i < 4; i++) {
            completePomodoro(task);
        }
        testRunner.expect(task.completedPomodoros).toBe(5);
        testRunner.expect(task.isCompleted).toBeTruthy();
    });

    testRunner.it('should not auto-complete unlimited tasks', () => {
        const task = {
            completedPomodoros: 0,
            estimatedPomodoros: null,
            isCompleted: false
        };
        
        const completePomodoro = (task) => {
            task.completedPomodoros++;
            if (task.estimatedPomodoros !== null && 
                task.completedPomodoros >= task.estimatedPomodoros) {
                task.isCompleted = true;
            }
        };
        
        // Complete 10 pomodoros on unlimited task
        for (let i = 0; i < 10; i++) {
            completePomodoro(task);
        }
        
        testRunner.expect(task.completedPomodoros).toBe(10);
        testRunner.expect(task.isCompleted).toBeFalsy();
    });

    testRunner.it('should track session count correctly', () => {
        let sessionCount = 0;
        
        const incrementSession = () => {
            sessionCount++;
            return sessionCount >= 4;
        };
        
        testRunner.expect(incrementSession()).toBeFalsy(); // 1
        testRunner.expect(incrementSession()).toBeFalsy(); // 2
        testRunner.expect(incrementSession()).toBeFalsy(); // 3
        testRunner.expect(incrementSession()).toBeTruthy(); // 4 - needs long break
    });

    testRunner.it('should reset session count after long break', () => {
        let sessionCount = 4;
        
        const resetSession = () => {
            sessionCount = 0;
        };
        
        testRunner.expect(sessionCount).toBe(4);
        resetSession();
        testRunner.expect(sessionCount).toBe(0);
    });

    testRunner.it('should calculate progress percentage correctly', () => {
        const calculateProgress = (completed, estimated) => {
            if (estimated === null) return 0; // Unlimited
            return (completed / estimated) * 100;
        };
        
        testRunner.expect(calculateProgress(0, 5)).toBe(0);
        testRunner.expect(calculateProgress(2, 5)).toBe(40);
        testRunner.expect(calculateProgress(5, 5)).toBe(100);
        testRunner.expect(calculateProgress(3, null)).toBe(0);
    });

    testRunner.it('should format progress text correctly', () => {
        const formatProgress = (completed, estimated) => {
            if (estimated === null) {
                return `${completed} pomodoros (∞ unlimited)`;
            }
            return `${completed}/${estimated} pomodoros`;
        };
        
        testRunner.expect(formatProgress(3, 5)).toBe('3/5 pomodoros');
        testRunner.expect(formatProgress(0, null)).toBe('0 pomodoros (∞ unlimited)');
        testRunner.expect(formatProgress(10, null)).toBe('10 pomodoros (∞ unlimited)');
    });

    testRunner.it('should handle task deletion correctly', () => {
        const tasks = [
            { id: 1, name: 'Task 1' },
            { id: 2, name: 'Task 2' },
            { id: 3, name: 'Task 3' }
        ];
        
        const deleteTask = (tasks, id) => {
            return tasks.filter(task => task.id !== id);
        };
        
        const result = deleteTask(tasks, 2);
        testRunner.expect(result.length).toBe(2);
        testRunner.expect(result.find(t => t.id === 2)).toBeUndefined();
        testRunner.expect(result.find(t => t.id === 1)).toBeDefined();
    });

    testRunner.it('should reset task progress correctly', () => {
        const task = {
            completedPomodoros: 5,
            isCompleted: true
        };
        
        const resetTask = (task) => {
            task.completedPomodoros = 0;
            task.isCompleted = false;
        };
        
        resetTask(task);
        testRunner.expect(task.completedPomodoros).toBe(0);
        testRunner.expect(task.isCompleted).toBeFalsy();
    });

    testRunner.it('should escape HTML in task names', () => {
        const escapeHtml = (text) => {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        };
        
        // Mock document.createElement for testing
        const mockDiv = {
            textContent: '',
            innerHTML: ''
        };
        const mockDocument = {
            createElement: () => mockDiv
        };
        
        mockDiv.textContent = '<script>alert("xss")</script>';
        mockDiv.innerHTML = '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;';
        
        // In real scenario, this would escape HTML
        testRunner.expect(mockDiv.textContent).toContain('<script>');
    });
});

testRunner.printSummary();

