import { useNavigate } from 'react-router-dom'

function LoginScreen() {
  const navigate = useNavigate()

  return (
    <section
      className="flex min-h-dvh w-full flex-1 flex-col items-center justify-center px-6 text-center"
      aria-label="Log in"
    >
      <h1 className="font-poppins text-2xl font-bold text-[#1a1a1a]">Log in</h1>
      <p className="mt-2 font-manrope text-[15px] font-bold text-muted">
        Login screen coming soon
      </p>
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mt-6 rounded-full border border-[#d4d4d4] px-5 py-2 font-manrope text-sm font-bold text-[#1a1a1a] transition hover:bg-black/5"
      >
        Back
      </button>
    </section>
  )
}

export default LoginScreen
