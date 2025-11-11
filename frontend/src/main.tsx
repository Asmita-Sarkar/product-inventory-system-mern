import { Provider } from 'react-redux'
import { createRoot } from 'react-dom/client'
import { store } from './redux/store.tsx'
import './index.css'
import AppRoutes from './routes/index.tsx'
import { BrowserRouter } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/NavBar.tsx'


createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    {/* <App /> */}
    <BrowserRouter>
    <Navbar />
      <main style={{ padding: '20px', marginTop: '56px' }}>
        <AppRoutes />
      </main>
    </BrowserRouter>
  </Provider>,
)
