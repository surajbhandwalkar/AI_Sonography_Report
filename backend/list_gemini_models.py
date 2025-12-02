"""
Quick script to list available Google Gemini models
Run this to find the correct model name for your API key
"""
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

try:
    import google.generativeai as genai
    
    # Configure with your API key
    api_key = os.getenv("GOOGLE_API_KEY")
    if not api_key:
        print("❌ GOOGLE_API_KEY not found in .env file")
        exit(1)
    
    genai.configure(api_key=api_key)
    
    print("✅ Connected to Google AI")
    print("\n📋 Available Models that support generateContent:\n")
    
    vision_models = []
    for m in genai.list_models():
        if 'generateContent' in m.supported_generation_methods:
            print(f"  • {m.name}")
            print(f"    Display Name: {m.display_name}")
            print(f"    Description: {m.description[:80]}...")
            print()
            
            # Save vision-capable models
            if 'vision' in m.name.lower() or 'pro' in m.name.lower():
                vision_models.append(m.name)
    
    if vision_models:
        print(f"\n🎯 Recommended for image analysis:")
        for model in vision_models:
            print(f"  → {model}")
        print(f"\n💡 Update ai_agent.py line ~305:")
        print(f"   model = genai.GenerativeModel('{vision_models[0]}')")
    else:
        print("\n⚠️ No vision models found")

except ImportError:
    print("❌ google-generativeai not installed")
    print("Run: pip install google-generativeai")
except Exception as e:
    print(f"❌ Error: {e}")
