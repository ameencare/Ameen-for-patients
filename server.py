import os
from flask import Flask, send_from_directory, abort

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
LOVABLE_DIST = os.path.join(ROOT_DIR, "lovable-dist")
TKR_DIST = os.path.join(ROOT_DIR, "tkr-condition-page-main", "dist")
OA_DIST = os.path.join(ROOT_DIR, "oa-condition-page-main", "dist")

app = Flask(__name__, static_folder=None)


@app.after_request
def add_no_cache_headers(response):
    response.headers["Cache-Control"] = "no-cache, no-store, must-revalidate"
    response.headers["Pragma"] = "no-cache"
    response.headers["Expires"] = "0"
    return response


@app.route("/knee-arthritis/", defaults={"path": ""})
@app.route("/knee-arthritis/<path:path>")
def serve_knee_arthritis(path):
    if path and os.path.isfile(os.path.join(OA_DIST, path)):
        return send_from_directory(OA_DIST, path)
    return send_from_directory(OA_DIST, "index.html")


@app.route("/knee-replacement/", defaults={"path": ""})
@app.route("/knee-replacement/<path:path>")
def serve_knee_replacement(path):
    if path and os.path.isfile(os.path.join(TKR_DIST, path)):
        return send_from_directory(TKR_DIST, path)
    return send_from_directory(TKR_DIST, "index.html")


@app.route("/lovable/", defaults={"path": ""})
@app.route("/lovable/<path:path>")
def serve_lovable(path):
    if path and os.path.isfile(os.path.join(LOVABLE_DIST, path)):
        return send_from_directory(LOVABLE_DIST, path)
    return send_from_directory(LOVABLE_DIST, "index.html")


@app.route("/", defaults={"path": ""})
@app.route("/<path:path>")
def serve_root(path):
    if not path:
        path = "index.html"
    full_path = os.path.join(ROOT_DIR, path)
    if os.path.isfile(full_path):
        directory = os.path.dirname(full_path)
        filename = os.path.basename(full_path)
        return send_from_directory(directory, filename)
    abort(404)


if __name__ == "__main__":
    print("Serving at http://0.0.0.0:5000")
    print("  /         → project root (index.html)")
    print("  /lovable/ → lovable-dist/ (React app)")
    app.run(host="0.0.0.0", port=5000, debug=False)
