# Premium Photo Border App

A web-based photo editing tool that automatically extracts EXIF metadata (camera model, aperture, shutter speed, etc.) and generates elegant borders with technical details for your photos.

## ✨ Implementation Details

This project uses a dual-architecture approach:

1.  **Backend (Python + PIL)**:
    *   Uses Python's `http.server` to host the application.
    *   **Core Function**: Provides a specific `/api/exif` endpoint. When a user uploads an image, the backend uses the **Pillow (PIL)** library to robustly extract `Image._getexif()` metadata.
    *   This server-side approach ensures reliable EXIF parsing across various image formats and avoids browser-based Cross-Origin (CORS) or parsing limitations.

2.  **Frontend (React No-Build)**:
    *   Built with a **No-Build** architecture, loading React, ReactDOM, and Babel directly via CDN in `index.html`.
    *   Uses **HTML5 Canvas** for high-performance rendering, ensuring the exported images retain their full original resolution.
    *   Styled with Tailwind CSS for a modern, responsive, and dark-themed UI.

## 📂 File Structure

| File/Directory | Description |
| :--- | :--- |
| **`server.py`** | **Entry Point**. A custom Python HTTP server that serves the web app and handles the EXIF extraction API. |
| **`index.html`** | Frontend entry point. Loads external CDNs (React, Tailwind) and application scripts. |
| **`src/`** | Source code directory. |
| ├── `App.js` | Main application component managing state (images, settings). |
| ├── `utils/exifUtils.js` | Utility script. Sends images to the `/api/exif` backend and formats the JSON response. |
| ├── `components/` | UI Components. |
| │   ├── `ImageUploader.js` | Drag-and-drop image upload zone. |
| │   ├── `Controls.js` | Sidebar for adjusting border settings and toggling metadata. |
| │   ├── `PreviewCanvas.js` | Core renderer. Draws the image, border, and text onto a Canvas. |
| │   └── `Icons.js` | Local SVG icon library (removes external dependencies). |

## 🚀 Getting Started

### 1. Install Dependencies
Ensure you have Python 3.x installed. You will need the Pillow library for image processing.

```bash
# Install Pillow
pip install Pillow
```

### 2. Run the Server
Start the application from the project root directory:

```bash
python server.py
```

> **Important**: You must run `python server.py`. Do NOT use the default `python -m http.server`, as it does not support the required API endpoints.

### 3. Open Application
Open your browser and navigate to: [http://localhost:8000](http://localhost:8000)

## 🛠️ Tech Stack
*   **Backend**: Python 3, `http.server`, Pillow (PIL)
*   **Frontend**: React 18, HTML5 Canvas, Tailwind CSS
*   **Supported Formats**: JPG, PNG, WEBP (Dependent on PIL support)

---
*Created for efficient and high-quality photo framing.*
