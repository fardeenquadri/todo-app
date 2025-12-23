# To-Do List App

A modern, feature-rich to-do list application built with vanilla JavaScript, HTML, and CSS. Manage your tasks efficiently with a clean, intuitive interface and persistent local storage.

## Features

- ✅ **Add Tasks** - Quickly add new tasks with simple form submission
- ✏️ **Edit Tasks** - Double-click any task to edit it inline
- ✓ **Complete Tasks** - Mark tasks as done with a checkbox
- 🗑️ **Delete Tasks** - Remove individual tasks when no longer needed
- 🎯 **Filter Tasks** - View all, active, or completed tasks with filter buttons
- 📊 **Task Counter** - See totals for all, active, and completed tasks
- 💾 **Persistent Storage** - Tasks are saved to browser's localStorage automatically
- 🎨 **Modern UI** - Dark theme with smooth animations and responsive design
- ♿ **Accessible** - Built with semantic HTML and ARIA labels

## How to Use

1. **Open the app** - Open `index.html` in your web browser
2. **Add a task** - Type in the input field and click "Add" or press Enter
3. **Complete a task** - Click the checkbox next to a task to mark it as done
4. **Edit a task** - Double-click the task text to edit it inline
5. **Delete a task** - Click the delete button on the right side of a task
6. **Filter tasks** - Use the filter buttons to show All, Active, or Completed tasks
7. **Clear completed** - Click "Clear completed" to remove all finished tasks at once

## Project Structure

```
todo-app/
├── index.html      # Main HTML structure
├── style.css       # Styling and theme
├── app.js          # Application logic
└── README.md       # This file
```

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables and gradients
- **Vanilla JavaScript (ES6+)** - No frameworks or dependencies
- **localStorage API** - For persistent data storage

## Browser Support

Works on all modern browsers that support:
- ES6 JavaScript
- localStorage API
- CSS Grid and Flexbox

## Features Highlight

### Data Persistence
Tasks are automatically saved to the browser's localStorage, so your tasks persist even after closing the browser.

### Inline Editing
Double-click any task to edit it directly without opening a modal. Changes are saved automatically.

### Smart Filtering
Filter between All, Active, and Completed tasks with one click. The app intelligently shows only what you need to see.

### Error Handling
Form validation prevents empty tasks from being added, with clear error messages displayed to the user.

## Future Enhancement Ideas

- Task categories or tags
- Priority levels
- Due dates
- Task notes or descriptions
- Dark/light theme toggle
- Export tasks to CSV/JSON
- Recurring tasks

## License

This project is free to use and modify for personal or educational purposes.
