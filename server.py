import http.server
import socketserver
import os

PORT = 5000
LOVABLE_DIST = os.path.join(os.path.dirname(__file__), "lovable-dist")

class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        '.js': 'application/javascript',
        '.css': 'text/css',
        '.html': 'text/html',
        '.mjs': 'application/javascript',
    }

    def translate_path(self, path):
        if path.startswith("/lovable/") or path == "/lovable":
            # Strip /lovable prefix and serve from lovable-dist/
            sub = path[len("/lovable"):]
            if not sub or sub == "/":
                sub = "/index.html"
            fs_path = LOVABLE_DIST + sub
            # If exact file doesn't exist, fall back to SPA index
            if not os.path.isfile(fs_path):
                fs_path = os.path.join(LOVABLE_DIST, "index.html")
            return fs_path
        # Default: serve from project root
        return super().translate_path(path)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

class ReusableTCPServer(socketserver.TCPServer):
    allow_reuse_address = True

with ReusableTCPServer(("0.0.0.0", PORT), NoCacheHandler) as httpd:
    print(f"Serving at http://0.0.0.0:{PORT}")
    print(f"  /         → project root (index.html)")
    print(f"  /lovable/ → lovable-dist/ (React app)")
    httpd.serve_forever()
