"""
AI Agent Service
Handles AI-powered image analysis for sonography images
"""
from fastapi import UploadFile
from typing import Dict
import uuid
import os
import base64
from datetime import datetime


class AIAgent:
    """Service for processing sonography images using AI"""
    
    def __init__(self):
        # Check for API keys
        self.openai_key = os.getenv("OPENAI_API_KEY")
        self.anthropic_key = os.getenv("ANTHROPIC_API_KEY")
        self.google_key = os.getenv("GOOGLE_API_KEY")
        
        # Initialize AI model if API key is available
        self.ai_enabled = any([self.openai_key, self.anthropic_key, self.google_key])
        
        # Storage for image analyses
        self.analyses = []
        
        if self.ai_enabled:
            print("✅ AI API key found - AI analysis enabled")
            # Show which providers are available (prioritize Gemini)
            providers = []
            if self.google_key:
                providers.append("Google Gemini (Primary)")
            if self.anthropic_key:
                providers.append("Anthropic Claude (Backup)")
            if self.openai_key:
                providers.append("OpenAI GPT-4 (Backup)")
            print(f"   Available providers: {', '.join(providers)}")
        else:
            print("⚠️  No AI API keys found - Using placeholder responses")
            print("   Add API keys to .env file to enable real AI analysis")
        
        # Initialize with example data
        self._initialize_example_data()
    
    async def process_image(self, file: UploadFile) -> Dict[str, str]:
        """
        Process an uploaded sonography image using AI
        
        Args:
            file: The uploaded image file
            
        Returns:
            Dictionary containing analysis results
        """
        # Read image content
        content = await file.read()
        file_size = len(content)
        
        # Generate unique ID for this analysis
        analysis_id = str(uuid.uuid4())
        
        # Try to analyze with AI if available
        if self.ai_enabled:
            try:
                findings = await self._analyze_with_ai(content, file.filename)
            except Exception as e:
                print(f"⚠️ AI analysis failed: {e}")
                findings = f"AI Analysis Error: {str(e)}\n\nFalling back to placeholder response."
                findings += f"\n\nImage received: {file_size / 1024:.2f} KB"
        else:
            # Use placeholder response if AI not configured
            findings = self._generate_placeholder_findings(file_size)
        
        result = {
            "analysis_id": analysis_id,
            "filename": file.filename,
            "file_size": f"{file_size / 1024:.2f} KB",
            "status": "processed",
            "ai_enabled": self.ai_enabled,
            "findings": findings,
            "upload_date": datetime.now().isoformat()
        }
        
        # Store the analysis
        self.analyses.append(result)
        
        return result
    
    async def _analyze_with_ai(self, image_content: bytes, filename: str) -> str:
        """
        Analyze sonography image using AI with automatic fallback
        
        Args:
            image_content: Raw image bytes
            filename: Name of the file
            
        Returns:
            Analysis findings as formatted text
        """
        errors = []
        
        # Try each provider in order of preference
        # Prioritize Google Gemini first since OpenAI has quota issues
        providers = []
        
        if self.google_key:
            providers.append(("Google Gemini", self._analyze_with_google))
        if self.anthropic_key:
            providers.append(("Anthropic Claude", self._analyze_with_anthropic))
        if self.openai_key:
            providers.append(("OpenAI GPT-4", self._analyze_with_openai))
        
        # Try each provider
        for provider_name, provider_func in providers:
            try:
                print(f"🔄 Attempting analysis with {provider_name}...")
                result = await provider_func(image_content, filename)
                
                # Check if result is an error message
                if "Error:" in result or "error" in result.lower():
                    errors.append(f"{provider_name}: {result}")
                    print(f"⚠️ {provider_name} failed, trying next provider...")
                    continue
                
                # Success!
                print(f"✅ Analysis completed with {provider_name}")
                return result
                
            except Exception as e:
                error_msg = str(e)
                errors.append(f"{provider_name}: {error_msg}")
                print(f"⚠️ {provider_name} error: {error_msg}")
                continue
        
        # All providers failed, return informative error
        error_summary = "\n\n".join([f"• {err}" for err in errors])
        
        return f"""⚠️ AI Analysis Temporarily Unavailable

All AI providers encountered errors:

{error_summary}

📋 Common Solutions:
1. Check API key quota/billing at provider dashboard
2. Verify API keys are valid and active
3. Try again in a few moments
4. Consider using a different AI provider

💡 Image Details:
• Filename: {filename}
• Size: {len(image_content) / 1024:.2f} KB
• Status: Image uploaded successfully, awaiting AI configuration

For now, the image has been stored. You can view it in the dashboard."""
    
    async def _analyze_with_openai(self, image_content: bytes, filename: str) -> str:
        """Analyze image using OpenAI GPT-4 Vision"""
        try:
            from openai import OpenAI
            
            # Initialize OpenAI client
            client = OpenAI(api_key=self.openai_key)
            
            # Encode image to base64
            base64_image = base64.b64encode(image_content).decode('utf-8')
            
            # Create the prompt for sonography analysis
            prompt = """You are an expert radiologist specializing in sonography/ultrasound imaging. 
            Analyze this sonography image and provide a detailed medical report including:
            
            1. **Image Quality Assessment**: Comment on clarity and visibility
            2. **Anatomical Structures**: Identify visible organs/structures
            3. **Measurements**: Provide any relevant measurements if visible
            4. **Echogenicity**: Describe echo patterns (hypoechoic, hyperechoic, isoechoic)
            5. **Key Findings**: Note any abnormalities or normal findings
            6. **Impressions**: Professional clinical impression
            7. **Recommendations**: Any suggested follow-up or additional imaging
            
            Format the response professionally as a medical report.
            If this is not a sonography image, please indicate that."""
            
            # Call OpenAI API with vision
            response = client.chat.completions.create(
                model="gpt-4o",  # GPT-4 with vision
                messages=[
                    {
                        "role": "user",
                        "content": [
                            {
                                "type": "text",
                                "text": prompt
                            },
                            {
                                "type": "image_url",
                                "image_url": {
                                    "url": f"data:image/jpeg;base64,{base64_image}"
                                }
                            }
                        ]
                    }
                ],
                max_tokens=2000,
                temperature=0.3
            )
            
            # Extract and return the analysis
            analysis = response.choices[0].message.content
            
            return f"AI-Powered Sonography Analysis\n{'='*50}\n\n{analysis}\n\n{'='*50}\nAnalyzed by: OpenAI GPT-4 Vision\nFilename: {filename}\nTimestamp: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}"
            
        except ImportError:
            raise Exception("OpenAI package not installed. Run: pip install openai")
        except Exception as e:
            error_msg = str(e)
            # Check for specific error types
            if "quota" in error_msg.lower() or "429" in error_msg:
                raise Exception(f"OpenAI quota exceeded. Please check billing at https://platform.openai.com/account/billing")
            elif "401" in error_msg or "authentication" in error_msg.lower():
                raise Exception("OpenAI authentication failed. Check your API key.")
            else:
                raise Exception(f"OpenAI error: {error_msg}")
    
    async def _analyze_with_anthropic(self, image_content: bytes, filename: str) -> str:
        """Analyze image using Anthropic Claude"""
        try:
            import anthropic
            
            client = anthropic.Anthropic(api_key=self.anthropic_key)
            
            # Encode image to base64
            base64_image = base64.b64encode(image_content).decode('utf-8')
            
            # Determine image media type
            media_type = "image/jpeg"
            if filename.lower().endswith('.png'):
                media_type = "image/png"
            elif filename.lower().endswith('.gif'):
                media_type = "image/gif"
            elif filename.lower().endswith('.webp'):
                media_type = "image/webp"
            
            # Create the prompt
            prompt = """You are an expert radiologist specializing in sonography/ultrasound imaging. 
            Analyze this sonography image and provide a detailed medical report including:
            
            1. Image Quality Assessment
            2. Anatomical Structures Identified
            3. Measurements (if applicable)
            4. Echogenicity Patterns
            5. Key Findings
            6. Clinical Impression
            7. Recommendations
            
            Format as a professional medical report."""
            
            # Call Claude API
            message = client.messages.create(
                model="claude-3-5-sonnet-20241022",
                max_tokens=2000,
                messages=[
                    {
                        "role": "user",
                        "content": [
                            {
                                "type": "image",
                                "source": {
                                    "type": "base64",
                                    "media_type": media_type,
                                    "data": base64_image,
                                },
                            },
                            {
                                "type": "text",
                                "text": prompt
                            }
                        ],
                    }
                ],
            )
            
            analysis = message.content[0].text
            
            return f"AI-Powered Sonography Analysis\n{'='*50}\n\n{analysis}\n\n{'='*50}\nAnalyzed by: Anthropic Claude\nFilename: {filename}\nTimestamp: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}"
            
        except ImportError:
            raise Exception("Anthropic package not installed. Run: pip install anthropic")
        except Exception as e:
            error_msg = str(e)
            if "quota" in error_msg.lower() or "429" in error_msg:
                raise Exception("Anthropic quota exceeded. Please check billing.")
            elif "401" in error_msg or "authentication" in error_msg.lower():
                raise Exception("Anthropic authentication failed. Check your API key.")
            else:
                raise Exception(f"Anthropic error: {error_msg}")
    
    async def _analyze_with_google(self, image_content: bytes, filename: str) -> str:
        """Analyze image using Google Gemini"""
        try:
            import google.generativeai as genai
            from PIL import Image
            import io
            
            # Configure Gemini with API key
            genai.configure(api_key=self.google_key)
            
            # Use the stable Gemini 2.5 Flash model (FREE and fast)
            model = genai.GenerativeModel('gemini-2.5-flash')
            
            # Convert bytes to PIL Image
            image = Image.open(io.BytesIO(image_content))
            
            # Create prompt
            prompt = """You are an expert radiologist specializing in sonography/ultrasound imaging. 
            Analyze this sonography image and provide a detailed medical report including:
            
            1. Image Quality Assessment
            2. Anatomical Structures Identified
            3. Measurements (if applicable)
            4. Echogenicity Patterns
            5. Key Findings
            6. Clinical Impression
            7. Recommendations
            
            Format as a professional medical report."""
            
            # Generate analysis
            response = model.generate_content([prompt, image])
            
            analysis = response.text
            
            return f"AI-Powered Sonography Analysis\n{'='*50}\n\n{analysis}\n\n{'='*50}\nAnalyzed by: Google Gemini\nFilename: {filename}\nTimestamp: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}"
            
        except ImportError:
            raise Exception("Google AI package not installed. Run: pip install google-generativeai pillow")
        except Exception as e:
            error_msg = str(e)
            
            # If model not found, try to list available models
            if "not found" in error_msg.lower() or "404" in error_msg:
                try:
                    import google.generativeai as genai
                    genai.configure(api_key=self.google_key)
                    available_models = []
                    for m in genai.list_models():
                        if 'generateContent' in m.supported_generation_methods:
                            available_models.append(m.name)
                    
                    if available_models:
                        raise Exception(f"Model not found. Available models: {', '.join(available_models[:5])}. Please update ai_agent.py with correct model name.")
                    else:
                        raise Exception(f"No models available. Error: {error_msg}")
                except:
                    raise Exception(f"Google Gemini model not found. Error: {error_msg}")
            elif "quota" in error_msg.lower() or "429" in error_msg:
                raise Exception("Google Gemini quota exceeded. Please check billing.")
            elif "401" in error_msg or "authentication" in error_msg.lower():
                raise Exception("Google authentication failed. Check your API key.")
            else:
                raise Exception(f"Google Gemini error: {error_msg}")
    
    def _generate_placeholder_findings(self, file_size: int) -> str:
        """Generate placeholder findings when AI is not available"""
        if self.ai_enabled:
            return "AI analysis in progress. Implement AI model integration in ai_agent.py"
        else:
            return (
                "Placeholder Analysis Results:\n\n"
                "⚠️ AI analysis is not configured. To enable:\n"
                "1. Add an API key to backend/.env file\n"
                "2. Install required package (openai, anthropic, or google-generativeai)\n"
                "3. Implement AI integration in src/services/ai_agent.py\n\n"
                f"Image received: {file_size / 1024:.2f} KB\n"
                "Status: Image uploaded successfully, awaiting AI configuration"
            )
    
    def get_status(self) -> Dict[str, bool]:
        """Get AI service status"""
        return {
            "ai_enabled": self.ai_enabled,
            "openai_configured": self.openai_key is not None,
            "anthropic_configured": self.anthropic_key is not None,
            "google_configured": self.google_key is not None,
        }
    
    def get_all_analyses(self):
        """Get all stored image analyses"""
        return self.analyses
    
    def _initialize_example_data(self):
        """Initialize with example image analyses"""
        example_analyses = [
            {
                "analysis_id": str(uuid.uuid4()),
                "filename": "liver_ultrasound.png",
                "file_size": "245.32 KB",
                "status": "processed",
                "ai_enabled": False,
                "findings": (
                    "Example Analysis - Liver Ultrasound\n\n"
                    "Organ: Liver\n"
                    "View: Longitudinal and transverse views\n\n"
                    "Observations:\n"
                    "• Liver size: Normal (15.2 cm)\n"
                    "• Echogenicity: Homogeneous, normal\n"
                    "• Parenchyma: No focal lesions detected\n"
                    "• Portal vein: Normal caliber and flow\n"
                    "• Bile ducts: Not dilated\n"
                    "• Gallbladder: Normal wall thickness\n\n"
                    "Conclusion: Normal liver ultrasound examination"
                ),
                "upload_date": "2025-10-15T10:30:00"
            },
            {
                "analysis_id": str(uuid.uuid4()),
                "filename": "kidney_scan.jpg",
                "file_size": "189.45 KB",
                "status": "processed",
                "ai_enabled": False,
                "findings": (
                    "Example Analysis - Renal Ultrasound\n\n"
                    "Organ: Right Kidney\n"
                    "View: Sagittal view\n\n"
                    "Measurements:\n"
                    "• Length: 11.3 cm (normal range: 9-13 cm)\n"
                    "• Cortical thickness: 1.8 cm\n\n"
                    "Observations:\n"
                    "• Corticomedullary differentiation: Well maintained\n"
                    "• Echogenicity: Normal\n"
                    "• No hydronephrosis\n"
                    "• No calculi identified\n"
                    "• Normal vascularity on Doppler\n\n"
                    "Conclusion: Normal right kidney appearance"
                ),
                "upload_date": "2025-10-14T15:45:00"
            },
            {
                "analysis_id": str(uuid.uuid4()),
                "filename": "fetal_scan_22weeks.png",
                "file_size": "312.67 KB",
                "status": "processed",
                "ai_enabled": False,
                "findings": (
                    "Example Analysis - Obstetric Ultrasound\n\n"
                    "Type: Second Trimester Anatomy Scan\n"
                    "Gestational Age: 22 weeks 3 days\n\n"
                    "Fetal Biometry:\n"
                    "• BPD: 52 mm\n"
                    "• HC: 192 mm\n"
                    "• AC: 178 mm\n"
                    "• FL: 35 mm\n"
                    "• EFW: 478 grams\n\n"
                    "Anatomical Survey:\n"
                    "• Brain: Normal, lateral ventricles < 10mm\n"
                    "• Heart: 4-chamber view normal, HR 145 bpm\n"
                    "• Stomach: Visible\n"
                    "• Kidneys: Bilateral, normal\n"
                    "• Spine: Intact\n"
                    "• Limbs: All four limbs visualized\n\n"
                    "Placenta: Anterior, grade 0\n"
                    "Amniotic fluid: Normal (AFI: 14 cm)\n\n"
                    "Conclusion: Normal fetal anatomy scan"
                ),
                "upload_date": "2025-10-13T11:20:00"
            }
        ]
        
        self.analyses.extend(example_analyses)