import { useTelemedicineStore } from "../../store/useTelemedicineStore"

export default function StepWaitingRoom() {
  const { next } = useTelemedicineStore()

  return (
    <div className="space-y-4 text-center">
      <h2 className="text-lg font-semibold">
        Link Konsultasi Siap
      </h2>

      <button
        onClick={next}
        className="w-full bg-blue-600 text-white p-4 rounded-xl"
      >
        Mulai Konsultasi
      </button>
    </div>
  )
}