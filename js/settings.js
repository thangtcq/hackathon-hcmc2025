class SettingsManager {
    constructor() {
        this.defaultSettings = {
            workDuration: 25,
            shortBreakDuration: 5,
            longBreakDuration: 15,
            theme: 'light',
            fontSize: 'medium',
            soundEnabled: true,
            soundType: 'bell'
        };
        this.loadSettings();
    }

    loadSettings() {
        const saved = localStorage.getItem('pomodoroSettings');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                // Validate settings structure
                this.settings = { ...this.defaultSettings, ...parsed };
                // Validate numeric values
                if (isNaN(this.settings.workDuration) || this.settings.workDuration < 1) {
                    this.settings.workDuration = this.defaultSettings.workDuration;
                }
                if (isNaN(this.settings.shortBreakDuration) || this.settings.shortBreakDuration < 1) {
                    this.settings.shortBreakDuration = this.defaultSettings.shortBreakDuration;
                }
                if (isNaN(this.settings.longBreakDuration) || this.settings.longBreakDuration < 1) {
                    this.settings.longBreakDuration = this.defaultSettings.longBreakDuration;
                }
                // Validate theme
                const validThemes = ['light', 'dark', 'blue', 'green', 'purple'];
                if (!validThemes.includes(this.settings.theme)) {
                    this.settings.theme = this.defaultSettings.theme;
                }
                // Validate fontSize
                const validFontSizes = ['small', 'medium', 'large'];
                if (!validFontSizes.includes(this.settings.fontSize)) {
                    this.settings.fontSize = this.defaultSettings.fontSize;
                }
            } catch (error) {
                console.error('Error parsing settings:', error);
                // Reset to default if corrupted
                this.settings = { ...this.defaultSettings };
                localStorage.removeItem('pomodoroSettings');
            }
        } else {
            this.settings = { ...this.defaultSettings };
        }
        
        // Apply settings after DOM is ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.applySettings();
            });
        } else {
            this.applySettings();
        }
    }

    saveSettings() {
        localStorage.setItem('pomodoroSettings', JSON.stringify(this.settings));
        this.applySettings();
    }

    applySettings() {
        // Only apply if DOM is ready
        if (document.body) {
            // Apply theme
            document.body.setAttribute('data-theme', this.settings.theme);
            
            // Apply font size
            document.body.setAttribute('data-font-size', this.settings.fontSize);
        }
        
        // Update UI elements in settings form (only if they exist)
        this.updateSettingsForm();
    }

    updateSettingsForm() {
        const workDurationEl = document.getElementById('workDuration');
        const shortBreakDurationEl = document.getElementById('shortBreakDuration');
        const longBreakDurationEl = document.getElementById('longBreakDuration');
        const themeSelectEl = document.getElementById('themeSelect');
        const fontSizeSelectEl = document.getElementById('fontSizeSelect');
        const soundEnabledEl = document.getElementById('soundEnabled');
        const soundSelectEl = document.getElementById('soundSelect');

        if (workDurationEl) workDurationEl.value = this.settings.workDuration;
        if (shortBreakDurationEl) shortBreakDurationEl.value = this.settings.shortBreakDuration;
        if (longBreakDurationEl) longBreakDurationEl.value = this.settings.longBreakDuration;
        if (themeSelectEl) themeSelectEl.value = this.settings.theme;
        if (fontSizeSelectEl) fontSizeSelectEl.value = this.settings.fontSize;
        if (soundEnabledEl) soundEnabledEl.checked = this.settings.soundEnabled;
        if (soundSelectEl) soundSelectEl.value = this.settings.soundType;
    }

    getSetting(key) {
        return this.settings[key] || this.defaultSettings[key];
    }

    updateSetting(key, value) {
        this.settings[key] = value;
        // Don't save immediately, let caller batch updates
    }

    updateSettings(updates) {
        // Batch update multiple settings at once
        Object.keys(updates).forEach(key => {
            this.settings[key] = updates[key];
        });
        this.saveSettings();
    }

    resetSettings() {
        this.settings = { ...this.defaultSettings };
        this.saveSettings();
    }
}

// Initialize settings manager
const settingsManager = new SettingsManager();

