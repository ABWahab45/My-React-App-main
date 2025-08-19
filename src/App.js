import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-toastify/dist/ReactToastify.css'; // Add this import
import { ToastContainer } from 'react-toastify'; // Add this import
import Dashboard from './pages/Dashboard';
import Header from './components/Header';
import SideBar from './components/SideBar';
import { createContext, useEffect, useState } from 'react';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import ProductPage from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import ProductUpload from './pages/ProductUpload';
import GenerateLicense from './pages/GenerateLicense';
import RegisteredUser from './pages/RegisteredUser';
import ProjectSetting from './pages/ProjectSetting/index';

const MyContext = createContext();

function App() {
  const [isToggleSidebar, setIsToggleSidebar] = useState(false);
  const [isLogin, setIsLogin] = useState(false)
  const [isHideSidebarAndHeader, setIsHideSidebarAndHeader] = useState(false)
  const [themeMode, setThemeMode] = useState(true);

  useEffect(() => {
    if (themeMode === true) {
      document.body.classList.remove('dark');
      document.body.classList.add('light');
      localStorage.setItem('themeMode', 'light');
    } else {
      document.body.classList.remove('light');
      document.body.classList.add('dark');
      localStorage.setItem('themeMode', 'dark');
    }
  }, [themeMode]);

  const values = {
    isToggleSidebar,
    setIsToggleSidebar,
    isLogin,
    setIsLogin,
    setIsHideSidebarAndHeader,
    isHideSidebarAndHeader,
    themeMode,
    setThemeMode
  }

  const isAuthenticated = () => {
    return Boolean(localStorage.getItem('currentUser'));
  };

  const RequireAuth = ({ children }) => {
    return isAuthenticated() ? children : <Navigate to="/login" replace />;
  };

  const GuestOnly = ({ children }) => {
    return isAuthenticated() ? <Navigate to="/dashboard" replace /> : children;
  };

  return (
    <BrowserRouter>
      <MyContext.Provider value={values}>
        {
          isHideSidebarAndHeader !== true &&
          <Header />
        }
        <div className='main d-flex'>
          {
            isHideSidebarAndHeader !== true &&
            <div className={`sidebarWrapper ${isToggleSidebar === true ? 'toggle' : ''}`}>
              <SideBar />
            </div>
          }

          <div className={`content ${isHideSidebarAndHeader === true && 'full'} ${isToggleSidebar === true ? 'toggle' : ''}`}>
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />

              <Route path="/login" element={<GuestOnly><Login /></GuestOnly>} />
              <Route path="/signup" element={<GuestOnly><SignUp /></GuestOnly>} />

              <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
              <Route path="/products" element={<RequireAuth><ProductPage /></RequireAuth>} />
              <Route path="/products/:id" element={<RequireAuth><ProductDetails /></RequireAuth>} />
              <Route path="/product/upload" element={<RequireAuth><ProductUpload /></RequireAuth>} />
              <Route path="/generatelicense" element={<RequireAuth><GenerateLicense /></RequireAuth>} />
              <Route path="/register" element={<RequireAuth><RegisteredUser /></RequireAuth>} />
              <Route path="/project" element={<RequireAuth><ProjectSetting /></RequireAuth>} />
            </Routes>
          </div>
        </div>

        {/* Add ToastContainer with custom styling */}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          toastStyle={{
            fontSize: '14px',
            borderRadius: '8px'
          }}
        />
      </MyContext.Provider>
    </BrowserRouter>
  );
}

export { MyContext };
export default App;
