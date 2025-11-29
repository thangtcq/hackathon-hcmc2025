# 🧪 Pomodoro Timer - Test Suite

## Senior QC Engineer - Testing Documentation

### Overview

This directory contains comprehensive unit tests for the Pomodoro Timer application. The test suite is designed to ensure all core functionality works correctly and handles edge cases properly.

### Test Structure

```
tests/
├── test-runner.js          # Custom test framework
├── settings.test.js        # SettingsManager unit tests
├── timer.test.js          # PomodoroTimer unit tests
├── taskManager.test.js    # TaskManager unit tests
├── run-all-tests.html     # Test runner UI
└── README.md              # This file
```

### Running Tests

#### Option 1: Using Test Runner UI

1. Open `run-all-tests.html` in your browser
2. Click "Run All Tests" button
3. View results in the UI

#### Option 2: Using Node.js (if available)

```bash
node tests/settings.test.js
node tests/timer.test.js
node tests/taskManager.test.js
```

#### Option 3: Manual Testing

Open browser console and run test files individually.

### Test Coverage

#### SettingsManager Tests
- ✅ Default settings initialization
- ✅ Load settings from localStorage
- ✅ Save settings to localStorage
- ✅ Handle corrupted data
- ✅ Validate numeric values
- ✅ Validate theme values
- ✅ Validate fontSize values
- ✅ Merge saved with defaults
- ✅ Handle missing localStorage

#### PomodoroTimer Tests
- ✅ Calculate work duration
- ✅ Calculate break durations
- ✅ Format time (MM:SS)
- ✅ Calculate progress percentage
- ✅ Calculate circumference
- ✅ Handle countdown
- ✅ Detect completion
- ✅ Pomodoro count persistence
- ✅ Reset count for new day
- ✅ Task mode fixed durations

#### TaskManager Tests
- ✅ Create task structure
- ✅ Create unlimited tasks
- ✅ Parse estimated pomodoros
- ✅ Increment pomodoro count
- ✅ Unlimited task handling
- ✅ Session count tracking
- ✅ Reset session count
- ✅ Calculate progress percentage
- ✅ Format progress text
- ✅ Task deletion
- ✅ Reset task progress
- ✅ HTML escaping

### Test Framework

The custom test framework (`test-runner.js`) provides:

- `describe()` - Test suite grouping
- `it()` - Individual test cases
- `expect()` - Assertions
- `beforeEach()` - Setup hooks
- `afterEach()` - Cleanup hooks

### Assertion Methods

- `toBe()` - Strict equality
- `toEqual()` - Deep equality
- `toBeNull()` - Null check
- `toBeDefined()` - Defined check
- `toBeTruthy()` - Truthy check
- `toBeFalsy()` - Falsy check
- `toBeGreaterThan()` - Number comparison
- `toBeLessThan()` - Number comparison
- `toContain()` - Array/string contains
- `toThrow()` - Exception testing

### Example Test

```javascript
testRunner.describe('My Feature', () => {
    testRunner.it('should do something', () => {
        const result = myFunction();
        testRunner.expect(result).toBe(expectedValue);
    });
});
```

### Integration Testing

For full integration testing, manually test:

1. **Timer Functionality**
   - Start/Pause/Reset buttons
   - Mode switching
   - Completion animations
   - Sound notifications

2. **Task Management**
   - Add/Delete tasks
   - Start task
   - Progress tracking
   - Unlimited tasks

3. **Settings**
   - Theme changes
   - Timer duration changes
   - Font size changes
   - Sound toggles

4. **Data Persistence**
   - Settings saved
   - Tasks saved
   - Pomodoro count saved
   - Data survives page reload

5. **Responsive Design**
   - Mobile layout
   - Tablet layout
   - Desktop layout

### Known Limitations

- Tests use mocks for localStorage and DOM
- Some tests require actual browser environment
- Integration tests need manual verification

### Future Improvements

- [ ] Add E2E tests with Playwright/Cypress
- [ ] Add visual regression tests
- [ ] Add performance tests
- [ ] Add accessibility tests
- [ ] Integrate with CI/CD pipeline

### Reporting Issues

If tests fail or you find bugs:

1. Check browser console for errors
2. Verify test environment setup
3. Review test output for details
4. Report issues with test name and error message

---

**Last Updated**: 2024
**Test Framework Version**: 1.0.0

