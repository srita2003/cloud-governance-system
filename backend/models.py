from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class ResourceRequest(db.Model):
    __tablename__ = "resource_requests"

    id = db.Column(db.Integer, primary_key=True)

    requester_name = db.Column(db.String(100), nullable=False)
    department = db.Column(db.String(100), nullable=False)

    resource_type = db.Column(db.String(50), nullable=False)
    purpose = db.Column(db.Text, nullable=False)

    environment = db.Column(db.String(50), default="Dev")
    expected_duration = db.Column(db.Integer, nullable=False)
    estimated_usage = db.Column(db.String(50))
    access_requirement = db.Column(db.String(100))

    # ✅ REQUIRED FEATURES
    owner = db.Column(db.String(100), nullable=False)

    cost_category = db.Column(db.String(20))
    status = db.Column(db.String(20), default="Submitted")

    reviewer_notes = db.Column(db.Text, default="")

    created_at = db.Column(db.DateTime, default=datetime.utcnow)