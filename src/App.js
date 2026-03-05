import './App.css';
/*import 'bootstrap/dist/css/bootstrap.min.css';*/
import LoginEx1 from './LoginEx1';
import HomePage from './HomePage';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CrudApp from './CrudApp.';

function App() {
  return (
    
    <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<LoginEx1 />} />
        <Route path="/home" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
