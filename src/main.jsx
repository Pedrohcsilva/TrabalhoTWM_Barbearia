// Importa o React para usar JSX e componentes
import React from 'react'
// Importa o ReactDOM para renderizar o app na página
import ReactDOM from 'react-dom/client'
// Importa o componente principal da aplicação
import App from './App.jsx'

// Importa os estilos do Bootstrap para usar componentes visuais prontos
import 'bootstrap/dist/css/bootstrap.min.css';

// Renderiza o componente App dentro da div com id 'root' no HTML
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)