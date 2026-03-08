import os
import sys

# Add the current directory to sys.path so we can import newschecker
sys.path.append(os.getcwd())

# Set up Django environment
import django
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "backend_project.settings")
django.setup()

from newschecker.gemini_utils import analyze_with_gemini

print("Testing Gemini Analysis...")
result = analyze_with_gemini("Is the earth flat?")
print("\nRESULT:")
print(result)
