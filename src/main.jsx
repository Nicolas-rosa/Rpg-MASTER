import { ViteReactSSG } from 'vite-react-ssg'
import './index.css'
import App from './App.jsx'
import Home from './pages/Home'
import Info from './pages/Info'
import Criar from './pages/Criar'
import Contact from './pages/Contact'
import PrivacyPolicy from './pages/PrivacyPolicy'

export const createRoot = ViteReactSSG(
  {
    routes: [
      {
        path: '/',
        element: <App />,
        children: [
          { index: true, element: <Home /> },
          { path: 'Info', element: <Info /> },
          { path: 'Criar', element: <Criar /> },
          { path: 'Contact', element: <Contact /> },
          { path: 'privacy-policy', element: <PrivacyPolicy /> },
        ],
      },
    ],
  },
)
