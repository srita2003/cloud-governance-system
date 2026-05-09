from flask import Flask, request, jsonify, Response
from flask_cors import CORS
import csv
import io

from models import db, ResourceRequest
from config import Config
from utils import calculate_cost, is_expired

app = Flask(__name__)
app.config.from_object(Config)

CORS(app)
db.init_app(app)

with app.app_context():
    db.create_all()


# ---------------- CREATE REQUEST ----------------
@app.route("/api/requests", methods=["POST"])
def create_request():
    data = request.json

    required_fields = [
        "requester_name",
        "department",
        "resource_type",
        "purpose",
        "expected_duration",
        "estimated_usage",
        "access_requirement",
        "owner"
    ]

    for field in required_fields:
        if field not in data or str(data[field]).strip() == "":
            return jsonify({"error": f"{field} is required"}), 400

    if int(data["expected_duration"]) <= 0:
        return jsonify({"error": "Duration must be greater than 0"}), 400

    req = ResourceRequest(
        requester_name=data["requester_name"],
        department=data["department"],
        resource_type=data["resource_type"],
        purpose=data["purpose"],
        environment=data.get("environment", "Dev"),
        expected_duration=int(data["expected_duration"]),
        estimated_usage=data["estimated_usage"],
        access_requirement=data["access_requirement"],
        owner=data["owner"],
        cost_category=calculate_cost(
            data["resource_type"],
            data["estimated_usage"]
        ),
        status="Submitted"
    )

    db.session.add(req)
    db.session.commit()

    return jsonify({"message": "Request created successfully"}), 201


# ---------------- GET REQUESTS ----------------
@app.route("/api/requests", methods=["GET"])
def get_requests():
    reqs = ResourceRequest.query.all()

    return jsonify([
        {
            "id": r.id,
            "requester_name": r.requester_name,
            "department": r.department,
            "resource_type": r.resource_type,
            "purpose": r.purpose,
            "environment": r.environment,
            "owner": r.owner,
            "status": r.status,
            "cost_category": r.cost_category,
            "reviewer_notes": r.reviewer_notes
        }
        for r in reqs
    ])


# ---------------- STATUS UPDATE ----------------
@app.route("/api/requests/<int:req_id>/status", methods=["PUT"])
def update_status(req_id):
    req = ResourceRequest.query.get(req_id)

    if not req:
        return jsonify({"error": "Request not found"}), 404

    data = request.json

    valid_statuses = [
        "Submitted",
        "Under Review",
        "Approved",
        "Rejected",
        "Active",
        "Expired",
        "Closed"
    ]

    if data["status"] not in valid_statuses:
        return jsonify({"error": "Invalid status"}), 400

    req.status = data["status"]
    req.reviewer_notes = data.get("reviewer_notes", "")

    db.session.commit()

    return jsonify({"message": "Status updated"})


# ---------------- EXPIRE CHECK ----------------
@app.route("/api/expire-check", methods=["POST"])
def expire_check():
    reqs = ResourceRequest.query.all()

    updated = 0

    for r in reqs:
        if is_expired(r.created_at, r.expected_duration) and r.status != "Closed":
            r.status = "Expired"
            updated += 1

    db.session.commit()

    return jsonify({"message": f"{updated} requests marked expired"})


# ---------------- EXPORT CSV ----------------
@app.route("/api/export/csv", methods=["GET"])
def export_csv():
    output = io.StringIO()
    writer = csv.writer(output)

    writer.writerow([
        "ID", "Requester", "Department", "Resource",
        "Owner", "Environment", "Status", "Cost", "Notes"
    ])

    for r in ResourceRequest.query.all():
        writer.writerow([
            r.id,
            r.requester_name,
            r.department,
            r.resource_type,
            r.owner,
            r.environment,
            r.status,
            r.cost_category,
            r.reviewer_notes
        ])

    return Response(
        output.getvalue(),
        mimetype="text/csv",
        headers={"Content-Disposition": "attachment;filename=requests.csv"}
    )


# ---------------- EXPORT JSON ----------------
@app.route("/api/export/json", methods=["GET"])
def export_json():
    reqs = ResourceRequest.query.all()

    return jsonify([
        {
            "id": r.id,
            "requester": r.requester_name,
            "department": r.department,
            "resource": r.resource_type,
            "owner": r.owner,
            "environment": r.environment,
            "status": r.status,
            "cost": r.cost_category,
            "notes": r.reviewer_notes
        }
        for r in reqs
    ])


# ---------------- SUMMARY ----------------
@app.route("/api/summary", methods=["GET"])
def summary():
    reqs = ResourceRequest.query.all()

    return jsonify({
        "total": len(reqs),
        "approved": len([r for r in reqs if r.status == "Approved"]),
        "rejected": len([r for r in reqs if r.status == "Rejected"]),
        "active": len([r for r in reqs if r.status == "Active"]),
        "expired": len([r for r in reqs if r.status == "Expired"]),
        "high_cost": len([r for r in reqs if r.cost_category == "High"])
    })


# ---------------- HEALTH ----------------
@app.route("/")
def home():
    return jsonify({"status": "Backend Running"})


if __name__ == "__main__":
    app.run(debug=True)