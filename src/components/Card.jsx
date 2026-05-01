export default function Card({ children, className = "", onClick }) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-2xl shadow-sm border p-6 transition hover:shadow-md cursor-pointer ${className}`}
    >
      {children}
    </div>
  )
}