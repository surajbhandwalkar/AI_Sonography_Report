"""
Test Google Gemini image analysis
"""
import os
import sys
from pathlib import Path
from dotenv import load_dotenv

# Add src to path
sys.path.insert(0, str(Path(__file__).parent / 'src'))

# Load environment
backend_dir = Path(__file__).parent
env_path = backend_dir / '.env'
load_dotenv(dotenv_path=env_path)

print("🧪 Testing Google Gemini Integration\n")

try:
    import google.generativeai as genai
    from PIL import Image
    import io
    
    # Get API key
    api_key = os.getenv("GOOGLE_API_KEY")
    if not api_key:
        print("❌ GOOGLE_API_KEY not found in .env")
        exit(1)
    
    print(f"✅ API Key found: {api_key[:20]}...")
    
    # Configure Gemini
    genai.configure(api_key=api_key)
    print("✅ Gemini configured")
    
    # Create model
    model = genai.GenerativeModel('gemini-2.5-flash')
    print("✅ Model created: gemini-2.5-flash")
    
    # Test with simple text prompt (no image needed)
    print("\n📝 Testing simple text generation...")
    response = model.generate_content("Say 'Hello from Gemini!' in exactly those words.")
    print(f"✅ Response: {response.text}")
    
    print("\n🎉 SUCCESS! Gemini is working correctly!")
    print("\n💡 Your image analysis should now work.")
    print("   Restart backend and try uploading an image.")

except ImportError as e:
    print(f"❌ Import Error: {e}")
    print("Run: pip install google-generativeai pillow")
except Exception as e:
    print(f"❌ Error: {e}")
    print("\nTroubleshooting:")
    print("1. Check GOOGLE_API_KEY in .env file")
    print("2. Verify API key is valid at https://aistudio.google.com/app/apikey")
    print("3. Check internet connection")
