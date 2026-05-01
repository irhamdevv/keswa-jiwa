import { useTelemedicineStore } from "../../store/useTelemedicineStore"

export default function StepPayment() {
  const { setPaid, next } = useTelemedicineStore()

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">
        Pembayaran
      </h2>

      <button
        onClick={() => {
          setPaid()
          next()
        }}
        className="w-full bg-green-600 text-white p-4 rounded-xl"
      >
        Bayar Sekarang
      </button>
    </div>
  )
}