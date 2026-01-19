import { useState } from "react";
import { useCanteen } from "../context/CanteenContext";

export default function OrderModal({ snack, close }) {
  const { students, placeOrder } = useCanteen();

  const [studentId, setStudentId] = useState("");
  const [qty, setQty] = useState(1);

  const handleSubmit = () => {
    if (!studentId) return;

    placeOrder(Number(studentId), snack, qty);
    close();
  };

  return (
    <>
      {/* Backdrop */}
      <div className="modal fade show d-block" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">

            {/* Header */}
            <div className="modal-header">
              <h5 className="modal-title">
                Order {snack.name}
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={close}
              ></button>
            </div>

            {/* Body */}
            <div className="modal-body">

              {/* Student Select */}
              <div className="mb-3">
                <label className="form-label">Select Student</label>
                <select
                  className="form-select"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                >
                  <option value="">-- Select --</option>
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Quantity */}
              <div className="mb-3">
                <label className="form-label">Quantity</label>
                <input
                  type="number"
                  className="form-control"
                  min="1"
                  max="5"
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                />
              </div>

              {/* Price Preview */}
              <p className="fw-semibold">
                Total: ₹{snack.price * qty}
              </p>

            </div>

            {/* Footer */}
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={close}>
                Cancel
              </button>
              <button
                className="btn btn-primary"
                disabled={!studentId}
                onClick={handleSubmit}
              >
                Place Order
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Manual backdrop */}
      <div className="modal-backdrop fade show"></div>
    </>
  );
}




