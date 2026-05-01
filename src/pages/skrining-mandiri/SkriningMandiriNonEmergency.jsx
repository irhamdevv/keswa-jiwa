import React, { useState } from "react"
import { useNavigate } from "react-router-dom"

function SkriningMandiriNonEmergency() {
  const navigate = useNavigate()

  const pertanyaan = [
    "Apakah Anda sering merasa sedih atau murung dalam 2 minggu terakhir?",
    "Apakah Anda kehilangan minat atau kesenangan pada aktivitas yang biasanya disukai?",
    "Apakah Anda mengalami kesulitan tidur atau tidur berlebihan?",
    "Apakah Anda sering merasa lelah atau kurang energi?",
    "Apakah Anda mengalami perubahan nafsu makan?",
    "Apakah Anda merasa sulit berkonsentrasi?",
    "Apakah Anda merasa cemas atau gelisah berlebihan?",
    "Apakah Anda merasa kurang percaya diri atau merasa tidak berharga?",
  ]

  const [jawaban, setJawaban] = useState({})
  const totalPertanyaan = pertanyaan.length
  const totalTerjawab = Object.keys(jawaban).length
  const progress = Math.round((totalTerjawab / totalPertanyaan) * 100)

  const handleChange = (index, value) => {
    setJawaban({ ...jawaban, [index]: value })
  }

  const simpanKonseling = ()=>{
    navigate("/HasilScriningMandiri")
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
            Skrining Mandiri
          </h1>
        </div>

        <div className="flex-1 overflow-y-auto bg-gray-50 p-5 space-y-5 pb-24">
          {pertanyaan.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
            >
              <p className="text-sm font-medium text-gray-800 mb-3">
                {index + 1}. {item}
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => handleChange(index, "Ya")}
                  className={`flex-1 py-2 rounded-lg text-sm transition-all ${
                    jawaban[index] === "Ya"
                      ? "bg-green-500 text-white shadow"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  Ya
                </button>

                <button
                  onClick={() => handleChange(index, "Tidak")}
                  className={`flex-1 py-2 rounded-lg text-sm transition-all ${
                    jawaban[index] === "Tidak"
                      ? "bg-green-500 text-white shadow"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  Tidak
                </button>
              </div>
            </div>
          ))}

          <button
          onClick={simpanKonseling}
            disabled={totalTerjawab !== totalPertanyaan}
            className={`w-full py-3 rounded-xl shadow-md mt-4 transition-all ${
              totalTerjawab === totalPertanyaan
                ? "bg-green-500 text-white"
                : "bg-gray-300 text-gray-500"
            }`}
          >
            Simpan Hasil
          </button>
        </div>

        {/* Fixed Bottom Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-1">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Progress</span>
            <span>{totalTerjawab}/{totalPertanyaan}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default SkriningMandiriNonEmergency
