import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import GoogleClone from './Component/GoogleHomepage';
import GoogleSearchUI from './Component/GoogleSearchUI';
import BusinessListingForm from './Component/BusinessListingForm ';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Example Home Route */}
        <Route path="/" element={<GoogleClone />} />
        <Route path="/Search" element={<GoogleSearchUI />} />
        <Route path="/create" element={<BusinessListingForm />} />

        {/* Redirect unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Toast Container */}
      <ToastContainer />
    </BrowserRouter>
  );
}

export default App;
