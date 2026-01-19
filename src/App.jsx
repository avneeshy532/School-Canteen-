import { BrowserRouter, Routes, Route } from "react-router-dom";
import Snacks from "./pages/Snacks";
import Students from "./pages/Students";
import StudentDetail from "./pages/StudentDetail";
import CreateStudent from "./pages/CreateStudent";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="container mt-5 pt-4">
        <Routes>
          <Route path="/" element={<Snacks />} />
          <Route path="/students" element={<Students />} />
          <Route path="/students/:id" element={<StudentDetail />} />
          <Route path="/create-student" element={<CreateStudent />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}





