export interface Patient {
    id: string;
    name: string;
    age: number;
    gender: string;
    medicalHistory: string[];
}

export interface SonographyReport {
    id: string;
    patientId: string;
    date: string;
    findings: string;
    recommendations: string;
}

export interface UploadedImage {
    id: string;
    patientId: string;
    imageUrl: string;
    uploadDate: string;
}

export interface ChatMessage {
    sender: 'user' | 'agent';
    content: string;
    timestamp: string;
}