import { createBrowserRouter } from "react-router-dom"
import Home from "../pages/Home"
import SuicideCare from "../pages/SuicideCare"
import Telemedicine from "../pages/Telemedicine"
import SkriningEmergency from "../pages/skrining/SkriningEmergency.jsx"
import NotifEmergency from "../pages/skrining/NotifEmergency.jsx"
import MenungguPsc119 from "../pages/skrining/psc119/MenungguPsc119.jsx"
import JadwalKonseling from "../pages/jadwal-konseling/JadwalKonseling.jsx"
import SkriningMandiriNonEmergency from "../pages/skrining-mandiri/SkriningMandiriNonEmergency.jsx"
import HasilScriningMandiri from "../pages/skrining-mandiri/HasilScriningMandiri.jsx"
import MonitoringEmergnecy from "../pages/maps/MonitoringEmergnecy.jsx"
import Register from "../pages/auth/Register.jsx"
import Login from "../pages/auth/Login.jsx"
import BookingKonseling from "../pages/jadwal-konseling/BokingKonseling.jsx"

export const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/suicide-care", element: <SuicideCare /> },
  { path: "/telemedicine", element: <Telemedicine /> },
  { path: "/SkriningEmergency", element: <SkriningEmergency /> },
  { path: "/NotifEmergency", element: <NotifEmergency /> },
  { path: "/MenungguPsc119", element: <MenungguPsc119 /> },
  { path: "/JadwalKonseling", element: <JadwalKonseling /> },
  { path: "/SkriningMandiriNonEmergency", element: <SkriningMandiriNonEmergency /> },
  { path: "/HasilScriningMandiri", element: <HasilScriningMandiri /> },
  { path: "/MonitoringEmergnecy", element: <MonitoringEmergnecy /> },
  { path: "/Register", element: <Register /> },
  { path: "/Login", element: <Login /> },
  { path: "/BokingKonseling", element: <BookingKonseling /> },
],
  { basename: "/keswa", }
)