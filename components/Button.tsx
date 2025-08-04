interface ButtonProps {
  children: React.ReactNode
  onClick?: () => void
  className?: string
}

export default function Button({ children, onClick, className }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-2 rounded-full bg-transparent border border-white text-white 
                  hover:bg-blue-600 hover:border-blue-600 transition-colors duration-300 
                  ${className}`}
    >
      {children}
    </button>
  )
}
