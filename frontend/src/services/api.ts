/**
 * API Service
 * Handles all HTTP requests to the backend API
 */
import axios from 'axios';

// API base URL - update this to match your backend server
const API_BASE_URL = 'http://localhost:8000/api';

/**
 * Upload a sonography image for processing
 */
export const uploadImage = async (formData: FormData) => {
    try {
        const response = await axios.post(
            `${API_BASE_URL}/sonography/upload`, 
            formData,
            {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            }
        );
        return response.data;
    } catch (error: any) {
        throw new Error('Error uploading image: ' + error.message);
    }
};

/**
 * Get all generated reports
 */
export const getReports = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/reports/`);
        return response.data;
    } catch (error: any) {
        throw new Error('Error fetching reports: ' + error.message);
    }
};

/**
 * Generate a new report
 */
export const generateReport = async (reportData: any) => {
    try {
        const response = await axios.post(
            `${API_BASE_URL}/reports/generate`, 
            reportData
        );
        return response.data;
    } catch (error: any) {
        throw new Error('Error generating report: ' + error.message);
    }
};

/**
 * Get a specific report by ID
 */
export const getReportById = async (reportId: string) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/reports/${reportId}`);
        return response.data;
    } catch (error: any) {
        throw new Error('Error fetching report: ' + error.message);
    }
};

/**
 * Check API health
 */
export const checkHealth = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/health`);
        return response.data;
    } catch (error: any) {
        throw new Error('API health check failed: ' + error.message);
    }
};