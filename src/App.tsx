import NavBar from "@/components/NavBar";
import { Navigate, Route, Routes } from "react-router";
import SimplePerceptron from "@/pages/SimplePerceptron";

function App() {
  return (
    <div className="flex h-screen">
      <aside><NavBar /></aside>

      <main className="flex min-h-0 flex-1 flex-col overflow-auto pt-5">
        <Routes>
          <Route path="/simple-perceptron" element={<SimplePerceptron />} />
          <Route path="*" element={<Navigate to="/simple-perceptron" replace />} />
        </Routes>
      </main>

    </div>
  );
}

export default App;