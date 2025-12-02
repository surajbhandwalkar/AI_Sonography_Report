"""
Report Generator Service
Handles generation and retrieval of sonography reports
"""
from typing import List, Dict
from datetime import datetime
import uuid


class ReportGenerator:
    """Service for generating and managing sonography reports"""
    
    def __init__(self):
        # In-memory storage for demo purposes (use database in production)
        self.reports: List[Dict] = []
        # Initialize with example data
        self._initialize_example_data()
    
    async def generate_report(self, report_data: Dict) -> Dict:
        """
        Generate a new sonography report
        
        Args:
            report_data: Dictionary containing report information
            
        Returns:
            The generated report with ID and metadata
        """
        report = {
            "id": str(uuid.uuid4()),
            "patient_id": report_data.get("patient_id", "unknown"),
            "content": report_data.get("content", ""),
            "findings": report_data.get("findings", ""),
            "created_at": datetime.now().isoformat(),
            "status": "completed"
        }
        
        # Store the report
        self.reports.append(report)
        
        return report
    
    async def get_reports(self) -> List[Dict]:
        """
        Retrieve all reports
        
        Returns:
            List of all generated reports
        """
        return self.reports
    
    async def get_report_by_id(self, report_id: str) -> Dict:
        """
        Retrieve a specific report by ID
        
        Args:
            report_id: The unique identifier of the report
            
        Returns:
            The requested report or None if not found
        """
        for report in self.reports:
            if report["id"] == report_id:
                return report
        return None
    
    def _initialize_example_data(self):
        """Initialize the application with example reports for demonstration"""
        example_reports = [
            {
                "id": str(uuid.uuid4()),
                "patient_id": "P001",
                "content": "Abdominal Ultrasound - Complete examination of liver, gallbladder, pancreas, spleen, and kidneys performed. Patient fasted for 8 hours prior to examination.",
                "findings": "Liver: Normal size and echogenicity. No focal lesions detected. Portal vein flow is normal.\nGallbladder: Normal wall thickness, no stones or sludge.\nPancreas: Visualized portions appear normal.\nSpleen: Normal size and echogenicity.\nKidneys: Both kidneys normal in size with maintained corticomedullary differentiation. No hydronephrosis or stones.",
                "created_at": "2025-10-15T09:30:00",
                "status": "completed"
            },
            {
                "id": str(uuid.uuid4()),
                "patient_id": "P002",
                "content": "Obstetric Ultrasound - Second trimester anatomy scan. Singleton pregnancy, vertex presentation.",
                "findings": "Fetal Biometry:\n- Biparietal Diameter (BPD): 52mm\n- Head Circumference (HC): 192mm\n- Abdominal Circumference (AC): 178mm\n- Femur Length (FL): 35mm\n- Estimated Gestational Age: 22 weeks 3 days\n\nAnatomical Survey:\n- Cranium: Normal shape, no abnormalities\n- Heart: Four chamber view normal, normal cardiac activity\n- Spine: Intact, no defects\n- Abdomen: Stomach bubble visible, kidneys visualized\n- Placenta: Anterior, Grade 0\n- Amniotic Fluid: Normal volume",
                "created_at": "2025-10-15T11:45:00",
                "status": "completed"
            },
            {
                "id": str(uuid.uuid4()),
                "patient_id": "P003",
                "content": "Thyroid Ultrasound - Complete evaluation of both thyroid lobes and isthmus. Patient presents with palpable nodule.",
                "findings": "Right Lobe: Measures 5.2 x 1.8 x 1.6 cm. Normal echogenicity. A well-defined hypoechoic nodule measuring 1.2 x 0.9 x 0.8 cm noted in mid-pole. No calcifications. Increased vascularity on color Doppler.\nLeft Lobe: Measures 4.8 x 1.6 x 1.4 cm. Homogeneous echotexture. No focal lesions.\nIsthmus: Normal thickness, no nodules.\nLymph Nodes: No abnormal cervical lymphadenopathy.\n\nRecommendation: TIRADS 4 - Consider FNA biopsy of right thyroid nodule.",
                "created_at": "2025-10-14T14:20:00",
                "status": "completed"
            }
        ]
        
        self.reports.extend(example_reports)