import { useParams } from "react-router-dom";
import { useCanteen } from "../context/CanteenContext";

export default function StudentDetail() {
  const { id } = useParams();
  const { students } = useCanteen();

  const student = students.find(s => s.id === Number(id));

  if (!student) {
    return (
      <div className="container py-5 text-center">
        <h5 className="text-muted">Student not found</h5>
      </div>
    );
  }

  return (
    <div className="container  py-5">
      <div className="justify-content-center">
        

          {/* MAIN CARD */}
          <div className="card shadow-sm border-0 text-center">

            {/* Header */}
            <div className="card-header bg-light fw-semibold">
              Student Details
            </div>

            {/* Body */}
            <div className="card-body">

              <h3 className="fw-bold mb-2">
                {student.name}
              </h3>

              <p className="text-muted mb-2">
                Referral Code: <strong>{student.referralCode}</strong>
              </p>

              <h4 className="text-success fw-bold mb-4">
                Total Spent: ₹{student.totalSpent}
              </h4>

              <hr />

              {/* Orders */}
              <h5 className="fw-semibold mb-3">
                Order History
              </h5>

              {student.orders.length > 0 ? (
                <div className="text-start">
                  {student.orders.map((o, i) => (
                    <div
                      key={i}
                      className="d-flex justify-content-between border-bottom py-2"
                    >
                      <span>
                        {o.name} × {o.qty}
                      </span>
                      <strong>₹{o.amount}</strong>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted">
                  No orders placed yet
                </p>
              )}

            </div>
          </div>

      </div>
    </div>
  );
}




