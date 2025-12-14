import os
from flask import Flask, render_template, request, flash, redirect, url_for
from flask_mail import Mail, Message
from dotenv import load_dotenv
import json

load_dotenv()  # load environment variables

app = Flask(__name__)
app.secret_key = os.getenv("SECRET_KEY", "supersecretkey")

# --- MAIL CONFIGURATION ---
app.config["MAIL_SERVER"] = os.getenv("MAIL_SERVER")
app.config["MAIL_PORT"] = int(os.getenv("MAIL_PORT", 587))
app.config["MAIL_USE_TLS"] = os.getenv("MAIL_USE_TLS") == "True"
app.config["MAIL_USE_SSL"] = os.getenv("MAIL_USE_SSL") == "True"
app.config["MAIL_USERNAME"] = os.getenv("MAIL_USERNAME")
app.config["MAIL_PASSWORD"] = os.getenv("MAIL_PASSWORD")
app.config["MAIL_DEFAULT_SENDER"] = os.getenv("MAIL_DEFAULT_SENDER")

mail = Mail(app)

# --- DB FILE HANDLING ---
DB_FILE = "arixaidb.json"

if not os.path.exists(DB_FILE):
    with open(DB_FILE, "w") as f:
        json.dump({
            "company": {
                "name": "ArixAI",
                "email": os.getenv("MAIL_DEFAULT_SENDER"),
                "phone": "",
                "address": ""
            },
            "works": [],
            "admin": {"username": "r@g.c", "password": "r"}
        }, f, indent=4)

def load_db():
    with open(DB_FILE) as f:
        return json.load(f)

def save_db(data):
    with open(DB_FILE, "w") as f:
        json.dump(data, f, indent=4)

@app.route("/")
def index():
    db = load_db()
    return render_template("index.html", company=db["company"], works=db["works"])

@app.route("/contact", methods=["GET", "POST"])
def contact():
    db = load_db()

    if request.method == "POST":
        name = request.form.get("name")
        email = request.form.get("email")
        message_text = request.form.get("message")

        try:
            msg = Message(
                subject=f"New Contact from {name}",
                recipients=[db["company"]["email"]]
            )
            msg.body = f"Name: {name}\nEmail: {email}\n\nMessage:\n{message_text}"
            mail.send(msg)
            flash("Message sent successfully! Thank you!", "success")
        except Exception as e:
            print("Email send error:", e)
            flash("Oops! Failed to send email. Try again later.", "error")

        return redirect(url_for("contact"))

    return render_template("contact.html", company=db["company"])


@app.route("/adminLogion", methods=["GET","POST"])
def adminLogion():
    db = load_db()
    msg = ""
    if request.method == "POST":
        if (request.form["username"] == db["admin"]["username"]
            and request.form["password"] == db["admin"]["password"]):
            return redirect("/adminPanel")
        msg = "Invalid credentials"
    return render_template("admin.html", message=msg)

@app.route("/adminPanel", methods=["GET","POST"])
def adminPanel():
    db = load_db()
    if request.method == "POST":
        db["works"].append({
            "title": request.form["title"],
            "link": request.form["link"],
            "description": request.form["description"]
        })
        save_db(db)
        return redirect("/")
    return render_template("admin_panel.html", works=db["works"])


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=1000, debug=False)
