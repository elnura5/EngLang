import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import MainLayout from './Layout/MainLayout'
import Login from './Pages/Login'
import Register from './Pages/Register'
import Home from './Pages/Home'
import MainProvider from './Context/MainProvider'
// import DashboardLayout from './Layout/DashboardLayout'
// import DashboardHome from './Pages/Dashboard/DashboardHome'
// import Discover from './Pages/Dashboard/Discover'




function App() {
  return (
    <MainProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            {/* <Route path="*" element={<NoPage />} /> */}
          </Route>

{/* 
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardHome />} />
            <Route path="discover" element={<Discover />} />
           
          </Route> */}
        </Routes>
      </BrowserRouter>

    </MainProvider>
  )
}

export default App
