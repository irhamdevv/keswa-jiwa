import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function BookingKonseling() {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state;

  const [form, setForm] = useState({
    nama: "",
    whatsapp: "",
    keluhan: "",
  });
  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    console.log("Booking:", { ...form, ...data });
    setShowModal(true);
  };

  return (
    <div className="min-h-screen w-full bg-gray-200 flex justify-center items-center p-0 m-0">
      <div className="w-[360px] h-[640px] bg-white  shadow-xl flex flex-col overflow-hidden">

        {/* Header */}
        <div className="bg-green-500 text-white px-4 py-4 shadow-md flex items-center">
          <button
            onClick={() => navigate(-1)}
            className="mr-3 text-xl font-semibold"
          >
            ←
          </button>
          <h1 className="text-lg font-semibold">
            Skrining Mandiri
          </h1>
        </div>

        <div className="p-5 space-y-4 overflow-y-auto">

          {/* Info Jadwal */}
          <div className="bg-green-50 p-4 rounded-xl">
            <p className="font-semibold text-green-700">{data?.nama}</p>
            <p className="text-sm text-gray-600">
              {data?.hari} • {data?.jam}
            </p>
          </div>

          {/* Resume Jadwal */}
          <div className="bg-white border border-green-100 rounded-xl p-4 space-y-2 shadow-sm">
            <p className="text-sm text-gray-500">Dokter</p>
            <p className="font-semibold text-gray-700">{data?.nama}</p>

            <p className="text-sm text-gray-500 mt-2">Hari</p>
            <p className="font-medium">{data?.hari}</p>

            <p className="text-sm text-gray-500 mt-2">Jam</p>
            <p className="font-medium">{data?.jam}</p>

            <p className="text-sm text-gray-500 mt-2">Lokasi</p>
            <p className="font-medium">Ruang Konseling RS</p>
          </div>

          {/* Button */}
          <button
            onClick={handleSubmit}
            className="w-full bg-green-600 text-white py-3 rounded-xl shadow-md active:scale-95 transition"
          >
            Konfirmasi Jadwal
          </button>

          {/* Back to Home */}
          <button
            onClick={() => navigate("/")}
            className="w-full text-green-600 text-sm mt-2"
          >
            ← Kembali ke Beranda
          </button>
        </div>
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-[300px] rounded-2xl p-6 text-center shadow-xl">
            <h2 className="text-lg font-semibold text-green-600 mb-2">
              Berhasil
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Jadwal berhasil dikonfirmasi
            </p>

            <button
              onClick={() => {
                setShowModal(false);
                navigate("/");
              }}
              className="w-full bg-green-600 text-white py-2 rounded-lg"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}