#!/usr/bin/env python3
"""Static server for the mirrored Canva site.

Unknown paths fall back to index.html so page URLs like /the-place
keep working after a refresh.
"""

from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path

ROOT = Path(__file__).resolve().parent


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        path = self.path.split("?", 1)[0].split("#", 1)[0]
        if path.startswith("/_footer"):
            self.path = "/_footer"
        target = (ROOT / path.lstrip("/")).resolve()
        try:
            target.relative_to(ROOT)
        except ValueError:
            self.send_error(403)
            return
        suffix = Path(path).suffix.lower()
        if path != "/" and not target.is_file() and suffix not in {
            ".css", ".js", ".png", ".jpg", ".jpeg", ".svg", ".webp", ".woff", ".woff2", ".ico"
        }:
            self.path = "/index.html"
        return super().do_GET()


if __name__ == "__main__":
    port = 4173
    server = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    print(f"THE place is running at http://127.0.0.1:{port}/", flush=True)
    server.serve_forever()
