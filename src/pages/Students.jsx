import { useCanteen } from "../context/CanteenContext";
import StudentCard from "../components/StudentCard";

export default function Students() {
  const { students } = useCanteen();

  return (
    <div className="container py-5">

      {/* Header Section */}
      <div className="row justify-content-center mb-4">
        <div className="col-8 text-center">
          <h1 className="fw-bold mb-2">Students</h1>
          <p className="text-muted mb-0">
            Manage students and track their canteen spending
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="row justify-content-center mb-4">
        <div className="col-lg-12">
          <hr />
        </div>
      </div>

      {/* Cards Grid */}
      <div className="row justify-content-center">
        {students.length > 0 ? (
          students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
            />
          ))
        ) : (
          <div className="col-12 text-center py-5">
            <h5 className="text-muted">No students found</h5>
          </div>
        )}
      </div>

    </div>
  );
}



