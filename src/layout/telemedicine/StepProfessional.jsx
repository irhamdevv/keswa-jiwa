// import { useTelemedicineStore } from "../../store/useTelemedicineStore"

import { useTelemedicineStore } from "../../store/useTelemedicineStore.js"

export default function StepProfessional() {
    const { setProfessional, next } = useTelemedicineStore()

    const handleSelect = (type) => {
        setProfessional(type)
        next()
    }

    return (
        <div className="space-y-4">
            <h2 className="text-lg font-semibold">
                Pilih Tenaga Profesional
            </h2>

            <button
                onClick={() => handleSelect("psikiater")}
                className="w-full bg-white p-4 rounded-xl shadow"
            >
                Dokter Spesialis Kedokteran Jiwa
            </button>

            <button
                onClick={() => handleSelect("psikolog")}
                className="w-full bg-white p-4 rounded-xl shadow"
            >
                Psikolog Klinis
            </button>
        </div>
    )
}