import Head from 'next/head'
import LeadForm from '../components/LeadForm'

const PHONE = '01110944499'
const WA_LINK = `https://wa.me/2${PHONE}/?text=مرحباً، أريد الاستفسار عن مشاريع ماونتن فيو 🏠`

const BASE = 'https://mountainview-dev.com/New-Cairo/assets/img'

function CtaRow() {
  return (
    <div className="cta-row">
      <a href={`tel:${PHONE}`} className="btn-call">📞 {PHONE}</a>
      <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn-whatsapp">💬 واتساب</a>
    </div>
  )
}

export default function Home() {
  return (
    <>
      <Head>
        <title>ماونتن فيو للتطوير العقاري | Creek View East & المشاريع الجديدة</title>
        <meta name="description" content="ماونتن فيو للتطوير العقاري — Creek View East، Aliva، Mountain View 1.1، iCity. أحدث مشاريع القاهرة الجديدة ومستقبل سيتي." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </Head>

      {/* ─── NAVBAR ─── */}
      <nav className="navbar">
        <div className="navbar-inner">
          <div className="navbar-logo">
            <img
              src={`${BASE}/MV_Logo_Horizontal-removebg-preview.png`}
              alt="Mountain View"
            />
          </div>
          <ul className="navbar-links">
            <li><a href="#hero">الرئيسية</a></li>
            <li><a href="#creek">Creek View East</a></li>
            <li><a href="#aliva">Aliva</a></li>
            <li><a href="#mv11">MV 1.1</a></li>
            <li><a href="#icity">iCity</a></li>
            <li>
              <a href={WA_LINK} target="_blank" rel="noreferrer" className="navbar-cta">
                💬 استفسر الآن
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section className="hero" id="hero">
        <div className="hero-content">
          <span className="hero-tag">ماونتن فيو للتطوير العقاري</span>
          <h1>اكتشف معنى<br /><span>السعادة</span></h1>
          <p>
            مع أكثر من عقدين من الخبرة والتميز، نقدم لك مشاريع عقارية استثنائية
            تجمع بين الفخامة والراحة في أرقى المواقع الاستراتيجية.
          </p>
          <div className="hero-btns">
            <a href="#projects" className="btn-primary">🏠 اكتشف مشاريعنا</a>
            <a href="#contact" className="btn-outline">تعرّف علينا</a>
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ─── */}
      <div className="stats-bar">
        <div className="stats-bar-inner">
          <div className="stat-item"><h3>20+</h3><p>سنة خبرة</p></div>
          <div className="stat-item"><h3>2.5%</h3><p>مقدم Creek View</p></div>
          <div className="stat-item"><h3>14 سنة</h3><p>أقساط مريحة</p></div>
          <div className="stat-item"><h3>4</h3><p>مشاريع متميزة</p></div>
        </div>
      </div>

      {/* ─── ABOUT ─── */}
      <section className="section" id="about">
        <div className="section-inner">
          <div className="about-grid">
            <div className="about-img">
              <img src={`${BASE}/creek-view-east.jpg`} alt="ماونتن فيو" />
            </div>
            <div className="about-text">
              <div className="section-tag">من نحن</div>
              <h2 className="section-title">رواد التطوير العقاري في مصر</h2>
              <p>
                شركة <strong>ماونتن فيو</strong> الرائدة في قطاع التطوير العقاري المصري،
                تتميز بخبرة واسعة وسجل حافل من الإنجازات المتميزة. منذ انطلاقتها،
                والشركة تضع بصمتها في السوق العقاري من خلال مشاريع نوعية تجمع بين
                الجودة العالية والتصميم المعاصر.
              </p>
              <p>
                نحن لا نبني مجرد مشاريع سكنية، بل نصمم أسلوب حياة متكامل يلبي
                تطلعات عملائنا ويحقق أحلامهم. كل مشروع يحكي قصة فريدة من التميز
                والإبداع، مصمم خصيصاً ليلبي احتياجاتك وتطلعاتك.
              </p>
              <CtaRow />
            </div>
          </div>
        </div>
      </section>

      {/* ─── PROJECTS HEADER ─── */}
      <div className="section-bg" style={{ padding: '50px 20px 20px' }} id="projects">
        <div className="section-header">
          <div className="section-tag">مشاريعنا</div>
          <h2 className="section-title">استكشف أحدث مشاريع ماونتن فيو</h2>
          <p className="section-subtitle">
            كل مشروع وجهة حياة كاملة، مصمم ليجمع بين الفخامة والطبيعة وأسلوب حياة استثنائي.
          </p>
        </div>
      </div>

      {/* ─── CREEK VIEW EAST ─── */}
      <section className="section section-bg" id="creek">
        <div className="section-inner">
          <div className="project-card">
            <div className="project-card-img">
              <img src={`${BASE}/creek-view-east.jpg`} alt="Creek View East" />
              <div className="project-badges">
                <span className="badge badge-teal">طرح جديد 2026</span>
                <span className="badge">التجمع الخامس</span>
              </div>
            </div>
            <div className="project-card-body">
              <h2>Creek View East</h2>
              <div className="payment-pills">
                <span className="payment-pill">مقدم 2.5%</span>
                <span className="payment-pill">سداد 14 سنة</span>
              </div>
              <p>
                طرح جديد في قلب التجمع الخامس على بُعد دقيقة من طريق السويس،
                وحدات ذكية وتصميمات عصرية بفلسفة السعادة المستدامة.
              </p>
              <ul className="highlight-list">
                <li>موقع مميز — دقيقة واحدة من طريق السويس</li>
                <li>وحدات ذكية بتصميمات عصرية فريدة</li>
                <li>مقدم 2.5% فقط مع سداد يصل لـ 14 سنة</li>
                <li>فلسفة السعادة المستدامة في كل تفصيلة</li>
              </ul>
              <CtaRow />
            </div>
          </div>
        </div>
      </section>

      <LeadForm sectionId="contact-creek" />

      {/* ─── ALIVA ─── */}
      <section className="section" id="aliva">
        <div className="section-inner">
          <div className="project-card">
            <div className="project-card-img">
              <img src={`${BASE}/Aliva/imageye___-_imgi_90_image.webp`} alt="Aliva Mountain View" />
              <div className="project-badges">
                <span className="badge">المستقبل سيتي</span>
                <span className="badge badge-gold">محور الأمل</span>
              </div>
            </div>
            <div className="project-card-body">
              <h2>كمبوند Aliva ماونتن فيو</h2>
              <div className="payment-pills">
                <span className="payment-pill">نادي رياضي</span>
                <span className="payment-pill">منطقة تجارية</span>
              </div>
              <p>
                الحياة الفاخرة في اليفا — تجربة سكنية فريدة بتصميمات معمارية
                مستوحاة من الفخامة الكلاسيكية في موقع استثنائي بقلب المستقبل سيتي.
              </p>
              <ul className="highlight-list">
                <li>موقع استراتيجي بقلب المستقبل سيتي على محور الأمل</li>
                <li>تصميمات معمارية مستوحاة من الفخامة الكلاسيكية</li>
                <li>نادي رياضي ومنطقة تجارية متكاملة</li>
                <li>مساحات خضراء واسعة ومسطحات مائية</li>
              </ul>
              <div className="gallery-grid" style={{ marginTop: 16 }}>
                {[
                  `${BASE}/Aliva/imageye___-_imgi_96_image.webp`,
                  `${BASE}/Aliva/imageye___-_imgi_123_image.webp`,
                  `${BASE}/Aliva/imageye___-_imgi_144_image.webp`,
                ].map((src, i) => <img key={i} src={src} alt={`Aliva ${i + 1}`} />)}
              </div>
              <CtaRow />
            </div>
          </div>
        </div>
      </section>

      <LeadForm sectionId="contact-aliva" />

      {/* ─── MV 1.1 ─── */}
      <section className="section section-bg" id="mv11">
        <div className="section-inner">
          <div className="project-card">
            <div className="project-card-img">
              <img
                src={`${BASE}/Mountain%20view%201.1/imageye___-_imgi_78_image_1520x620_65d7e5e057.webp`}
                alt="Mountain View 1.1"
              />
              <div className="project-badges">
                <span className="badge badge-teal">Ready to Move</span>
                <span className="badge">القاهرة الجديدة</span>
              </div>
            </div>
            <div className="project-card-body">
              <h2>كمبوند Mountain View 1.1</h2>
              <div className="payment-pills">
                <span className="payment-pill">شقق وفلل</span>
                <span className="payment-pill">أنظمة سداد مرنة</span>
                <span className="payment-pill">استلام فوري</span>
              </div>
              <p>
                المرحلة الأشهر داخل Mountain View 1 بالقاهرة الجديدة،
                وحدات جاهزة للاستلام وسط برك سباحة ولاند سكيب وخدمات متكاملة.
              </p>
              <ul className="highlight-list">
                <li>وحدات جاهزة للاستلام الفوري</li>
                <li>برك سباحة ولاند سكيب راقي</li>
                <li>شقق وفلل بمساحات متنوعة</li>
                <li>أنظمة سداد مرنة تناسب الجميع</li>
              </ul>
              <div className="gallery-grid" style={{ marginTop: 16 }}>
                {[
                  `${BASE}/Mountain%20view%201.1/imageye___-_imgi_6_Canal_Shots_Aliva_Page_1_11zon_23419de289.webp`,
                  `${BASE}/Mountain%20view%201.1/imageye___-_imgi_8_Image00009_eea2eca51f.webp`,
                  `${BASE}/Mountain%20view%201.1/656855443_18573819151043078_4905988137676081755_n.jpg`,
                ].map((src, i) => <img key={i} src={src} alt={`MV1.1 ${i + 1}`} />)}
              </div>
              <CtaRow />
            </div>
          </div>
        </div>
      </section>

      <LeadForm sectionId="contact-mv11" />

      {/* ─── ICITY ─── */}
      <section className="section" id="icity">
        <div className="section-inner">
          <div className="project-card">
            <div className="project-card-img">
              <img src={`${BASE}/i%20city/imageye___-_imgi_62_image.webp`} alt="Mountain View iCity" />
              <div className="project-badges">
                <span className="badge">التجمع الخامس</span>
                <span className="badge badge-teal">مساحات خضراء</span>
              </div>
            </div>
            <div className="project-card-body">
              <h2>كمبوند Mountain View iCity</h2>
              <div className="payment-pills">
                <span className="payment-pill">شقق وفلل وتاون</span>
                <span className="payment-pill">سداد حتى 8 سنوات</span>
              </div>
              <p>
                اكتشف معنى السعادة — تصميم معماري عصري مستوحى من الطبيعة
                وسط مساحات خضراء وبحيرات صناعية بقلب القاهرة الجديدة.
              </p>
              <ul className="highlight-list">
                <li>تصميم معماري عصري مستوحى من الطبيعة</li>
                <li>بحيرات صناعية ومساحات خضراء شاسعة</li>
                <li>شقق وفلل وتاون هاوس بمساحات متنوعة</li>
                <li>سداد مريح حتى 8 سنوات</li>
              </ul>
              <div className="gallery-grid" style={{ marginTop: 16 }}>
                {[
                  `${BASE}/i%20city/imageye___-_imgi_7_Image00005_11zon_d405c58d2c.webp`,
                  `${BASE}/i%20city/imageye___-_imgi_10_2_44353444f4.webp`,
                  `${BASE}/i%20city/imageye___-_imgi_51_image.webp`,
                  `${BASE}/i%20city/imageye___-_imgi_68_image.webp`,
                ].map((src, i) => <img key={i} src={src} alt={`iCity ${i + 1}`} />)}
              </div>
              <CtaRow />
            </div>
          </div>
        </div>
      </section>

      <LeadForm sectionId="contact-icity" />

      {/* ─── CTA BANNER ─── */}
      <section className="cta-banner" id="contact-cta">
        <h2>أمتلك منزل أحلامك في ماونتن فيو</h2>
        <p>احصل على استشارة مجانية واكتشف أحدث أنظمة السداد على مشاريع ماونتن فيو</p>
        <div className="cta-banner-btns">
          <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn-white">💬 احصل على استشارة مجانية</a>
          <a href={`tel:${PHONE}`} className="btn-dark">📞 اتصل بنا الآن</a>
        </div>
      </section>

      {/* ─── FINAL FORM ─── */}
      <LeadForm sectionId="final-contact" />

      {/* ─── FOOTER ─── */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <img src={`${BASE}/MV_Logo_Horizontal-removebg-preview.png`} alt="Mountain View" />
            <p>Live what you love — وجهات حياة كاملة في أرقى مواقع مصر</p>
          </div>
          <div className="footer-col">
            <h4>مشاريعنا</h4>
            <ul>
              <li><a href="#creek">Creek View East</a></li>
              <li><a href="#aliva">كمبوند Aliva</a></li>
              <li><a href="#mv11">Mountain View 1.1</a></li>
              <li><a href="#icity">Mountain View iCity</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>تواصل معنا</h4>
            <ul>
              <li><a href={`tel:${PHONE}`}>📞 {PHONE}</a></li>
              <li><a href={WA_LINK} target="_blank" rel="noreferrer">💬 واتساب</a></li>
              <li><a href="#final-contact">📧 راسلنا</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          © 2026 ماونتن فيو للتطوير العقاري — جميع الحقوق محفوظة
        </div>
      </footer>

      {/* ─── STICKY CTA ─── */}
      <div className="sticky-cta">
        <a href={`tel:${PHONE}`}>📞 اتصل بنا</a>
        <a href={WA_LINK} target="_blank" rel="noreferrer">💬 واتساب</a>
      </div>
    </>
  )
}
