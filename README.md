# LLM Task Tracker - React Boilerplate

A modern React application boilerplate for task tracking with LLM integration capabilities.

## Project Structure

```
llm-task-tracker-front/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Button.js
│   │   ├── Card.js
│   │   ├── Footer.js
│   │   └── Header.js
│   ├── context/
│   │   └── TaskContext.js
│   ├── pages/
│   │   ├── HomePage.js
│   │   ├── NotFoundPage.js
│   │   └── TasksPage.js
│   ├── styles/
│   │   └── index.css
│   ├── App.js
│   └── index.js
└── package.json
```

## Features

- **Modern React with Hooks**: Built with the latest React features
- **Component-Based Architecture**: Reusable UI components
- **Routing**: Client-side routing with React Router
- **State Management**: Context API with useReducer for global state
- **Styling**: Styled-components for component-scoped CSS
- **Responsive Design**: Mobile-friendly layout

## Components

### Reusable UI Components

- **Button**: Customizable button with different variants (primary, secondary, success, danger) and sizes
- **Card**: Flexible card component with optional header and footer
- **Header**: Application header with navigation
- **Footer**: Application footer

### Pages

- **HomePage**: Landing page with feature highlights
- **TasksPage**: Task management interface with CRUD operations
- **NotFoundPage**: 404 error page

## State Management

The application uses React's Context API with useReducer for state management. The TaskContext provides:

- Task data
- Actions for adding, updating, and deleting tasks
- Loading and error states

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm start
   ```

3. Build for production:
   ```
   npm run build
   ```

## Customization

### Adding New Components

1. Create a new file in the `src/components` directory
2. Import necessary dependencies
3. Define your component using styled-components for styling
4. Export the component

### Adding New Pages

1. Create a new file in the `src/pages` directory
2. Import necessary components and hooks
3. Define your page component
4. Add the route in `App.js`

## License

MIT