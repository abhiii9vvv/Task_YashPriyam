import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

console.log(`
   ╔════════════════════════════════════════╗
   ║  Built by Abhinav Tiwary               ║
   ║  Internship Project 2026               ║
   ║  GitHub: github.com/abhiii9vvv         ║
   ╚════════════════════════════════════════╝
`);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
