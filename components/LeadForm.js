import { useState } from 'react'

const PHONE = '01110944499'
const WA_LINK = `https://wa.me/2${PHONE}/?text=مرحباً، أريد الاستفسار عن مشاريع ماونتن فيو 🏠`
const FORMSUBMIT_URL = 'https://formsubmit.co/ajax/nada.abdelrahman@grandeur-spaces.com'

const projects = [
  'Creek View East — التجمع الخامس',
  'كمبوند Aliva — المستقبل سيتي',
  'Mountain View 1.1 — القاهرة الجديدة',
  'Mountain View iCity — التجمع الخامس',
]

export default function LeadForm({ sectionId, subtitle }) {
  const [form, setForm] = useState({ name: '', phone: '', project: '' })
  const [status, setStatus] = useState(null)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch(FORMSUBMIT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          project: form.project || 'لم يحدد',
          _subject: `ليد جديد - ماونتن فيو | ${form.name} - ${form.phone}`,
          _template: 'table',
          _captcha: 'false',
        }),
      })
      const data = await res.json()
      if (data.success === 'true' || data.success === true) {
        setStatus('success')
        setForm({ name: '', phone: '', project: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="form-section" id={sectionId || 'contact'}>
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center', marginBottom: 36 }}>
        <div className="section-tag">استفسر الآن</div>
        <h2 className="section-title light">احصل على استشارة مجانية</h2>
        <p className="form-subtitle">
          {subtitle || 'سجّل بياناتك وسيتواصل معك أحد مستشارينا العقاريين في أقرب وقت'}
        </p>
      </div>

      <div className="lead-form">
        {status === 'success' ? (
          <div className="form-success">
            ✅ تم استلام بياناتك بنجاح!<br />
            <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', fontWeight: 400 }}>
              سيتواصل معك فريق المبيعات قريباً
            </span>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>الاسم الكامل *</label>
              <input type="text" name="name" placeholder="اكتب اسمك هنا" value={form.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>رقم الموبايل *</label>
              <input type="tel" name="phone" placeholder="01xxxxxxxxx" value={form.phone} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>المشروع المهتم به</label>
              <select name="project" value={form.project} onChange={handleChange}>
                <option value="">اختر المشروع</option>
                {projects.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <button type="submit" className="btn-submit" disabled={status === 'loading'}>
              {status === 'loading' ? 'جاري الإرسال...' : 'احصل على استشارة مجانية'}
            </button>
            {status === 'error' && (
              <p className="form-error">⚠️ حدث خطأ، يرجى المحاولة مرة أخرى</p>
            )}
          </form>
        )}
      </div>

      <div style={{ textAlign: 'center', marginTop: 28, display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
        <a href={`tel:${PHONE}`} className="btn-call">📞 {PHONE}</a>
        <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn-whatsapp">💬 واتساب</a>
      </div>
    </section>
  )
}
