import React, { useEffect, useState } from "react";
import { PhoneCall, Clock, User } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

function MenungguPsc119() {
  const location = useLocation();
  const navigate = useNavigate();

  // Expecting data from navigate("/menunggu-psc", { state: { nama, hp, gender } })
  const { nama = "Donal Trump", hp = "+1854-4400-2801", gender = "L" } = location.state || {};

  const [timeLeft, setTimeLeft] = useState(30);
  const [editingField, setEditingField] = useState(null);
  const [patientData, setPatientData] = useState({ nama, hp, gender });

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  const percentage = (timeLeft / 30) * 100;

  return (
    <div className="min-h-screen bg-red-50 flex justify-center items-center p-6 font-exo">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 border border-red-200">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="bg-red-100 p-4 rounded-full mb-4">
            <PhoneCall className="text-red-600" size={40} />
          </div>
          <h2 className="text-2xl font-bold text-red-600">
            Menghubungi PSC 119
          </h2>
          <p className="text-gray-600 mt-2">
            Mohon tetap tenang. Petugas akan segera menghubungi Anda.
          </p>
        </div>

        {/* Countdown */}
        <div className="flex flex-col items-center justify-center mb-6">
          <div className="relative w-40 h-40 mb-4">
            <svg className="w-40 h-40 -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="#e5e7eb"
                strokeWidth="12"
                fill="transparent"
              />
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="#ef4444"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 70}
                strokeDashoffset={
                  2 * Math.PI * 70 -
                  (timeLeft / 30) * (2 * Math.PI * 70)
                }
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-red-600">
                {timeLeft}
              </span>
              <span className="text-sm text-gray-500">detik</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-gray-700">
            <Clock size={18} />
            Estimasi waktu tunggu
          </div>
        </div>

        {/* Identitas Pasien */}
        <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200">
          <div className="flex items-center gap-2 mb-3">
            <User size={18} className="text-gray-600" />
            <span className="font-semibold text-gray-700">
              Identitas Pasien
            </span>
          </div>

          <div className="space-y-3 text-sm text-gray-700">

            {[
              { label: "Nama", key: "nama" },
              { label: "No. HP", key: "hp" },
              { label: "Jenis Kelamin", key: "gender" },
            ].map((field) => (
              <div key={field.key} className="flex justify-between items-center">
                <span>{field.label}</span>

                {editingField === field.key ? (
                  <input
                    autoFocus
                    type="text"
                    value={patientData[field.key]}
                    onChange={(e) =>
                      setPatientData({
                        ...patientData,
                        [field.key]: e.target.value,
                      })
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        setEditingField(null);
                      }
                    }}
                    onBlur={() => setEditingField(null)}
                    className="border rounded-lg px-2 py-1 text-right focus:outline-none focus:ring-2 focus:ring-red-400"
                  />
                ) : (
                  <span
                    className="font-medium cursor-pointer hover:text-red-600"
                    onClick={() => setEditingField(field.key)}
                  >
                    {patientData[field.key]}
                  </span>
                )}
              </div>
            ))}

          </div>
          {/* <div> <button className="bg-green-100 p-2 border-amber-200 ">Ubah Data </button> </div> */}
        </div>

        {/* Footer */}
        {timeLeft === 0 && (
          <div className="mt-6 text-center">
            <p className="text-green-600 font-semibold mb-3">
              Petugas sedang menghubungi Anda...
            </p>
            <button
              onClick={() => navigate("/")}
              className="bg-gray-200 text-gray-700 py-3 px-6 rounded-2xl"
            >
              Kembali ke Beranda
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default MenungguPsc119;
