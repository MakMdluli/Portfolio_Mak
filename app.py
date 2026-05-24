"""
Andiswa Makhosini Mdluli — Portfolio Website
Flask Application Entry Point

Run with:
    python app.py
or
    flask run
"""

from flask import Flask, render_template, request, jsonify

app = Flask(__name__)


@app.route("/")
def index():
    """Serve the main portfolio page."""
    return render_template("index.html")


@app.route("/api/contact", methods=["POST"])
def contact():
    """Handle contact form submissions."""
    data = request.get_json()

    name = data.get("name", "").strip()
    email = data.get("email", "").strip()
    message = data.get("message", "").strip()

    # Validation
    errors = {}
    if not name:
        errors["name"] = "Name is required"
    if not email:
        errors["email"] = "Email is required"
    elif "@" not in email or "." not in email:
        errors["email"] = "Please enter a valid email"
    if not message:
        errors["message"] = "Message is required"
    elif len(message) < 10:
        errors["message"] = "Message must be at least 10 characters"

    if errors:
        return jsonify({"success": False, "errors": errors}), 400

    # Here you would integrate email sending (e.g., Flask-Mail, SendGrid)
    # For now, log the submission
    print(f"\n--- New Contact Form Submission ---")
    print(f"Name: {name}")
    print(f"Email: {email}")
    print(f"Message: {message}")
    print(f"------------------------------------\n")

    return jsonify({"success": True, "message": "Message sent successfully!"})


@app.route("/cv")
def download_cv():
    """Serve the CV PDF if available."""
    from flask import send_from_directory
    import os
    cv_path = os.path.join(app.root_path, "static", "files")
    return send_from_directory(cv_path, "andiswa-mdluli-cv.pdf", as_attachment=True)


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
