# ToDo List Web Application

A simple and modern ToDo List web application with a Node.js/Express backend and a Bootstrap-powered frontend.

## Features

- Add, edit, complete, and delete tasks
- Responsive and clean UI with light/dark theme toggle
- Real-time updates (no page reloads)
- Notifications for actions
- Modal-based editing

## Technologies & Libraries Used

### Backend
- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [CORS](https://www.npmjs.com/package/cors)

### Frontend
- [HTML5](https://developer.mozilla.org/docs/Web/HTML)
- [CSS3](https://developer.mozilla.org/docs/Web/CSS)
- [JavaScript (ES6)](https://developer.mozilla.org/docs/Web/JavaScript)
- [Bootstrap 5](https://getbootstrap.com/)
- [Font Awesome](https://fontawesome.com/)

## Project Structure

```
todo-backend/
  package.json
  server.js
todo-frontend/
  index.html
  script.js
  style.css
```

## Getting Started

### 1. Clone the repository

```sh
git clone <your-repo-url>
cd <project-folder>
```

### 2. Start the Backend

```sh
cd todo-backend
npm install
npm start
```

The backend server will run on [http://localhost:3000](http://localhost:3000).

### 3. Run the Frontend

Just open `todo-frontend/index.html` in your browser.

## Usage

- Add a new task using the input box and "+" button.
- Click on a task to mark it as complete/incomplete.
- Edit or delete tasks using the action buttons.
- Toggle between light and dark themes using the moon/sun icon.
