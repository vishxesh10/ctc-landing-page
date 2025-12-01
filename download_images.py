import os
import requests
from urllib.parse import urlparse

def download_image(url, filename, folder='public/images'):
    """Download an image from a URL and save it to the specified folder."""
    # Create the directory if it doesn't exist
    os.makedirs(folder, exist_ok=True)
    
    # Get the file path
    filepath = os.path.join(folder, filename)
    
    # Skip if file already exists
    if os.path.exists(filepath):
        print(f"Skipping {filename} - already exists")
        return
    
    try:
        # Download the image
        response = requests.get(url, stream=True)
        response.raise_for_status()
        
        # Save the image
        with open(filepath, 'wb') as f:
            for chunk in response.iter_content(chunk_size=8192):
                f.write(chunk)
        print(f"Downloaded {filename}")
    except Exception as e:
        print(f"Error downloading {url}: {e}")

def main():
    # Create a dictionary of image URLs and their corresponding filenames
    image_urls = {
        'logo.png': 'https://i.imgur.com/example1.jpg',  # Replace with actual logo URL
        'measuring-cylinder.jpg': 'https://i.imgur.com/example2.jpg',
        'funnel.jpg': 'https://i.imgur.com/example3.jpg',
        'pipette.jpg': 'https://i.imgur.com/example4.jpg',
        'microscope.jpg': 'https://i.imgur.com/example5.jpg',
        'centrifuge.jpg': 'https://i.imgur.com/example6.jpg',
        'hot-plate.jpg': 'https://i.imgur.com/example7.jpg',
    }
    
    # Download each image
    for filename, url in image_urls.items():
        download_image(url, filename)

if __name__ == "__main__":
    main()
