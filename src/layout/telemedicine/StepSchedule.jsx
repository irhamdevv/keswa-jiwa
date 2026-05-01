import { useTelemedicineStore } from "../../store/useTelemedicineStore"

export default function StepSchedule() {
  const { setSchedule, next, back } = useTelemedicineStore()

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">
        Pilih Tanggal & Jam
      </h2>

      <button
        onClick={() => {
          setSchedule("20 Maret 2026 - 10:00")
          next()
        }}
        className="w-full bg-white p-4 rounded-xl shadow"
      >
        20 Maret 2026 - 10:00
      </button>

      <button onClick={back} className="text-sm text-gray-500">
        Kembali
      </button>
    </div>
  )
}