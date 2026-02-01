import http.server
import socketserver
import json
import cgi
import io
import sys
import os

# Try to import PIL
try:
    from PIL import Image, ExifTags
except ImportError:
    print("Error: Pillow library is not installed.")
    print("Please install it using: pip install Pillow")
    sys.exit(1)

PORT = 8000

class ExifRequestHandler(http.server.SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path == '/api/exif':
            try:
                # Parse the form data
                ctype, pdict = cgi.parse_header(self.headers['content-type'])
                if ctype == 'multipart/form-data':
                    # pdict['boundary'] needs to be encoded to bytes for cgi.parse_multipart
                    # But parse_multipart is deprecated/tricky in some versions.
                    # Using FieldStorage is often more robust for standard library usage.
                    form = cgi.FieldStorage(
                        fp=self.rfile,
                        headers=self.headers,
                        environ={'REQUEST_METHOD': 'POST',
                                 'CONTENT_TYPE': self.headers['Content-Type'],
                                 }
                    )
                    
                    if 'file' in form:
                        fileitem = form['file']
                        if fileitem.file:
                            # Read file content into memory
                            file_content = fileitem.file.read()
                            image = Image.open(io.BytesIO(file_content))
                            
                            # Extract EXIF
                            exif_data = image._getexif()
                            readable_exif = {}
                            
                            if exif_data:
                                for tag_id, value in exif_data.items():
                                    tag_name = ExifTags.TAGS.get(tag_id, tag_id)
                                    # Convert binary data to string if needed to avoid JSON errors
                                    if isinstance(value, bytes):
                                        try:
                                            value = value.decode()
                                        except:
                                            value = str(value)
                                    readable_exif[tag_name] = value

                            # Standardized Info Object
                            info = {
                                "dateTime": readable_exif.get("DateTimeOriginal") or readable_exif.get("DateTime"),
                                "model": readable_exif.get("Model"),
                                "lens": readable_exif.get("LensModel") or readable_exif.get("LensInfo"),
                                "fNumber": readable_exif.get("FNumber"),
                                "iso": readable_exif.get("ISOSpeedRatings"),
                                "shutterSpeed": readable_exif.get("ExposureTime"),
                                "focalLength": readable_exif.get("FocalLength"),
                            }
                            
                            # Clean up values (some might be tuples or fractions)
                            # FNumber often comes as 2.8 or (28, 10). Pillow usually normalizes well, but let's be safe.
                            if info['fNumber']:
                                info['fNumber'] = f"f/{info['fNumber']}"
                            if info['iso']:
                                info['iso'] = f"ISO {info['iso']}"
                            if info['shutterSpeed']:
                                info['shutterSpeed'] = f"{info['shutterSpeed']}s"
                            if info['focalLength']:
                                info['focalLength'] = f"{info['focalLength']}mm"

                            self.send_response(200)
                            self.send_header('Content-type', 'application/json')
                            self.end_headers()
                            self.wfile.write(json.dumps(info).encode())
                            return
                        
                self.send_error(400, "Bad Request: No file found")

            except Exception as e:
                print(f"Server Error: {e}")
                self.send_error(500, f"Internal Server Error: {str(e)}")
        else:
            self.send_error(404, "File Not Found")

print(f"Serving at http://localhost:{PORT}")
print("Please ensure you have installed Pillow: pip install Pillow")

with socketserver.TCPServer(("", PORT), ExifRequestHandler) as httpd:
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
