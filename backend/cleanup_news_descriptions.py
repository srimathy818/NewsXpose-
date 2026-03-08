import os
import django
import re

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')
django.setup()

from newschecker.models import InfoShieldUpdate

def cleanup_news():
    updates = InfoShieldUpdate.objects.all()
    count = 0
    read_more_patterns = [
        r'Click here to read more',
        r'Read more at.*',
        r'Read more.*',
        r'Continue reading.*',
        r'Click to read more',
        r'Click to.*',
        r'Click here.*',
        r'Visit site for.*',
        r'Full coverage on Google News',
        r'\.\.\. more',
        r'\[\.\.\.\]'
    ]
    
    for update in updates:
        original = update.description
        cleaned = original
        for pattern in read_more_patterns:
            cleaned = re.sub(pattern, '', cleaned, flags=re.IGNORECASE).strip()
        
        if cleaned != original:
            update.description = cleaned
            update.save()
            count += 1
            print(f"Cleaned: {update.title[:50]}...")

    print(f"Total records cleaned: {count}")

if __name__ == "__main__":
    cleanup_news()
