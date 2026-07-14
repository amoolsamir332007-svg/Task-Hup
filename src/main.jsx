import {createRoot}from 'react-dom/client'
import "./Theme.css";
import "./index.css";
import App from "./App";
import { AuthProvider } from './Context/AuthContext.jsx' 
import { ThemeProvider } from './Context/ThemeContext.jsx'

createRoot(document.getElementById('root')).render(
    <AuthProvider>
     <ThemeProvider>
        <App />
   </ThemeProvider>
    </AuthProvider>

)
