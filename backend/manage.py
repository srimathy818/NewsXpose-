#!/usr/bin/env python
"""Django's command-line utility for administrative tasks."""
import os
import sys



def main():
    """Run administrative tasks."""
    # Check for virtual environment and switch if necessary
    # Priority: 1. venv311 (Python 3.11) | 2. venv (Fallback)
    venv_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'venv311')
    if not os.path.exists(venv_path):
        venv_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'venv')
        
    venv_python = os.path.join(venv_path, 'Scripts', 'python.exe')
    
    if os.path.exists(venv_python) and sys.executable.lower() != venv_python.lower():
        print(f"Switching to stable virtual environment: {venv_python}")
        os.execv(venv_python, [venv_python] + sys.argv)

    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')
    try:
        from django.core.management import execute_from_command_line
    except ImportError as exc:
        raise ImportError(
            "Couldn't import Django. Are you sure it's installed and "
            "available on your PYTHONPATH environment variable? Did you "
            "forget to activate a virtual environment?"
        ) from exc
    execute_from_command_line(sys.argv)


if __name__ == '__main__':
    main()
