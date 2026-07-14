import AppRoutes from './Routes/AppRoutes'; 
import { BrowserRouter } from 'react-router-dom';
import Navbar from './Component/Navbar/Navbar';

import './App.css';

function App() {
  return (
    <BrowserRouter>
            <Navbar />

    <AppRoutes/>
    </BrowserRouter>
        
      
  );
}

export default App;