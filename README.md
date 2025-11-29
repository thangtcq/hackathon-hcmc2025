# 🍅 Pomodoro Timer - Focus & Productivity App

<div align="center">

![Pomodoro Timer](https://img.shields.io/badge/Pomodoro-Timer-red?style=for-the-badge)
![Version](https://img.shields.io/badge/version-1.0.0-blue?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)

**A beautiful, feature-rich Pomodoro Technique timer to boost your productivity and focus**

[Features](#-features) • [Getting Started](#-getting-started) • [Usage](#-usage) • [Screenshots](#-screenshots) • [Technology](#-technology)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Getting Started](#-getting-started)
- [Usage](#-usage)
- [Pomodoro Technique](#-pomodoro-technique)
- [Customization](#-customization)
- [Technology Stack](#-technology-stack)
- [Browser Support](#-browser-support)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

**Pomodoro Timer** is a modern, intuitive web application designed to help you implement the Pomodoro Technique - a time management method that uses a timer to break work into intervals, traditionally 25 minutes in length, separated by short breaks.

This application provides a complete productivity solution with:
- ⏱️ **Flexible Timer System** - Customizable work and break durations
- 📝 **Task Management** - Organize and track your work sessions
- 🎨 **Beautiful Themes** - 5 stunning color themes to match your style
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- 💾 **Data Persistence** - Your settings and tasks are saved locally

---

## ✨ Features

### 🎯 Core Features

#### 1. **Pomodoro Timer**
- **Work Mode**: 25-minute focused work sessions (customizable)
- **Short Break**: 5-minute rest periods (customizable)
- **Long Break**: 15-30 minute extended breaks (customizable)
- **Visual Progress Ring**: Real-time circular progress indicator
- **Completion Animations**: Celebratory effects when sessions complete
- **Sound Notifications**: Audio alerts when timers finish

#### 2. **Task Management System**
- **Create Unlimited Tasks**: Add tasks with custom names
- **Flexible Cycle Estimates**: 
  - Set specific cycle goals (e.g., 2 cycles = 8 work sessions + 8 short breaks + 2 long breaks)
  - Or leave unlimited for open-ended work
  - **1 Cycle = 4 work sessions + 4 short breaks + 1 long break**
- **Progress Tracking**: Visual progress bars for each task
- **Session Counter**: Track pomodoros completed today
- **Auto Flow**: Automatic transitions between work and break sessions
- **Auto Stop**: Tasks automatically stop when cycle goal is reached

#### 3. **Smart Pomodoro Method Implementation**
- **Standard Cycle**: Work 25 min → Short Break 5 min (repeat 4 times)
- **Long Break After 4 Work Sessions**: Automatically switches to 30-minute break after 4 work sessions
- **Complete Cycle**: 1 cycle = 4 work sessions + 4 short breaks + 1 long break
- **Session Reset**: Cycle counter resets after long break
- **Seamless Transitions**: Auto-start next session after breaks
- **Task Mode**: Fixed durations (25/5/30 min) in task mode, customizable in timer mode

#### 4. **Customization & Settings**
- **5 Beautiful Themes**:
  - 🌞 Light (Default)
  - 🌙 Dark
  - 💙 Blue
  - 💚 Green
  - 💜 Purple
- **Font Size Options**: Small, Medium, Large
- **Timer Duration**: Customize work, short break, and long break times
- **Sound Controls**: Enable/disable notifications and choose sound types
- **Persistent Settings**: All preferences saved in browser

#### 5. **User Experience**
- **Responsive Design**: Optimized for all screen sizes
- **Smooth Animations**: Polished UI transitions and effects
- **Keyboard Shortcuts**: ESC to close modals
- **Completion Celebrations**: Visual and audio feedback
- **2D Icon Design**: Clean, modern flat design icons

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No installation or dependencies required!

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/pomodoro-timer.git
   cd pomodoro-timer
   ```

2. **Open in browser**:
   - Simply open `index.html` in your web browser
   - Or use a local server:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js
     npx http-server
     ```

3. **Start using**:
   - Navigate to `http://localhost:8000` (if using a server)
   - Or double-click `index.html` to open directly

---

## 📖 Usage

### Basic Timer Mode

1. **Select Mode**: Choose between Work, Short Break, or Long Break
2. **Start Timer**: Click the "Start" button
3. **Focus**: Work on your task until the timer completes
4. **Take Break**: When timer ends, take your break
5. **Repeat**: Continue the cycle

### Task Management Mode

1. **Switch to Tasks Tab**: Click the "Tasks" tab
2. **Add Task**: Click "+ Add Task" button
3. **Enter Details**:
   - Task name (required)
   - Estimated cycles (optional - leave empty for unlimited)
   - **1 cycle = 4 work sessions + 4 short breaks + 1 long break**
4. **Start Working**: Click the ▶ button on a task
5. **Track Progress**: Watch your progress bar fill up (shows cycles completed)
6. **Auto Flow**: Timer automatically transitions between work and break
7. **Complete**: Task auto-completes and stops when cycle goal is reached

### Settings Customization

1. **Open Settings**: Click the ⚙️ icon in the header
2. **Adjust Timer Durations**: Set custom work/break times
3. **Choose Theme**: Select your preferred color scheme
4. **Configure Sounds**: Enable/disable notifications
5. **Save**: Click "Save Settings" to apply changes

---

## 🍅 Pomodoro Technique

This app implements the classic Pomodoro Technique:

### Standard Flow
1. **Work Session**: 25 minutes of focused work
2. **Short Break**: 5 minutes of rest
3. **Repeat**: Continue for 4 work sessions
4. **Long Break**: 30 minutes after 4 work sessions
5. **Complete Cycle**: 1 cycle = 4 work + 4 short breaks + 1 long break
6. **Reset**: Start a new cycle

### Task Mode Flow
- In **Task Mode**, times are fixed:
  - Work: 25 minutes
  - Short Break: 5 minutes  
  - Long Break: 30 minutes
- **1 Cycle Structure**:
  - Work 1 → Short Break → Work 2 → Short Break → Work 3 → Short Break → Work 4 → Short Break → Long Break
- Automatic transitions between sessions
- Cycle counter tracks progress (resets after long break)
- Tasks stop automatically when cycle goal is reached
- Unlimited tasks run until manually paused

### Benefits
- ✅ Improved focus and concentration
- ✅ Better time management
- ✅ Reduced mental fatigue
- ✅ Increased productivity
- ✅ Clear sense of accomplishment

---

## 🎨 Customization

### Themes
Choose from 5 beautiful themes that adapt to your preference:
- **Light**: Clean, bright interface (default)
- **Dark**: Easy on the eyes for low-light environments
- **Blue**: Calm and professional
- **Green**: Fresh and energizing
- **Purple**: Creative and inspiring

### Timer Settings
- **Work Duration**: 1-60 minutes (default: 25)
- **Short Break**: 1-30 minutes (default: 5)
- **Long Break**: 1-60 minutes (default: 15)

### Accessibility
- **Font Sizes**: Small, Medium, Large
- **Responsive Layout**: Works on all devices
- **Keyboard Navigation**: Full keyboard support

---

## 💻 Technology Stack

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Variables
- **Vanilla JavaScript**: No frameworks, pure JS
- **SVG Icons**: Scalable vector graphics
- **LocalStorage API**: Client-side data persistence

### Design Principles
- **Mobile-First**: Responsive design approach
- **Progressive Enhancement**: Works without JavaScript (basic)
- **Accessibility**: WCAG compliant
- **Performance**: Lightweight and fast

### Browser APIs Used
- **LocalStorage**: Save settings and tasks
- **Web Audio API**: Sound notifications
- **CSS Animations**: Smooth transitions
- **Media Queries**: Responsive breakpoints

---

## 🌐 Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Fully Supported |
| Firefox | 88+ | ✅ Fully Supported |
| Safari | 14+ | ✅ Fully Supported |
| Edge | 90+ | ✅ Fully Supported |
| Opera | 76+ | ✅ Fully Supported |

---

## 📱 Responsive Design

The application is fully responsive and optimized for:
- 📱 **Mobile**: 320px - 480px
- 📱 **Tablet**: 481px - 768px
- 💻 **Desktop**: 769px+

---

## 🎯 Key Features in Detail

### Task Management
- **Unlimited Tasks**: Create as many tasks as needed
- **Flexible Goals**: Set cycle estimates or leave unlimited
- **Cycle Definition**: 1 cycle = 4 work sessions + 4 short breaks + 1 long break
- **Progress Tracking**: Visual progress bars showing cycles completed
- **Task States**: Active, completed, and unlimited modes
- **Quick Actions**: Start, reset, or delete tasks easily
- **Auto Stop**: Tasks automatically stop when cycle goal is reached

### Timer Features
- **Visual Feedback**: Circular progress ring
- **Completion Effects**: Pulse, shake, and flash animations
- **Notification Popup**: Celebration message on completion
- **Auto Transitions**: Seamless switching between modes
- **Session Management**: Automatic long break scheduling

### Data Persistence
- **Settings**: Theme, font size, timer durations, sound preferences
- **Tasks**: All tasks and progress saved locally
- **Statistics**: Daily pomodoro count tracked
- **No Account Required**: Everything stored in your browser

---

## 🔧 Development

### Project Structure
```
pomodoro-timer/
├── index.html          # Main HTML file
├── styles/
│   ├── main.css        # Main stylesheet
│   └── themes.css      # Theme definitions
├── js/
│   ├── settings.js     # Settings management
│   ├── taskManager.js  # Task management logic
│   ├── timer.js        # Timer functionality
│   └── app.js          # Main application logic
└── README.md           # This file
```

### Code Style
- Clean, readable code
- Comments for complex logic
- Consistent naming conventions
- Modular architecture

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🙏 Acknowledgments

- **Pomodoro Technique**: Created by Francesco Cirillo
- **Icons**: Custom SVG icons designed for this project
- **Inspiration**: Built with ❤️ for productivity enthusiasts

---

## 📞 Support

If you encounter any issues or have suggestions:
- Open an issue on GitHub
- Check existing issues for solutions
- Review the documentation

---

## 🎉 Version History

### v1.0.0 (Current)
- ✨ Initial release
- ⏱️ Full Pomodoro timer functionality
- 📝 Task management system
- 🎨 5 beautiful themes
- 📱 Responsive design
- 💾 LocalStorage persistence
- 🎊 Completion animations
- 🔊 Sound notifications

---

<div align="center">

**Made with ❤️ for better productivity**

⭐ Star this repo if you find it helpful!

</div>

