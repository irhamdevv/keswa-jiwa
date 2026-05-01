import { useNavigate } from "react-router-dom"
import { useState } from "react"
import AppLayout from "../layout/AppLayout"
import Card from "../components/Card"
import { HeartPulse, CalendarCheck, AlertTriangle, User, Menu } from "lucide-react"
import { Helmet } from "react-helmet"
import logoKeswa from "../assets/img/logo-keswa.avif";

export default function Home() {
  const navigate = useNavigate()
  const [openMenu, setOpenMenu] = useState(false);
  const user = JSON.parse(sessionStorage.getItem("user"));

  return (
    <AppLayout>
      <Helmet>
        <link
          href="https://fonts.googleapis.com/css2?family=Exo:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Helmet>

      <div className="space-y-5 pt-2 font-['Exo']">
        <center>
          <img src={logoKeswa} width={200} />
        </center>

        {/* Header User */}
        <div className="flex items-center justify-between bg-white shadow-md rounded-xl p-4">
          <div className="flex items-center gap-3">

            {/* Avatar */}
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <User className="text-green-600" size={22} />
            </div>


            <div>
              <p className="text-sm text-gray-500">Selamat datang,</p>
              <p className="font-semibold text-green-700">{user?.name || "User"}</p>
              <p className="text-xs text-gray-500">{user?.whatsapp || "-"}</p>
            </div>
          </div>

          <div className="relative group">
            <button
              onClick={() => setOpenMenu(!openMenu)}
              className="bg-green-100 text-green-700 px-3 py-2 rounded-lg text-sm active:scale-95">
              <Menu size={20} />
            </button>

            {openMenu && (
              <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-lg transition duration-200">
                <button className="w-full text-left px-4 py-2 text-sm hover:bg-green-50">
                  Pengaturan
                </button>
                <a href="/keswa/Login">
                  <button className="w-full text-left px-4 py-2 text-sm hover:bg-red-50 text-red-600">
                    Keluar
                  </button>
                </a>
              </div>
            )}
          </div>
        </div>

        <Card
          className="border-0 bg-gradient-to-r from-green-400 to-emerald-400  shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          onClick={() => navigate("/SkriningMandiriNonEmergency")}
        >
          <div className="flex items-center gap-3">
            <HeartPulse className="" size={22} />
            <h2 className="text-lg font-semibold ">
              Skrining Mandiri
            </h2>
          </div>
          <p className="text-sm /90 mt-1">
            Bantuan darurat krisis psikologis
          </p>
        </Card>

        <Card
          className="border-0 bg-gradient-to-r from-green-400 to-emerald-400  shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          onClick={() => navigate("/JadwalKonseling")}
        >
          <div className="flex items-center gap-3">
            <CalendarCheck className="" size={22} />
            <h2 className="text-lg font-semibold ">
              Atur Jadwal Konseling
            </h2>
          </div>
          <p className="text-sm /90 mt-1">
            Konsultasi online dengan profesional
          </p>
        </Card>
        <Card
          className="border-0 bg-gradient-to-r from-green-400 to-emerald-400  shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          onClick={() => navigate("/SkriningEmergency")}
        >
          <div className="flex items-center gap-3">
            <AlertTriangle className="" size={22} />
            <h2 className="text-lg font-semibold ">
              Skrining Emergency
            </h2>
          </div>
          <p className="text-sm /90 mt-1">
            Konsultasi online dengan profesional
          </p>
        </Card>

      </div>

    </AppLayout>
  )
}