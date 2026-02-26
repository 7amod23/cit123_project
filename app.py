import json
import os
from functools import wraps
from flask import (
    Flask, render_template, request, redirect, url_for, flash, session
)

app = Flask(__name__)
app.secret_key = os.urandom(24)

DATA_DIR = os.path.dirname(os.path.abspath(__file__))
DOCTORS_FILE = os.path.join(DATA_DIR, "doctors.json")
PATIENTS_FILE = os.path.join(DATA_DIR, "patients.json")
APPOINTMENTS_FILE = os.path.join(DATA_DIR, "appointments.json")

ADMIN_USERNAME = "admin"
ADMIN_PASSWORD = "admin123"


# ---------------------------------------------------------------------------
# Data helpers
# ---------------------------------------------------------------------------

def _init_file(path, default):
    if not os.path.exists(path):
        with open(path, "w") as f:
            json.dump(default, f)


def load_data(path):
    _init_file(path, [])
    with open(path, "r") as f:
        return json.load(f)


def save_data(path, data):
    with open(path, "w") as f:
        json.dump(data, f, indent=4)


def next_id(records, offset=1):
    """Return max(id)+1 so IDs never collide even after deletions."""
    if not records:
        return offset
    return max(r["id"] for r in records) + 1


def next_appointment_id(appointments):
    if not appointments:
        return 500
    return max(a["appointment_id"] for a in appointments) + 1


# ---------------------------------------------------------------------------
# Auth decorators
# ---------------------------------------------------------------------------

def admin_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        if session.get("role") != "admin":
            flash("Please log in as admin to access that page.", "warning")
            return redirect(url_for("login"))
        return f(*args, **kwargs)
    return decorated


def patient_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        if session.get("role") != "patient":
            flash("Please log in as a patient to access that page.", "warning")
            return redirect(url_for("login"))
        return f(*args, **kwargs)
    return decorated


def login_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        if "role" not in session:
            flash("Please log in first.", "warning")
            return redirect(url_for("login"))
        return f(*args, **kwargs)
    return decorated


# ---------------------------------------------------------------------------
# Public routes
# ---------------------------------------------------------------------------

@app.route("/")
def index():
    if "role" in session:
        if session["role"] == "admin":
            return redirect(url_for("admin_dashboard"))
        return redirect(url_for("patient_dashboard"))
    return redirect(url_for("login"))


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        role = request.form.get("role")

        if role == "admin":
            username = request.form.get("username", "").strip()
            password = request.form.get("password", "")
            if username == ADMIN_USERNAME and password == ADMIN_PASSWORD:
                session["role"] = "admin"
                session["user_name"] = "Admin"
                flash("Admin login successful!", "success")
                return redirect(url_for("admin_dashboard"))
            flash("Invalid admin credentials.", "danger")

        elif role == "patient":
            patient_id = request.form.get("patient_id", "").strip()
            phone = request.form.get("phone", "").strip()
            patients = load_data(PATIENTS_FILE)
            patient = next(
                (p for p in patients
                 if str(p["id"]) == patient_id and p["phone"] == phone),
                None,
            )
            if patient:
                session["role"] = "patient"
                session["patient_id"] = patient["id"]
                session["user_name"] = patient["name"]
                flash(f"Welcome back, {patient['name']}!", "success")
                return redirect(url_for("patient_dashboard"))
            flash("Patient not found. Check your ID and phone number.", "danger")

    return render_template("login.html")


@app.route("/register", methods=["GET", "POST"])
def register():
    if request.method == "POST":
        name = request.form.get("name", "").strip()
        phone = request.form.get("phone", "").strip()
        gender = request.form.get("gender", "").strip()

        errors = []
        if not name or len(name) < 2:
            errors.append("Name must be at least 2 characters.")
        if not phone or len(phone) < 4:
            errors.append("Please enter a valid phone number.")
        if gender not in ("Male", "Female"):
            errors.append("Please select a valid gender.")

        if errors:
            for e in errors:
                flash(e, "danger")
            return render_template("register.html", name=name, phone=phone, gender=gender)

        patients = load_data(PATIENTS_FILE)
        new_id = next_id(patients, offset=100)
        new_patient = {
            "id": new_id,
            "name": name,
            "phone": phone,
            "gender": gender,
        }
        patients.append(new_patient)
        save_data(PATIENTS_FILE, patients)

        session["role"] = "patient"
        session["patient_id"] = new_id
        session["user_name"] = name
        flash(f"Registration successful! Your Patient ID is {new_id}.", "success")
        return redirect(url_for("patient_dashboard"))

    return render_template("register.html")


@app.route("/logout")
def logout():
    session.clear()
    flash("You have been logged out.", "info")
    return redirect(url_for("login"))


# ---------------------------------------------------------------------------
# Admin routes
# ---------------------------------------------------------------------------

@app.route("/admin")
@admin_required
def admin_dashboard():
    doctors = load_data(DOCTORS_FILE)
    patients = load_data(PATIENTS_FILE)
    appointments = load_data(APPOINTMENTS_FILE)
    return render_template(
        "admin/dashboard.html",
        doctors=doctors,
        patients=patients,
        appointments=appointments,
    )


@app.route("/admin/doctors")
@admin_required
def admin_doctors():
    doctors = load_data(DOCTORS_FILE)
    return render_template("admin/doctors.html", doctors=doctors)


@app.route("/admin/doctors/add", methods=["GET", "POST"])
@admin_required
def admin_add_doctor():
    if request.method == "POST":
        name = request.form.get("name", "").strip()
        specialization = request.form.get("specialization", "").strip()
        slots_raw = request.form.get("slots", "").strip()

        errors = []
        if not name or len(name) < 2:
            errors.append("Doctor name must be at least 2 characters.")
        if not specialization:
            errors.append("Specialization is required.")
        if not slots_raw:
            errors.append("At least one time slot is required.")

        if errors:
            for e in errors:
                flash(e, "danger")
            return render_template(
                "admin/add_doctor.html",
                name=name, specialization=specialization, slots=slots_raw,
            )

        slots = [s.strip() for s in slots_raw.split(",") if s.strip()]
        doctors = load_data(DOCTORS_FILE)
        new_id = next_id(doctors)
        doctors.append({
            "id": new_id,
            "name": name,
            "specialization": specialization,
            "slots": slots,
        })
        save_data(DOCTORS_FILE, doctors)
        flash(f"Doctor {name} added successfully!", "success")
        return redirect(url_for("admin_doctors"))

    return render_template("admin/add_doctor.html")


@app.route("/admin/doctors/<int:doctor_id>/delete", methods=["POST"])
@admin_required
def admin_delete_doctor(doctor_id):
    doctors = load_data(DOCTORS_FILE)
    doctor = next((d for d in doctors if d["id"] == doctor_id), None)
    if not doctor:
        flash("Doctor not found.", "danger")
        return redirect(url_for("admin_doctors"))

    appointments = load_data(APPOINTMENTS_FILE)
    active = [a for a in appointments if a["doctor_id"] == doctor_id]
    if active:
        flash(
            f"Cannot delete Dr. {doctor['name']} — they have {len(active)} active appointment(s). Cancel them first.",
            "warning",
        )
        return redirect(url_for("admin_doctors"))

    doctors = [d for d in doctors if d["id"] != doctor_id]
    save_data(DOCTORS_FILE, doctors)
    flash(f"Doctor {doctor['name']} has been removed.", "success")
    return redirect(url_for("admin_doctors"))


@app.route("/admin/appointments")
@admin_required
def admin_appointments():
    appointments = load_data(APPOINTMENTS_FILE)
    doctors = load_data(DOCTORS_FILE)
    patients = load_data(PATIENTS_FILE)

    enriched = []
    for appt in appointments:
        doctor_name = next(
            (d["name"] for d in doctors if d["id"] == appt["doctor_id"]), "Unknown"
        )
        patient_name = next(
            (p["name"] for p in patients if p["id"] == appt["patient_id"]), "Unknown"
        )
        enriched.append({**appt, "doctor_name": doctor_name, "patient_name": patient_name})

    return render_template("admin/appointments.html", appointments=enriched)


@app.route("/admin/appointments/<int:appt_id>/cancel", methods=["POST"])
@admin_required
def admin_cancel_appointment(appt_id):
    appointments = load_data(APPOINTMENTS_FILE)
    appointment = next((a for a in appointments if a["appointment_id"] == appt_id), None)
    if not appointment:
        flash("Appointment not found.", "danger")
    else:
        appointments = [a for a in appointments if a["appointment_id"] != appt_id]
        save_data(APPOINTMENTS_FILE, appointments)
        flash(f"Appointment #{appt_id} cancelled successfully.", "success")
    return redirect(url_for("admin_appointments"))


@app.route("/admin/patients")
@admin_required
def admin_patients():
    patients = load_data(PATIENTS_FILE)
    return render_template("admin/patients.html", patients=patients)


# ---------------------------------------------------------------------------
# Patient routes
# ---------------------------------------------------------------------------

@app.route("/patient")
@patient_required
def patient_dashboard():
    patient_id = session["patient_id"]
    appointments = load_data(APPOINTMENTS_FILE)
    doctors = load_data(DOCTORS_FILE)
    my_appointments = []
    for appt in appointments:
        if appt["patient_id"] == patient_id:
            doctor_name = next(
                (d["name"] for d in doctors if d["id"] == appt["doctor_id"]), "Unknown"
            )
            doctor_spec = next(
                (d["specialization"] for d in doctors if d["id"] == appt["doctor_id"]), ""
            )
            my_appointments.append({
                **appt,
                "doctor_name": doctor_name,
                "doctor_specialization": doctor_spec,
            })
    return render_template(
        "patient/dashboard.html",
        appointments=my_appointments,
    )


@app.route("/patient/book", methods=["GET", "POST"])
@patient_required
def patient_book():
    doctors = load_data(DOCTORS_FILE)
    appointments = load_data(APPOINTMENTS_FILE)

    # Build available slots: exclude already-booked ones
    booked = {(a["doctor_id"], a["slot"]) for a in appointments}
    doctors_with_availability = []
    for doc in doctors:
        available = [s for s in doc["slots"] if (doc["id"], s) not in booked]
        if available:
            doctors_with_availability.append({**doc, "available_slots": available})

    if request.method == "POST":
        doctor_id = request.form.get("doctor_id", type=int)
        slot = request.form.get("slot", "").strip()
        patient_id = session["patient_id"]

        doctor = next((d for d in doctors if d["id"] == doctor_id), None)
        if not doctor:
            flash("Doctor not found.", "danger")
            return redirect(url_for("patient_book"))

        if slot not in doctor["slots"]:
            flash("Invalid slot selected.", "danger")
            return redirect(url_for("patient_book"))

        if (doctor_id, slot) in booked:
            flash("That slot is already booked. Please choose another.", "warning")
            return redirect(url_for("patient_book"))

        # Check if patient already has an appointment at same slot with same doctor
        if any(
            a["patient_id"] == patient_id and a["doctor_id"] == doctor_id
            for a in appointments
        ):
            flash("You already have an appointment with this doctor.", "warning")
            return redirect(url_for("patient_book"))

        new_id = next_appointment_id(appointments)
        appointments.append({
            "appointment_id": new_id,
            "patient_id": patient_id,
            "doctor_id": doctor_id,
            "slot": slot,
        })
        save_data(APPOINTMENTS_FILE, appointments)
        flash(f"Appointment booked successfully! (ID: #{new_id})", "success")
        return redirect(url_for("patient_dashboard"))

    return render_template("patient/book.html", doctors=doctors_with_availability)


@app.route("/patient/appointments/<int:appt_id>/cancel", methods=["POST"])
@patient_required
def patient_cancel_appointment(appt_id):
    appointments = load_data(APPOINTMENTS_FILE)
    patient_id = session["patient_id"]
    appointment = next(
        (a for a in appointments
         if a["appointment_id"] == appt_id and a["patient_id"] == patient_id),
        None,
    )
    if not appointment:
        flash("Appointment not found or you do not have permission to cancel it.", "danger")
    else:
        appointments = [a for a in appointments if a["appointment_id"] != appt_id]
        save_data(APPOINTMENTS_FILE, appointments)
        flash(f"Appointment #{appt_id} cancelled.", "success")
    return redirect(url_for("patient_dashboard"))


# ---------------------------------------------------------------------------

if __name__ == "__main__":
    _init_file(DOCTORS_FILE, [])
    _init_file(PATIENTS_FILE, [])
    _init_file(APPOINTMENTS_FILE, [])
    app.run(debug=True, host="0.0.0.0", port=5000)
