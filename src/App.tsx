import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import SideBar from './components/SideBar';
import SampleProblem1 from './constants/SampleProblem1';
import ProblemDescription from './pages/Description/ProblemDescription';
import ProblemList from './pages/ProblemList/ProblemList';

function App() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const markdownText = SampleProblem1.problemStatement;

  return (
    <div className="drawer h-[100vh] overflow-hidden">
      <input
        id="my-drawer"
        type="checkbox"
        className="drawer-toggle"
        checked={isDrawerOpen}
        onChange={(event) => setIsDrawerOpen(event.currentTarget.checked)}
      />

      <div className="drawer-content min-h-0">
        <Navbar
          isDrawerOpen={isDrawerOpen}
          onDrawerToggle={() => setIsDrawerOpen((isOpen) => !isOpen)}
        />
        <main className="h-[calc(100vh-55px)] overflow-hidden">
          <Routes>
            <Route path="/" element={<Navigate to="/problems/list" replace />} />
            <Route path="/problems/list" element={<ProblemList />} />
            <Route
              path="/problem"
              element={<ProblemDescription descriptionText={markdownText} />}
            />
            <Route path="*" element={<Navigate to="/problems/list" replace />} />
          </Routes>
        </main>
      </div>

      <SideBar onNavigate={() => setIsDrawerOpen(false)} />
    </div>
  );
}

export default App;
