import { ArrowRight } from 'lucide-react'
import { Link, Route, Routes } from 'react-router-dom'
import CalculatorPage from './pages/CalculatorPage'

function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="text-center">
        <p className="font-mono text-sm text-stone-500">404</p>
        <h1 className="mt-3 text-3xl font-semibold">Không tìm thấy trang</h1>
        <Link
          className="mt-5 inline-flex items-center gap-2 text-emerald-800"
          to="/"
        >
          Về trang chủ <ArrowRight size={16} />
        </Link>
      </div>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<CalculatorPage />} path="/" />
      <Route element={<NotFound />} path="*" />
    </Routes>
  )
}
