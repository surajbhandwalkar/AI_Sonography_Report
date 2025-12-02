# Sonography Dashboard

This project is a Sonography Dashboard application designed for Gynecologists, utilizing AI to assist in report generation and patient data management. The application is divided into two main parts: the backend and the frontend.

## Project Structure

```
sonography-dashboard
├── backend
│   ├── src
│   │   ├── main.py               # Entry point for the FastAPI application
│   │   ├── api                   # Contains API routes
│   │   │   ├── routes            # Specific API routes for sonography and reports
│   │   │   └── dependencies.py    # API dependencies
│   │   ├── services               # Business logic and services
│   │   ├── models                 # Pydantic models and FHIR resource models
│   │   ├── agents                 # Multi-agent systems for image analysis and report generation
│   │   ├── db                    # Database interactions and vector store management
│   │   └── utils                  # Utility functions
│   ├── tests                      # Unit tests for the application
│   └── requirements.txt           # Python dependencies
├── frontend
│   ├── public                     # Public assets for the React application
│   ├── src                        # Source code for the React application
│   ├── package.json               # npm configuration for the frontend
│   ├── tsconfig.json              # TypeScript configuration
└── README.md                      # Overall project documentation
```

## Features

- **AI Agent**: Automates report generation and event tracking.
- **Sonography Image Upload**: Allows users to upload sonography images for analysis.
- **Report Generation**: Generates PDF reports using WeasyPrint.
- **FHIR Integration**: Manages patient data using FHIR resources.
- **Interactive Dashboard**: Displays key metrics and information for gynecologists.
- **Chat Interface**: Interacts with the AI agent for assistance.
- **📚 Example Data**: Includes 3 example reports and 3 example image analyses to help you get started!

## Installation

To set up the project, follow these steps:

1. Clone the repository:
   ```
   git clone <repository-url>
   cd sonography-dashboard
   ```

2. Set up the backend:
   - Navigate to the `backend` directory.
   - Install the required Python packages:
     ```
     pip install -r requirements.txt
     ```

3. Set up the frontend:
   - Navigate to the `frontend` directory.
   - Install the required npm packages:
     ```
     npm install
     ```

## Running the Application

### Quick Start (Recommended)
Double-click or run the startup script:
```powershell
.\start_app.ps1
```

### Manual Start

To run the backend server, execute:
```
uvicorn src.main:app --reload
```

To start the frontend application, navigate to the `frontend` directory and run:
```
npm start
```

### Access the Application

- **Frontend Dashboard:** http://localhost:3000
- **Examples Page:** http://localhost:3000/examples (See 3 example reports & 3 image analyses!)
- **Backend API:** http://localhost:8000
- **API Documentation:** http://localhost:8000/docs

## 📚 Explore Example Data

The application includes **example data** to help you get started:
- **3 Medical Reports**: Abdominal, Obstetric, and Thyroid ultrasound examples
- **3 Image Analyses**: Liver, Kidney, and Fetal scan examples

Visit the **Examples page** (red button in navigation) to explore all samples!

See `QUICK_EXAMPLES_GUIDE.md` for details.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.