# Sonography Dashboard Frontend

This is the frontend part of the Sonography Dashboard project, designed for Gynecologists to interact with the MCP AI Agent application. The frontend is built using React and TypeScript, providing a user-friendly interface for managing sonography data and reports.

## Project Structure

- **public/**: Contains static files, including the main HTML file.
- **src/**: Contains the source code for the React application.
  - **components/**: Contains React components for various functionalities.
    - **Dashboard.tsx**: Displays key metrics and information.
    - **SonographyViewer.tsx**: Displays uploaded sonography images.
    - **ReportGenerator.tsx**: Generates and views reports.
    - **ChatInterface.tsx**: Interacts with the AI agent.
  - **services/**: Contains functions for API calls and TypeScript types.
  - **hooks/**: Contains custom hooks for managing API calls.
  - **styles/**: Contains CSS styles for the application.
  
## Getting Started

1. **Installation**: 
   - Navigate to the `frontend` directory.
   - Run `npm install` to install the required dependencies.

2. **Running the Application**: 
   - Use `npm start` to run the application in development mode.
   - Open `http://localhost:3000` in your browser to view the application.

## Features

- Upload and view sonography images.
- Generate and retrieve reports.
- Interact with the AI agent for assistance and insights.

## Dependencies

This project utilizes several libraries and frameworks, including React, TypeScript, and various utility libraries for state management and API interactions.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.