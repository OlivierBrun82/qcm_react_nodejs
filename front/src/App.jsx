import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import QCM from './components/QCM';
import QCM2 from './components/QCM2';
import QCM3 from './components/QCM3';
import Page404 from './components/Page404';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Navigate to="/question/1" replace />} />
          <Route path="/question/1" element={<QCM />} />
          <Route path="/question/2" element={<QCM2 />} />
          <Route path="/question/3" element={<QCM3 />} />
          <Route path="/404" element={<Page404 />} />
          <Route path="*" element={<Page404 />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
