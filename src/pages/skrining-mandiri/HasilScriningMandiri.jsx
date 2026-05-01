import React from "react"
import { useNavigate } from "react-router-dom"

function HasilScriningMandiri() {
  const navigate = useNavigate()

  // Dummy scoring example (nanti bisa dikirim dari halaman sebelumnya)
  const totalSkor = 5

  let kategori = ""
  let deskripsi = ""
  let warna = ""

  if (totalSkor <= 2) {
    kategori = "Kondisi Emosional Stabil"
    deskripsi =
      "Saat ini kondisi emosional Anda tergolong baik. Tetap jaga keseimbangan hidup dan kesehatan mental Anda."
    warna = "text-green-600"
  } else if (totalSkor <= 5) {
    kategori = "Perlu Perhatian Ringan"
    deskripsi =
      "Anda menunjukkan beberapa tanda stres atau kelelahan emosional ringan. Disarankan untuk istirahat cukup dan berbagi cerita dengan orang terdekat."
    warna = "text-yellow-600"
  } else {
    kategori = "Perlu Konsultasi Profesional"
    deskripsi =
      "Hasil menunjukkan adanya tanda tekanan emosional yang cukup signifikan. Kami menyarankan Anda untuk berkonsultasi dengan tenaga profesional."
    warna = "text-red-600"
  }

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center font-['Exo']">
      <div className="relative w-full max-w-sm h-[100vh] bg-white shadow-2xl border border-gray-200 overflow-hidden flex flex-col">
        
        {/* Android App Bar */}
        <div className="bg-green-500 text-white px-4 py-4 shadow-md flex items-center">
          <button
            onClick={() => navigate(-1)}
            className="mr-3 text-xl font-semibold"
          >
            ←
          </button>
          <h1 className="text-lg font-semibold">
            Hasil Skrining
          </h1>
        </div>

        <div className="flex-1 overflow-y-auto bg-gray-50 p-5 space-y-5">
          
          {/* Ringkasan Skor */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
            <p className="text-sm text-gray-500 mb-2">Total Skor Anda</p>
            <h2 className="text-4xl font-bold text-green-500">
              {totalSkor} / 8
            </h2>
          </div>

          {/* Kategori */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className={`text-lg font-semibold mb-2 ${warna}`}>
              {kategori}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              {deskripsi}
            </p>
          </div>

          {/* Rekomendasi */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-md font-semibold text-gray-800 mb-3">
              Rekomendasi
            </h3>

            <ul className="text-sm text-gray-600 space-y-2 list-disc list-inside">
              <li>Jaga pola tidur dan makan yang teratur.</li>
              <li>Lakukan aktivitas relaksasi seperti olahraga ringan atau meditasi.</li>
              <li>Bicarakan perasaan Anda kepada orang terpercaya.</li>
              <li>Pertimbangkan konsultasi profesional jika keluhan berlanjut.</li>
            </ul>
          </div>

          {/* Tombol Aksi */}
          <div className="space-y-3 pt-2">
            <button
              onClick={() => navigate("/JadwalKonseling")}
              className="w-full bg-green-500 text-white py-3 rounded-xl shadow-md"
            >
              Jadwalkan Konseling
            </button>

            <button
              onClick={() => navigate("/")}
              className="w-full bg-gray-200 text-gray-700 py-3 rounded-xl"
            >
              Kembali ke Beranda
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default HasilScriningMandiri
