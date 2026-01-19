import { useState } from "react";
import { useCanteen } from "../context/CanteenContext";

export default function CreateStudent() {
  const [name, setName] = useState("");
  const { createStudent } = useCanteen();

  const submit = () => {
    if (!name.trim()) return;

    createStudent(name);
    setName("");
    alert("Student created successfully");
  };

  return (
    <div className="container py-5">
      <div className="justify-content-center">
        {/* <div className="col-lg-5 col-md-7 col-sm-12"> */}

          {/* Card */}
          <div className="card shadow-sm border-0">
            <div className="card-header bg-light fw-semibold text-center">
              Create Student
            </div>

            <div className="card-body">

              {/* Input */}
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Student Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter student name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              {/* Button */}
              <div className="d-grid">
                <button
                  className="btn btn-primary"
                  onClick={submit}
                  disabled={!name.trim()}
                >
                  Create Student
                </button>
              </div>

            </div>
          </div>

        {/* </div> */}
      </div>
    </div>
  );
}



