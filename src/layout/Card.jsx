export default function Card({ children, onClick, className = "" }) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-2xl p-5 shadow-sm active:scale-95 transition-transform duration-150 ${className}`}
    >
      {children}
    </div>
  )
}