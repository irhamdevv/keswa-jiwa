import AppLayout from "../layout/AppLayout"

export default function SuicideCare() {
  return (
    <AppLayout>
      <div className="bg-red-50 p-4 rounded-2xl border border-red-200">
        <h1 className="text-xl font-bold text-red-700">
          Emergency
        </h1>

        <p className="mt-2 text-sm text-red-600">
          Jika Anda dalam bahaya segera, hubungi layanan darurat.
        </p>

        <button className="mt-4 w-full bg-red-600 text-white py-3 rounded-xl font-semibold active:scale-95 transition">
          Hubungi Sekarang
        </button>
      </div>
    </AppLayout>
  )
}