import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home.jsx';
import Upload from './components/Upload.jsx';
import Result from './components/Result.jsx';
import Admin from './components/Admin.jsx';
import GoogleCallback from './components/GoogleCallback.jsx';
import MicrosoftCallback from './components/MicrosoftCallback.jsx';
import LinkedInCallback from './components/LinkedInCallback.jsx';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/result" element={<Result />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/auth/google/callback" element={<GoogleCallback />} />
        <Route path="/auth/microsoft/callback" element={<MicrosoftCallback />} />
        <Route path="/auth/linkedin/callback" element={<LinkedInCallback />} />
      </Routes>
    </Router>
  );
}

export default App;
