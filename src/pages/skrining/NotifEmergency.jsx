import React from "react";
import { Helmet } from "react-helmet";
import { AlertTriangle, PhoneCall } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

function NotifEmergency() {
  const location = useLocation();
  const navigate = useNavigate();

  // Expecting form data sent via navigate("/emergency", { state: form })
  const form = location.state || {};

  //   const isEmergency = Object.values(form).some((val) => val === "Ya");
  const isEmergency = true;

  if (!isEmergency) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
        <div className="bg-white rounded-3xl shadow-lg p-8 text-center max-w-md">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Tidak Termasuk Emergency
          </h2>
          <p className="text-gray-600 mb-6">
            Berdasarkan jawaban Anda, saat ini tidak terdeteksi kondisi emergency.
          </p>
          <button
            onClick={() => navigate(-1)}
            className="bg-blue-600 text-white px-6 py-3 rounded-2xl shadow">
            Kembali
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-red-50 p-6"
      style={{ fontFamily: "'Source Sans 3', sans-serif" }}
    >
      <Helmet>
        <link
          href="https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Helmet>
      <div className="bg-white rounded-3xl shadow-2xl p-8 text-center max-w-md border border-red-100">
        <div className="flex justify-center mb-4">
          <div className="bg-red-100 p-5 rounded-full shadow-inner">
            <AlertTriangle className="text-red-600" size={40} />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-red-600 mb-4">
          KATEGORI EMERGENCY
        </h2>

        <p className="text-gray-700 mb-6 leading-relaxed">
          Berdasarkan hasil skrining, kondisi Anda termasuk kategori risiko tinggi dan
          memerlukan penanganan segera. Silakan gunakan tombol darurat di bawah ini
          untuk mendapatkan bantuan secepat mungkin.
        </p>

        <div className="h-2" />

        {/* Panic Button */}
        <div className="mt-8 flex flex-col items-center">


          <button
            onMouseDown={(e) => {
              e.currentTarget.timer = setTimeout(() => {
                window.location.href = "/MenungguPsc119";
              }, 3000);
            }}
            onMouseUp={(e) => clearTimeout(e.currentTarget.timer)}
            onMouseLeave={(e) => clearTimeout(e.currentTarget.timer)}
            onTouchStart={(e) => {
              e.currentTarget.timer = setTimeout(() => {
                window.location.href = "/MenungguPsc119";
              }, 3000);
            }}
            onTouchEnd={(e) => clearTimeout(e.currentTarget.timer)}
            className="w-36 h-36   from-red-500 to-red-700  rounded-full flex flex-col items-center justify-center text-xl font-semibold shadow-lg active:scale-95 transition-all duration-200 ring-4 ring-red-200"
          >
            <PhoneCall className="mb-1" size={28} />
            <span className="text-sm font-normal tracking-wide">
              EMERGENCY
            </span>
            <span className="text-2xl font-bold">
              119
            </span>
          </button>
        </div>
        <p className="text-xs text-gray-500 mb-3 mt-2">
          Tahan tombol selama 3 detik<br/>untuk menghubungi layanan darurat
        </p>
        {/* Bottom Action */}
        <div className="mt-10 pt-6 border-t border-gray-200">
          <button
            onClick={() => navigate("/")}
            className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-medium shadow-sm hover:bg-gray-200 transition"
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotifEmergency;
