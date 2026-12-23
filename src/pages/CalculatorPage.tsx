import { useState, type FormEvent } from 'react'
import {
  ArrowDown,
  ArrowRight,
  Box,
  Calculator,
  Check,
  CircleHelp,
  HardHat,
  RotateCcw,
  Ruler,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCalculatorStore, type Dimensions } from '../stores/calculatorStore'

const fields: {
  key: keyof Dimensions
  label: string
  shortLabel: string
  placeholder: string
}[] = [
  { key: 'length', label: 'Chiều dài', shortLabel: 'Dài', placeholder: '5.0' },
  { key: 'width', label: 'Chiều rộng', shortLabel: 'Rộng', placeholder: '4.0' },
  { key: 'height', label: 'Chiều cao', shortLabel: 'Cao', placeholder: '0.15' },
]

const formatVolume = (volume: number) =>
  new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 4 }).format(volume)

export default function CalculatorPage() {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const dimensions = useCalculatorStore((state) => state.dimensions)
  const volume = useCalculatorStore((state) => state.volume)
  const error = useCalculatorStore((state) => state.error)
  const setDimension = useCalculatorStore((state) => state.setDimension)
  const calculate = useCalculatorStore((state) => state.calculate)
  const reset = useCalculatorStore((state) => state.reset)
  const loadExample = useCalculatorStore((state) => state.loadExample)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    calculate()
  }

  async function copyResult() {
    if (volume === null) return
    setCopyError(false)
    try {
      await navigator.clipboard.writeText(`${formatVolume(volume)} m³`)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
      setCopyError(true)
    }
  }

  return (
    <div className="min-h-screen bg-[#f5f6f2]">
      <header className="site-header">
        <Link aria-label="Khối Lượng — trang chủ" className="brand" to="/">
          <span className="brand-mark">
            <Box size={19} strokeWidth={2} />
          </span>
          <span>khối lượng</span>
        </Link>
        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-8 sm:flex"
        >
          <a className="nav-link nav-link-active" href="#tinh-the-tich">
            Công cụ
          </a>
          <a className="nav-link" href="#cach-tinh">
            Cách tính
          </a>
          <a className="nav-link" href="#luu-y">
            Lưu ý
          </a>
        </nav>
        <a className="header-cta" href="#tinh-the-tich">
          <Calculator size={15} />
          <span>Bắt đầu tính</span>
        </a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                CÔNG CỤ DÀNH CHO CÔNG TRÌNH
              </div>
              <h1>
                Tính nhanh.
                <br />
                <span className="heading-accent">Đổ chuẩn.</span>
              </h1>
              <p className="hero-description">
                Ước tính lượng bê tông cần dùng chỉ với ba thông số cơ bản.
                Nhanh gọn, chính xác, ngay trên công trường.
              </p>
              <a className="hero-link" href="#tinh-the-tich">
                Thử tính ngay <ArrowDown size={16} />
              </a>
              <div className="hero-proof">
                <span className="proof-icon">
                  <ShieldCheck size={17} />
                </span>
                <span>Tính toán tức thì · Không cần đăng ký</span>
              </div>
            </div>

            <div aria-hidden="true" className="hero-illustration">
              <div className="illustration-grid" />
              <div className="dimension-tag tag-length">DÀI</div>
              <div className="dimension-tag tag-height">CAO</div>
              <div className="dimension-tag tag-width">RỘNG</div>
              <div className="slab">
                <div className="slab-top" />
                <div className="slab-front" />
                <div className="slab-side" />
                <div className="slab-grid-lines" />
              </div>
              <div className="illustration-note">
                <Ruler size={14} /> Đo theo mét
              </div>
              <div className="floating-cube">
                <Box size={22} strokeWidth={1.4} />
              </div>
            </div>
          </div>
        </section>

        <section className="calculator-section" id="tinh-the-tich">
          <div className="section-heading">
            <div>
              <div className="section-kicker">MÁY TÍNH THỂ TÍCH</div>
              <h2>Mẻ bê tông của bạn</h2>
            </div>
            <div className="accuracy-pill">
              <Sparkles size={14} />
              Kết quả tức thì
            </div>
          </div>

          <div className="calculator-card">
            <form className="calculator-form" onSubmit={handleSubmit}>
              <div className="form-topline">
                <div className="form-title">
                  <span className="form-icon">
                    <Ruler size={18} />
                  </span>
                  <div>
                    <h3>Kích thước khối đổ</h3>
                    <p>Nhập kích thước theo đơn vị mét (m)</p>
                  </div>
                </div>
                <span className="step-count">01 / 01</span>
              </div>

              <div className="input-grid">
                {fields.map((field, index) => (
                  <label className="dimension-field" key={field.key}>
                    <span className="field-label">
                      <span>{field.label}</span>
                      <span className="field-index">0{index + 1}</span>
                    </span>
                    <span className="input-wrap">
                      <input
                        aria-label={field.label}
                        autoComplete="off"
                        inputMode="decimal"
                        max="99999"
                        min="0"
                        onChange={(event) =>
                          setDimension(field.key, event.target.value)
                        }
                        placeholder={field.placeholder}
                        step="any"
                        type="number"
                        value={dimensions[field.key]}
                      />
                      <span className="input-unit">m</span>
                    </span>
                  </label>
                ))}
              </div>

              <div aria-live="polite" className="form-feedback">
                {error ? (
                  <p className="error-message" role="alert">
                    <CircleHelp size={15} /> {error}
                  </p>
                ) : (
                  <p className="hint-message">
                    <CircleHelp size={14} /> Ví dụ: sàn 5 × 4 m, dày 15 cm =
                    0,15 m
                  </p>
                )}
              </div>

              <div className="form-actions">
                <button className="calculate-button" type="submit">
                  <Calculator size={17} />
                  Tính thể tích
                  <ArrowRight className="button-arrow" size={16} />
                </button>
                <button
                  aria-label="Xóa các kích thước"
                  className="reset-button"
                  onClick={reset}
                  type="button"
                >
                  <RotateCcw size={15} />
                  <span>Làm mới</span>
                </button>
                <button
                  className="example-button"
                  onClick={loadExample}
                  type="button"
                >
                  Dùng ví dụ
                </button>
              </div>
            </form>

            <aside
              className={`result-panel${volume !== null ? ' has-result' : ''}`}
            >
              <div className="result-topline">
                <span>KẾT QUẢ ƯỚC TÍNH</span>
                <span className="result-status">
                  <span />
                  {volume === null ? 'ĐANG CHỜ' : 'ĐÃ TÍNH'}
                </span>
              </div>
              {volume === null ? (
                <div className="empty-result">
                  <span className="result-illustration">
                    <Box size={30} strokeWidth={1.4} />
                  </span>
                  <p>Thể tích sẽ hiển thị tại đây</p>
                  <span>Điền kích thước rồi nhấn tính nhé</span>
                </div>
              ) : (
                <div aria-live="polite" className="computed-result">
                  <span className="result-label">Bạn cần khoảng</span>
                  <div className="result-number">
                    {formatVolume(volume)}
                    <span>m³</span>
                  </div>
                  <div className="success-note">
                    <Check size={14} /> Đã tính xong thể tích
                  </div>
                  <button
                    className="copy-button"
                    onClick={copyResult}
                    type="button"
                  >
                    {copied ? <Check size={14} /> : <Box size={14} />}
                    {copied ? 'Đã sao chép' : 'Sao chép kết quả'}
                  </button>
                  {copyError && (
                    <span className="copy-error" role="alert">
                      Không thể sao chép. Vui lòng ghi lại kết quả.
                    </span>
                  )}
                </div>
              )}
              <div className="formula-chip">
                <span>CÔNG THỨC</span>
                <strong>Dài × Rộng × Cao</strong>
              </div>
            </aside>
          </div>

          <div className="calculator-footnote">
            <ShieldCheck size={15} />
            <span>
              Kết quả là thể tích lý thuyết, chưa bao gồm hao hụt trong thi
              công.
            </span>
          </div>
        </section>

        <section className="guide-section" id="cach-tinh">
          <div className="guide-intro">
            <div className="section-kicker">ĐƠN GIẢN NHƯ VẬY THÔI</div>
            <h2>
              Ba bước.
              <br />
              Một con số chuẩn.
            </h2>
            <p>
              Công thức cơ bản giúp bạn chủ động dự trù vật liệu, hạn chế thiếu
              hụt hoặc lãng phí.
            </p>
          </div>
          <div className="steps">
            <article className="step-card">
              <div className="step-number">01</div>
              <div className="step-icon">
                <Ruler size={19} />
              </div>
              <h3>Đo kích thước</h3>
              <p>Đo chiều dài, rộng và cao của khu vực cần đổ bê tông.</p>
            </article>
            <article className="step-card">
              <div className="step-number">02</div>
              <div className="step-icon">
                <Calculator size={19} />
              </div>
              <h3>Nhập số liệu</h3>
              <p>
                Điền đủ ba thông số theo đơn vị mét để có kết quả chính xác.
              </p>
            </article>
            <article className="step-card">
              <div className="step-number">03</div>
              <div className="step-icon">
                <HardHat size={19} />
              </div>
              <h3>Sẵn sàng thi công</h3>
              <p>Nhận thể tích bê tông cần dùng và chuẩn bị cho công trình.</p>
            </article>
          </div>
        </section>

        <section className="tip-banner" id="luu-y">
          <span className="tip-icon">
            <CircleHelp size={19} />
          </span>
          <p>
            <strong>Mẹo nhỏ:</strong> Nên dự trù thêm 5–10% thể tích để bù phần
            hao hụt, mặt nền không phẳng hoặc bê tông còn lại trong thiết bị.
          </p>
          <a href="#tinh-the-tich">
            Tính lại <ArrowRight size={15} />
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <Link
          aria-label="Khối Lượng — trang chủ"
          className="brand footer-brand"
          to="/"
        >
          <span className="brand-mark">
            <Box size={17} />
          </span>
          <span>khối lượng</span>
        </Link>
        <span className="footer-note">
          Đo chuẩn hôm nay, vững chắc ngày mai.
        </span>
        <span className="footer-copyright">© 2026 Khối Lượng</span>
      </footer>
    </div>
  )
}
