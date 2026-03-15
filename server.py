#!/usr/bin/env python3
"""
Simple HTTP server with clean URL support for local development.
Mimics the behavior of .htaccess rewrite rules.
"""

import http.server
import socketserver
import os
from urllib.parse import unquote

PORT = 8000

class CleanURLHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        # Decode the URL path
        path = unquote(self.path)

        # Remove query string if present
        if '?' in path:
            path = path.split('?')[0]

        # Remove leading slash for file system path
        fs_path = path.lstrip('/')

        # If path is empty or just '/', serve index.html
        if not fs_path or fs_path == '/':
            fs_path = 'index.html'

        # If the exact file exists, serve it
        if os.path.isfile(fs_path):
            self.path = '/' + fs_path
            return http.server.SimpleHTTPRequestHandler.do_GET(self)

        # If it's a directory, try to serve index.html from that directory
        if os.path.isdir(fs_path):
            index_path = os.path.join(fs_path, 'index.html')
            if os.path.isfile(index_path):
                self.path = '/' + index_path
                return http.server.SimpleHTTPRequestHandler.do_GET(self)

        # Try adding .html extension (clean URL support)
        html_path = fs_path + '.html'
        if os.path.isfile(html_path):
            self.path = '/' + html_path
            return http.server.SimpleHTTPRequestHandler.do_GET(self)

        # If nothing matches, let the default handler show 404
        return http.server.SimpleHTTPRequestHandler.do_GET(self)

    def end_headers(self):
        # Add CORS headers for local development
        self.send_header('Access-Control-Allow-Origin', '*')
        http.server.SimpleHTTPRequestHandler.end_headers(self)

if __name__ == '__main__':
    with socketserver.TCPServer(("", PORT), CleanURLHandler) as httpd:
        print("=" * 60)
        print(f"🚀 Server running at http://localhost:{PORT}")
        print("=" * 60)
        print("\nClean URLs enabled:")
        print(f"  • http://localhost:{PORT}/about")
        print(f"  • http://localhost:{PORT}/research")
        print(f"  • http://localhost:{PORT}/team")
        print(f"  • http://localhost:{PORT}/publications")
        print("\nPress Ctrl+C to stop the server")
        print("=" * 60)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n👋 Server stopped")
