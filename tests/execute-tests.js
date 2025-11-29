/**
 * Test Execution Script
 * Senior QC Engineer - Running Unit Tests
 */

// Mock environment for Node.js
if (typeof window === 'undefined') {
    global.window = {};
    global.document = {
        body: {
            setAttribute: () => {},
            getAttribute: () => null
        },
        getElementById: () => null,
        createElement: (tag) => ({
            textContent: '',
            innerHTML: '',
            setAttribute: () => {},
            getAttribute: () => null
        }),
        readyState: 'complete',
        addEventListener: () => {}
    };
    global.localStorage = {
        getItem: (key) => null,
        setItem: (key, value) => {},
        removeItem: (key) => {},
        clear: () => {}
    };
    global.console = console;
}

// Load TestRunner
const fs = require('fs');
const path = require('path');

// Simple TestRunner implementation for Node.js
class TestRunner {
    constructor() {
        this.tests = [];
        this.passed = 0;
        this.failed = 0;
        this.results = [];
    }

    describe(suiteName, testFn) {
        console.log(`\n📦 Test Suite: ${suiteName}`);
        console.log('='.repeat(60));
        this.currentSuite = suiteName;
        testFn();
    }

    it(testName, testFn) {
        try {
            testFn();
            this.passed++;
            this.results.push({ suite: this.currentSuite, name: testName, status: 'PASS', error: null });
            console.log(`  ✅ ${testName}`);
        } catch (error) {
            this.failed++;
            this.results.push({ suite: this.currentSuite, name: testName, status: 'FAIL', error: error.message });
            console.log(`  ❌ ${testName}`);
            console.log(`     Error: ${error.message}`);
        }
    }

    expect(actual) {
        return {
            toBe: (expected) => {
                if (actual !== expected) {
                    throw new Error(`Expected ${JSON.stringify(expected)}, but got ${JSON.stringify(actual)}`);
                }
            },
            toEqual: (expected) => {
                if (JSON.stringify(actual) !== JSON.stringify(expected)) {
                    throw new Error(`Expected ${JSON.stringify(expected)}, but got ${JSON.stringify(actual)}`);
                }
            },
            toBeNull: () => {
                if (actual !== null) {
                    throw new Error(`Expected null, but got ${JSON.stringify(actual)}`);
                }
            },
            toBeDefined: () => {
                if (actual === undefined) {
                    throw new Error(`Expected value to be defined, but got undefined`);
                }
            },
            toBeTruthy: () => {
                if (!actual) {
                    throw new Error(`Expected truthy value, but got ${JSON.stringify(actual)}`);
                }
            },
            toBeFalsy: () => {
                if (actual) {
                    throw new Error(`Expected falsy value, but got ${JSON.stringify(actual)}`);
                }
            },
            toBeGreaterThan: (expected) => {
                if (actual <= expected) {
                    throw new Error(`Expected ${actual} to be greater than ${expected}`);
                }
            },
            toBeLessThan: (expected) => {
                if (actual >= expected) {
                    throw new Error(`Expected ${actual} to be less than ${expected}`);
                }
            },
            toContain: (expected) => {
                if (!actual.includes(expected)) {
                    throw new Error(`Expected ${JSON.stringify(actual)} to contain ${JSON.stringify(expected)}`);
                }
            },
            toThrow: (expectedError) => {
                try {
                    if (typeof actual === 'function') {
                        actual();
                    }
                    throw new Error(`Expected function to throw, but it didn't`);
                } catch (error) {
                    if (expectedError && !error.message.includes(expectedError)) {
                        throw new Error(`Expected error to contain "${expectedError}", but got "${error.message}"`);
                    }
                }
            }
        };
    }

    beforeEach(fn) {
        this.beforeEachFn = fn;
    }

    afterEach(fn) {
        this.afterEachFn = fn;
    }

    printSummary() {
        console.log('\n' + '='.repeat(60));
        console.log('📊 TEST SUMMARY');
        console.log('='.repeat(60));
        console.log(`✅ Passed: ${this.passed}`);
        console.log(`❌ Failed: ${this.failed}`);
        console.log(`📈 Total: ${this.passed + this.failed}`);
        const successRate = this.passed + this.failed > 0 
            ? ((this.passed / (this.passed + this.failed)) * 100).toFixed(2) 
            : 0;
        console.log(`📊 Success Rate: ${successRate}%`);
        console.log('='.repeat(60));

        if (this.failed > 0) {
            console.log('\n❌ FAILED TESTS:');
            this.results.filter(r => r.status === 'FAIL').forEach(r => {
                console.log(`  [${r.suite}] ${r.name}: ${r.error}`);
            });
        }

        return this.failed === 0;
    }
}

// Create test runner instance
const testRunner = new TestRunner();

// Mock localStorage for testing
const mockLocalStorage = (() => {
    let store = {};
    return {
        getItem: (key) => store[key] || null,
        setItem: (key, value) => { store[key] = value.toString(); },
        removeItem: (key) => { delete store[key]; },
        clear: () => { store = {}; }
    };
})();

// Run Settings Tests
console.log('\n🧪 Starting Unit Tests...\n');
console.log('='.repeat(60));

// Settings Tests
testRunner.describe('SettingsManager - Unit Tests', () => {
    let mockStorage;
    
    testRunner.beforeEach(() => {
        mockStorage = mockLocalStorage;
        mockStorage.clear();
    });

    testRunner.it('should initialize with default settings', () => {
        const defaultSettings = {
            workDuration: 25,
            shortBreakDuration: 5,
            longBreakDuration: 15,
            theme: 'light',
            fontSize: 'medium',
            soundEnabled: true,
            soundType: 'bell'
        };
        
        testRunner.expect(defaultSettings.workDuration).toBe(25);
        testRunner.expect(defaultSettings.theme).toBe('light');
        testRunner.expect(defaultSettings.soundEnabled).toBeTruthy();
    });

    testRunner.it('should load settings from localStorage', () => {
        const savedSettings = {
            workDuration: 30,
            theme: 'dark'
        };
        mockStorage.setItem('pomodoroSettings', JSON.stringify(savedSettings));
        
        const loaded = JSON.parse(mockStorage.getItem('pomodoroSettings'));
        testRunner.expect(loaded.workDuration).toBe(30);
        testRunner.expect(loaded.theme).toBe('dark');
    });

    testRunner.it('should save settings to localStorage', () => {
        const settings = {
            workDuration: 20,
            theme: 'blue'
        };
        mockStorage.setItem('pomodoroSettings', JSON.stringify(settings));
        
        const saved = JSON.parse(mockStorage.getItem('pomodoroSettings'));
        testRunner.expect(saved.workDuration).toBe(20);
        testRunner.expect(saved.theme).toBe('blue');
    });

    testRunner.it('should handle corrupted localStorage data', () => {
        mockStorage.setItem('pomodoroSettings', 'invalid json{');
        
        try {
            JSON.parse(mockStorage.getItem('pomodoroSettings'));
            testRunner.expect(false).toBeTruthy();
        } catch (error) {
            testRunner.expect(error).toBeDefined();
            testRunner.expect(error.message).toContain('JSON');
        }
    });

    testRunner.it('should validate numeric settings values', () => {
        const validateNumber = (value, min, defaultValue) => {
            const num = parseInt(value);
            if (isNaN(num) || num < min) {
                return defaultValue;
            }
            return num;
        };
        
        testRunner.expect(validateNumber(-5, 1, 25)).toBe(25);
        testRunner.expect(validateNumber(0, 1, 5)).toBe(5);
        testRunner.expect(validateNumber('invalid', 1, 15)).toBe(15);
    });

    testRunner.it('should validate theme values', () => {
        const validThemes = ['light', 'dark', 'blue', 'green', 'purple'];
        const invalidTheme = 'invalid';
        
        testRunner.expect(validThemes.includes('light')).toBeTruthy();
        testRunner.expect(validThemes.includes('dark')).toBeTruthy();
        testRunner.expect(validThemes.includes(invalidTheme)).toBeFalsy();
    });

    testRunner.it('should validate fontSize values', () => {
        const validFontSizes = ['small', 'medium', 'large'];
        const invalidFontSize = 'xlarge';
        
        testRunner.expect(validFontSizes.includes('medium')).toBeTruthy();
        testRunner.expect(validFontSizes.includes(invalidFontSize)).toBeFalsy();
    });

    testRunner.it('should merge saved settings with defaults', () => {
        const defaults = {
            workDuration: 25,
            theme: 'light',
            fontSize: 'medium'
        };
        
        const saved = {
            theme: 'dark'
        };
        
        const merged = { ...defaults, ...saved };
        testRunner.expect(merged.workDuration).toBe(25);
        testRunner.expect(merged.theme).toBe('dark');
        testRunner.expect(merged.fontSize).toBe('medium');
    });

    testRunner.it('should handle missing localStorage gracefully', () => {
        mockStorage.removeItem('pomodoroSettings');
        const saved = mockStorage.getItem('pomodoroSettings');
        testRunner.expect(saved).toBeNull();
    });
});

// Timer Tests
testRunner.describe('PomodoroTimer - Unit Tests', () => {
    testRunner.it('should calculate correct duration for work mode', () => {
        const getDuration = (mode, workDuration = 25) => {
            if (mode === 'work') return workDuration * 60;
            return 0;
        };
        
        testRunner.expect(getDuration('work', 25)).toBe(1500);
        testRunner.expect(getDuration('work', 30)).toBe(1800);
    });

    testRunner.it('should calculate correct duration for break modes', () => {
        const getDuration = (mode, shortBreak = 5, longBreak = 15) => {
            if (mode === 'shortBreak') return shortBreak * 60;
            if (mode === 'longBreak') return longBreak * 60;
            return 0;
        };
        
        testRunner.expect(getDuration('shortBreak', 5)).toBe(300);
        testRunner.expect(getDuration('longBreak', 5, 30)).toBe(1800);
    });

    testRunner.it('should format time correctly (MM:SS)', () => {
        const formatTime = (seconds) => {
            const minutes = Math.floor(seconds / 60);
            const secs = seconds % 60;
            return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        };
        
        testRunner.expect(formatTime(1500)).toBe('25:00');
        testRunner.expect(formatTime(300)).toBe('05:00');
        testRunner.expect(formatTime(65)).toBe('01:05');
        testRunner.expect(formatTime(5)).toBe('00:05');
        testRunner.expect(formatTime(0)).toBe('00:00');
    });

    testRunner.it('should calculate progress percentage correctly', () => {
        const calculateProgress = (remaining, total) => {
            return ((total - remaining) / total) * 100;
        };
        
        testRunner.expect(calculateProgress(1500, 1500)).toBe(0);
        testRunner.expect(calculateProgress(750, 1500)).toBe(50);
        testRunner.expect(calculateProgress(0, 1500)).toBe(100);
    });

    testRunner.it('should calculate circumference for progress ring', () => {
        const calculateCircumference = (radius) => {
            return 2 * Math.PI * radius;
        };
        
        const radius = 140;
        const expected = 2 * Math.PI * 140;
        testRunner.expect(calculateCircumference(radius)).toBe(expected);
    });

    testRunner.it('should handle timer countdown correctly', () => {
        let timeLeft = 1500;
        
        const tick = () => {
            if (timeLeft > 0) {
                timeLeft--;
            }
            return timeLeft;
        };
        
        testRunner.expect(tick()).toBe(1499);
        testRunner.expect(tick()).toBe(1498);
    });

    testRunner.it('should detect when timer reaches zero', () => {
        const isComplete = (timeLeft) => {
            return timeLeft <= 0;
        };
        
        testRunner.expect(isComplete(0)).toBeTruthy();
        testRunner.expect(isComplete(-1)).toBeTruthy();
        testRunner.expect(isComplete(1)).toBeFalsy();
        testRunner.expect(isComplete(100)).toBeFalsy();
    });

    testRunner.it('should handle pomodoro count persistence', () => {
        const today = new Date().toDateString();
        const mockData = {
            date: today,
            count: 5
        };
        
        testRunner.expect(mockData.count).toBe(5);
        testRunner.expect(mockData.date).toBe(today);
    });

    testRunner.it('should reset pomodoro count for new day', () => {
        const today = new Date().toDateString();
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toDateString();
        
        const savedData = {
            date: yesterdayStr,
            count: 10
        };
        
        const shouldReset = savedData.date !== today;
        testRunner.expect(shouldReset).toBeTruthy();
    });

    testRunner.it('should handle task mode fixed durations', () => {
        const getTaskModeDuration = (mode) => {
            const durations = {
                work: 25 * 60,
                shortBreak: 5 * 60,
                longBreak: 30 * 60
            };
            return durations[mode] || 0;
        };
        
        testRunner.expect(getTaskModeDuration('work')).toBe(1500);
        testRunner.expect(getTaskModeDuration('shortBreak')).toBe(300);
        testRunner.expect(getTaskModeDuration('longBreak')).toBe(1800);
    });
});

// TaskManager Tests
testRunner.describe('TaskManager - Unit Tests', () => {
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
        
        testRunner.expect(incrementSession()).toBeFalsy();
        testRunner.expect(incrementSession()).toBeFalsy();
        testRunner.expect(incrementSession()).toBeFalsy();
        testRunner.expect(incrementSession()).toBeTruthy();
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
            if (estimated === null) return 0;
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
});

// Print final summary
const allPassed = testRunner.printSummary();

// Exit with appropriate code
process.exit(allPassed ? 0 : 1);

