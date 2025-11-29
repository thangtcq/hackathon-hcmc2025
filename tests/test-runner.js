/**
 * Simple Test Runner for Pomodoro Timer
 * Senior QC Engineer - Unit Testing Framework
 */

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
        testFn();
    }

    it(testName, testFn) {
        try {
            testFn();
            this.passed++;
            this.results.push({ name: testName, status: 'PASS', error: null });
            console.log(`  ✅ ${testName}`);
        } catch (error) {
            this.failed++;
            this.results.push({ name: testName, status: 'FAIL', error: error.message });
            console.log(`  ❌ ${testName}`);
            console.log(`     Error: ${error.message}`);
            if (error.stack) {
                console.log(`     Stack: ${error.stack.split('\n')[1]?.trim()}`);
            }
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
        console.log(`📊 Success Rate: ${((this.passed / (this.passed + this.failed)) * 100).toFixed(2)}%`);
        console.log('='.repeat(60));

        if (this.failed > 0) {
            console.log('\n❌ FAILED TESTS:');
            this.results.filter(r => r.status === 'FAIL').forEach(r => {
                console.log(`  - ${r.name}: ${r.error}`);
            });
        }

        return this.failed === 0;
    }
}

// Export for use in test files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TestRunner;
} else {
    window.TestRunner = TestRunner;
}

