import { Link } from "react-router-dom";

export default function StudentCard({ student }) {
  return (
    <div className="col-lg-4 col-md-6 col-sm-12 d-flex justify-content-center mb-4">
      <div
        className="card shadow-sm border-0 text-center w-100"
        style={{ maxWidth: "22rem" }}
      >
        {/* Header */}
        <div className="card-header bg-light fw-semibold fs-5">
          {student.name}
        </div>

        {/* Body */}
        <div className="card-body d-flex flex-column">

          <div className="mb-3">
            <div className="fw-semibold">Referral Code</div>
            <div className="text-muted">
              {student.referralCode}
            </div>
          </div>

          <div className="mb-4">
            <div className="fw-semibold">Total Spent</div>
            <div className="fs-4 fw-bold text-success">
              ₹{student.totalSpent}
            </div>
          </div>

          <Link
            to={`/students/${student.id}`}
            className="btn btn-outline-primary mt-auto"
          >
            View Details
          </Link>

        </div>
      </div>
    </div>
  );
}

