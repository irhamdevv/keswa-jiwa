import React, { useState } from "react"
import { useNavigate } from "react-router-dom"

const dataJadwal = [
    {
        kategori: "Dokter Spesialis Jiwa",
        jadwal: [
            { nama: "dr. Andi Pratama, Sp.KJ", hari: "Senin", jam: "09.00 - 12.00" },
            { nama: "dr. Andi Pratama, Sp.KJ", hari: "Rabu", jam: "13.00 - 16.00" },
            { nama: "dr. Rina Lestari, Sp.KJ", hari: "Jumat", jam: "10.00 - 14.00" },
        ],
    },
    {
        kategori: "Psikolog Klinis",
        jadwal: [
            { nama: "M. Dimas, M.Psi., Psikolog", hari: "Selasa", jam: "09.00 - 12.00" },
            { nama: "M. Dimas, M.Psi., Psikolog", hari: "Kamis", jam: "13.00 - 16.00" },
            { nama: "Ayu Maharani, M.Psi., Psikolog", hari: "Sabtu", jam: "09.00 - 11.00" },
        ],
    },
    {
        kategori: "Konselor Kesehatan Mental",
        jadwal: [
            { nama: "Rizky Ananda, S.Psi.", hari: "Senin", jam: "16.00 - 18.00" },
            { nama: "Rizky Ananda, S.Psi.", hari: "Rabu", jam: "18.30 - 20.00" },
            { nama: "Nabila Putri, S.Psi.", hari: "Jumat", jam: "15.00 - 17.00" },
        ],
    },
]

function JadwalKonseling() {
    const [openIndex, setOpenIndex] = useState(null)
    const navigate = useNavigate()

    const toggleCollapse = (index) => {
        setOpenIndex(openIndex === index ? null : index)
    }

    return (
        <div className="min-h-screen bg-gray-200 flex items-center justify-center font-['Exo']">
            <div className="w-full max-w-sm h-[100vh] bg-white shadow-2xl border border-gray-200 overflow-hidden flex flex-col">

                {/* Android App Bar */}
                <div className="bg-green-500 text-white px-4 py-4 shadow-md flex items-center">
                    <button
                        onClick={() => navigate(-1)}
                        className="mr-3 text-xl font-semibold"
                    >
                        ←
                    </button>
                    <h1 className="text-lg font-semibold">
                        Jadwal Konseling
                    </h1>
                </div>

                <div className="flex-1 overflow-y-auto bg-gray-50 p-5">

                    <div className="space-y-4">
                        {dataJadwal.map((item, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300"
                            >
                                <button
                                    onClick={() => toggleCollapse(index)}
                                    className="w-full flex justify-between items-center px-5 py-4 text-left"
                                >
                                    <span className="text-lg font-medium text-gray-800">
                                        {item.kategori}
                                    </span>
                                    <span className="text-green-500 text-xl">
                                        {openIndex === index ? "−" : "+"}
                                    </span>
                                </button>

                                <div
                                    className={`transition-all duration-300 ease-in-out ${openIndex === index
                                        ? "max-h-96 opacity-100 px-5 pb-4"
                                        : "max-h-0 opacity-0 px-5"
                                        } overflow-hidden`}
                                >
                                    <div className="space-y-3">
                                        {item.jadwal.map((j, i) => (
                                            <div
                                                key={i}
                                                onClick={() => navigate("/BokingKonseling", { state: j })}
                                                className="border border-gray-100 rounded-xl p-4 hover:shadow-md transition cursor-pointer active:scale-95"
                                            >
                                                <p className="font-semibold text-gray-700">{j.nama}</p>
                                                <p className="text-sm text-gray-500">
                                                    {j.hari} • {j.jam}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default JadwalKonseling
