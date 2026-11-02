import { useEffect, useState } from 'react'
import {
  Menu, X, ChevronDown, ArrowUpRight, ArrowRight, BookOpen, ScrollText,
  GraduationCap, UsersRound, Phone, MapPin, Mail,
  Quote, Sparkles, Send, HeartHandshake, CalendarDays, CheckCircle2
} from 'lucide-react'
import { translations, type Lang } from './translations'

type Page = 'home' | 'about' | 'vedas' | 'curriculum' | 'admissions' | 'acharyas' | 'activities' | 'donations' | 'contact'

const images = {
  hero: 'https://images.unsplash.com/photo-1604608672516-8d9f5b4c9f0b?auto=format&fit=crop&w=1800&q=85',
  manuscript: 'https://images.unsplash.com/photo-1605648916361-9bc12ad6a569?auto=format&fit=crop&w=900&q=80',
  books: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80',
  temple: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=900&q=80',
  learning: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=900&q=80'
}

const pageKeys: Page[] = ['home', 'about', 'vedas', 'curriculum', 'admissions', 'acharyas', 'activities', 'donations', 'contact']
const basePath = import.meta.env.BASE_URL.replace(/^\/+|\/+$/g, '')
const pageFromPath = (): Page => {
  const pathname = window.location.pathname.replace(/^\/+|\/+$/g, '')
  const segment = basePath ? (pathname === basePath ? '' : pathname.startsWith(`${basePath}/`) ? pathname.slice(basePath.length + 1) : pathname) : pathname
  return pageKeys.includes(segment as Page) ? segment as Page : 'home'
}

export default function App() {
  const lang: Lang = 'mr'
  const [page, setPage] = useState<Page>(pageFromPath)
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const t = translations[lang]

  useEffect(() => {
    const onPopState = () => { setPage(pageFromPath()); setMenuOpen(false) }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    localStorage.setItem('vagish-language', lang)
    document.documentElement.lang = lang
    document.title = `${t.institute} | ${lang === 'mr' ? 'वेदविद्येचे जतन' : 'Vedic Learning'}`
  }, [lang, t.institute])

  const go = (target: Page) => {
    if (page !== target) window.history.pushState({}, '', `${import.meta.env.BASE_URL}${target === 'home' ? '' : target}`)
    setPage(target)
    setMenuOpen(false)
    setSubmitted(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navPages = pageKeys
  const navLabels = ['Home', 'About Us', 'Vedas & Shakhas', 'Curriculum', 'Admissions', 'Acharyas & Student Life', 'Activities', 'Donations & Support', 'Contact']

  return (
    <div className="site-shell">
      <div className="topbar">
        <div className="container topbar-inner">
          <span className="topbar-blessing">॥ श्रीगुरुभ्यो नमः ॥</span>
        </div>
      </div>
      <header className="header">
        <div className="container header-inner">
          <button className="brand" onClick={() => go('home')} aria-label="Home">
            <img className="brand-seal" src="/vagish-logo.jpeg" alt="वागीश वेद विज्ञान संस्था" />
            <span className="brand-copy"><strong>वागीश वेदविज्ञान संस्था</strong></span>
          </button>
          <nav id="main-navigation" className={`nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
            {navPages.map((p, i) => (
              <button key={p} className={`nav-link ${page === p ? 'active' : ''}`} onClick={() => go(p)}>{navLabels[i]}</button>
            ))}
            <button className="mobile-admission" onClick={() => go('admissions')}>Enquire About Admission</button>
          </nav>
          <div className="header-actions">
            <button className="header-cta" onClick={() => go('admissions')}>Enquire About Admission<ArrowUpRight size={15} /></button>
            <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
      </header>

      {page === 'home' ? (
        <>
          <section className="hero">
            <div className="hero-photo" />
            <div className="hero-overlay" />
            <div className="container hero-content">
              <div className="hero-copy">
                <div className="eyebrow light"><span className="eyebrow-line" />{t.eyebrow}</div>
                <div className="sanskrit">{t.blessing}</div>
                <h1>{t.heroTitle}</h1>
                <p>{t.heroText}</p>
                <div className="hero-actions">
                  <button className="button button-gold" onClick={() => go('admissions')}>Enquire About Admission<ArrowUpRight size={17} /></button>
                  <button className="button button-outline" onClick={() => go('curriculum')}>Explore Courses<ArrowRight size={17} /></button>
                </div>
                <div className="hero-note"><span className="note-icon"><Sparkles size={17} /></span><span>{lang === 'mr' ? 'श्रुतीपरंपरेचा आदर · ज्ञानाचा अखंड प्रवाह' : 'Honouring oral tradition · Keeping knowledge alive'}</span></div>
              </div>
            </div>
            <div className="hero-bottom"><div className="container hero-bottom-inner"><span>{lang === 'mr' ? 'परंपरा • साधना • ज्ञान' : 'Tradition • Practice • Knowledge'}</span><span>01 / 04</span></div></div>
          </section>

          <section className="intro section-pad">
            <div className="container intro-grid">
              <div className="intro-image-wrap">
                <img src={images.manuscript} alt={lang === 'mr' ? 'प्राचीन ग्रंथ आणि हस्तलिखिते' : 'Ancient books and manuscripts'} />
                <div className="image-caption"><span className="caption-symbol">ॐ</span><span>{lang === 'mr' ? 'ज्ञानपरंपरेचा वारसा' : 'A legacy of knowledge'}</span></div>
                <div className="vertical-label">{lang === 'mr' ? 'सनातन विद्या' : 'TIMELESS WISDOM'}</div>
              </div>
              <div className="intro-copy">
                <div className="eyebrow"><span className="eyebrow-line" />{t.aboutLabel}</div>
                <h2>{t.aboutTitle}</h2>
                <p className="lead">{t.aboutText}</p>
                <div className="intro-quote"><Quote size={23} /><p>{lang === 'mr' ? 'विद्या ही केवळ अभ्यास नसून ती जीवनाला दिशा देणारी साधना आहे.' : 'Learning is more than study; it is a practice that gives direction to life.'}</p></div>
                <button className="text-link" onClick={() => go('about')}>Learn More<ArrowRight size={17} /></button>
              </div>
            </div>
          </section>

          <section className="study-section section-pad">
            <div className="container">
              <div className="section-heading centered">
                <div className="eyebrow"><span className="eyebrow-line" />{t.studyLabel}<span className="eyebrow-line" /></div>
                <h2>{t.studyTitle}</h2>
                <p>{lang === 'mr' ? 'प्रत्येक शाखेची वैशिष्ट्ये जाणून घ्या.' : 'Discover the distinct traditions and learning areas.'}</p>
              </div>
              <div className="study-grid">
                {t.studies.map((study, i) => {
                  const Icon = [ScrollText, BookOpen, GraduationCap, Sparkles][i]
                  return <article className="study-card" key={study.name}>
                    <div className="study-card-top"><span className="card-number">0{i + 1}</span><span className="study-icon"><Icon size={23} strokeWidth={1.5} /></span></div>
                    <h3>{study.name}</h3><p>{study.desc}</p>
                    <button className="card-link" onClick={() => go('vedas')}>View Details<ArrowUpRight size={16} /></button>
                  </article>
                })}
              </div>
              <p className="availability-note">{lang === 'mr' ? '* प्रत्यक्ष उपलब्ध अध्यापन व संदर्भसाहित्याची माहिती संस्थेकडून निश्चित करून भरावी.' : '* Course and study material availability may change; contact the पाठशाळा for current details.'}</p>
            </div>
          </section>

          <section className="mission section-pad">
            <div className="mission-image"><img src={images.temple} alt={lang === 'mr' ? 'भारतीय मंदिर स्थापत्य' : 'Indian temple architecture'} /></div>
            <div className="mission-content">
              <div className="eyebrow light"><span className="eyebrow-line" />{t.goalsLabel}</div>
              <h2>{t.goalsTitle}</h2>
              <ul>{t.goals.map((goal, i) => <li key={goal}><span className="goal-check"><CheckCircle2 size={18} /></span><span>{goal}</span></li>)}</ul>
              <button className="button button-gold" onClick={() => go('about')}>Learn More<ArrowRight size={16} /></button>
            </div>
          </section>

          <section className="admission-band">
            <div className="container admission-band-inner">
              <div><div className="eyebrow light"><span className="eyebrow-line" />{lang === 'mr' ? 'प्रवेश चौकशी' : 'ADMISSIONS'}</div><h2>{t.admissionTitle}</h2><p>{t.admissionText}</p></div>
              <button className="button button-light" onClick={() => go('admissions')}>Enquire About Admission<ArrowUpRight size={17} /></button>
            </div>
          </section>
        </>
      ) : (
        <InnerPage page={page} lang={lang} t={t} go={go} submitted={submitted} setSubmitted={setSubmitted} />
      )}

      <footer className="footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <div className="footer-logo"><img src="/vagish-logo.jpeg" alt="वागीश वेद विज्ञान संस्था" /></div>
            <h3>वागीश वेदविज्ञान संस्था</h3><p>|| स्वाध्यायान्मा प्रमदः ||</p>
          </div>
          <div className="footer-nav"><h4>Quick Links</h4>{navPages.map((p, i) => <button key={p} onClick={() => go(p)}>{navLabels[i]}</button>)}</div>
          <div className="footer-contact"><h4>Contact Information</h4><p><Phone size={16} /> <span>94213 59612</span></p><p><MapPin size={16} /> <span>{t.addressValue}</span></p><p><Mail size={16} /> <span>{t.emailValue}</span></p></div>
        </div>
        <div className="footer-bottom"><div className="container footer-bottom-inner"><span>© {new Date().getFullYear()} {t.institute}. All Rights Reserved</span><span>श्रद्धा • संस्कृती • अध्ययन</span></div></div>
      </footer>
      <button className="floating-contact" aria-label="Contact" onClick={() => go('contact')}><Phone size={19} /></button>
    </div>
  )
}

function InnerPage({ page, lang, t, go, submitted, setSubmitted }: {
  page: Page; lang: Lang; t: typeof translations[Lang]; go: (p: Page) => void;
  submitted: boolean; setSubmitted: (v: boolean) => void
}) {
  const titleMap: Record<Page, string> = {
    home: 'Home', about: 'About Us', vedas: 'Vedas & Shakhas', curriculum: 'Curriculum',
    admissions: 'Admissions', acharyas: 'Acharyas & Student Life', activities: 'Activities',
    donations: 'Donations & Support', contact: 'Contact'
  }
  const introMap: Record<Page, string> = {
    home: t.heroText, about: t.pageAboutText, vedas: t.pageAboutText, curriculum: t.pageAboutText,
    admissions: t.admissionText, acharyas: t.acharyaText, activities: t.activityText,
    donations: t.donationText, contact: t.contactText
  }
  const isForm = page === 'admissions' || page === 'contact'
  return <main className="inner-page">
    <section className="page-hero"><div className="container"><div className="eyebrow light"><span className="eyebrow-line" />{t.institute}</div><h1>{titleMap[page]}</h1><p>{introMap[page]}</p><div className="breadcrumbs"><button onClick={() => go('home')}>Home</button><span>/</span><span>{titleMap[page]}</span></div></div></section>
    <section className="section-pad inner-content"><div className="container">
      {page === 'about' && <div className="content-two-col"><img className="content-image" src={images.learning} alt={lang === 'mr' ? 'अध्ययन आणि ग्रंथ' : 'Study and books'} /><div><div className="eyebrow"><span className="eyebrow-line" />{t.aboutLabel}</div><h2>{t.aboutTitle}</h2><p className="lead">{t.aboutText}</p><h3>{lang === 'mr' ? 'ध्येय व उद्दिष्टे' : 'Vision and Objectives'}</h3><ul className="check-list">{t.goals.map(x => <li key={x}><CheckCircle2 size={18}/>{x}</li>)}</ul></div></div>}
      {page === 'about' && <InstituteInformation />}
      {page === 'vedas' && <div className="detail-grid">{t.studies.map((s, i) => <article className="detail-card" key={s.name}><span className="detail-number">0{i+1}</span><h2>{s.name}</h2><p>{s.desc}</p><h4>{lang === 'mr' ? 'या विभागात' : 'About this study area'}</h4><p>{lang === 'mr' ? 'परिचय, संहितेची रचना, पाठपद्धती, संबंधित ग्रंथ, अभ्यासाची पातळी आणि उपलब्ध संदर्भसाहित्य.' : 'Explore the tradition, structure, recitation methods, and related texts for this area of study.'}</p></article>)}</div>}
      {page === 'curriculum' && <div className="curriculum-list">{t.curriculum.map(([name, desc], i) => <article className="curriculum-row" key={name}><span className="curriculum-icon">{i+1}</span><div><h3>{name}</h3><p>{desc}</p></div><BookOpen size={22} /></article>)}<p className="notice">{lang === 'mr' ? 'अभ्यासक्रमाचा कालावधी, तास, परीक्षा व प्रमाणपत्राची माहिती प्रत्यक्ष व्यवस्थेनुसार भरावी.' : 'Course schedules and assessment details may vary. Contact the institute for current information.'}</p></div>}
      {page === 'admissions' && <div className="admission-layout"><div><div className="eyebrow"><span className="eyebrow-line" />{lang === 'mr' ? 'प्रवेशाचे टप्पे' : 'HOW TO APPLY'}</div><h2>{lang === 'mr' ? 'प्रवेश कसा घ्यावा?' : 'Admission Process'}</h2><div className="steps">{t.admissionSteps.map((step, i) => <div className="step" key={step}><span>{`0${i+1}`}</span><p>{step}</p></div>)}</div><p className="notice">{lang === 'mr' ? 'वयोमर्यादा, शुल्क, शिष्यवृत्ती व निवासव्यवस्थेची माहिती संस्थेकडून निश्चित करावी.' : 'Confirm age requirements, fees, scholarships, and accommodation details with the institution.'}</p></div><EnquiryForm lang={lang} t={t} submitted={submitted} setSubmitted={setSubmitted} /></div>}
      {page === 'acharyas' && <div className="content-two-col"><img className="content-image" src={images.books} alt={lang === 'mr' ? 'ग्रंथ आणि अध्ययन साहित्य' : 'Books and study materials'} /><div><div className="eyebrow"><span className="eyebrow-line" />{t.pageAcharyas}</div><h2>{lang === 'mr' ? 'गुरु-शिष्य परंपरा' : 'The गुरु–शिष्य परंपरा'}</h2><p className="lead">{t.acharyaText}</p><p className="notice">{lang === 'mr' ? 'आचार्यांची नावे, परिचय आणि छायाचित्रे त्यांच्या संमतीनंतरच प्रकाशित करावीत.' : 'For details about the आचार्य and student life, please contact the institute.'}</p></div></div>}
      {page === 'activities' && <div><div className="gallery-grid">{[images.hero, images.learning, images.books, images.temple].map((img, i) => <div className="gallery-item" key={img}><img src={img} alt={`${t.pageActivities} ${i+1}`} /><span>{[lang === 'mr' ? 'वेदाध्ययन' : 'Vedic learning', lang === 'mr' ? 'स्वाध्याय' : 'Self-study', lang === 'mr' ? 'ग्रंथपरंपरा' : 'Scriptural tradition', lang === 'mr' ? 'संस्कृती' : 'Culture'][i]}</span></div>)}</div><p className="notice">{t.galleryNote}</p></div>}
      {page === 'donations' && <div className="donation-grid">{[
        [lang === 'mr' ? 'अन्नदान' : 'Annadan', lang === 'mr' ? 'विद्यार्थ्यांच्या भोजनव्यवस्थेसाठी सहकार्य.' : 'Support meal arrangements for students.'],
        [lang === 'mr' ? 'ग्रंथदान' : 'Granthadan', lang === 'mr' ? 'वेद, संस्कृत व शास्त्रविषयक ग्रंथांचे दान.' : 'Donate Vedic, Sanskrit, and scripture books.'],
        [lang === 'mr' ? 'विद्यार्थी साहाय्य' : 'Student Support', lang === 'mr' ? 'विद्यार्थ्यांच्या अध्ययनासाठी मदत.' : 'Help students with their educational needs.'],
        [lang === 'mr' ? 'पायाभूत सुविधा' : 'Infrastructure', lang === 'mr' ? 'अध्ययन व इतर सुविधांच्या विकासासाठी सहकार्य.' : 'Support learning facilities and infrastructure.']
      ].map(([name, desc], i) => <article className="donation-card" key={name}><HeartHandshake size={27}/><h3>{name}</h3><p>{desc}</p></article>)}<p className="notice full-width">{t.donationText}</p></div>}
      {page === 'contact' && <div className="contact-layout"><div className="contact-card"><div className="eyebrow"><span className="eyebrow-line" />{t.institute}</div><h2>{t.contactTitle}</h2><p>{t.contactText}</p><div className="contact-item"><span><UsersRound size={19}/></span><div><small>{t.contactPerson}</small><strong>{t.contactPeople}</strong></div></div><div className="contact-item"><span><Phone size={19}/></span><div><small>{t.phone}</small><strong>94213 59612</strong></div></div><div className="contact-item"><span><MapPin size={19}/></span><div><small>{t.address}</small><strong>{t.addressValue}</strong></div></div><div className="contact-item"><span><Mail size={19}/></span><div><small>{t.email}</small><strong>{t.emailValue}</strong></div></div></div><EnquiryForm lang={lang} t={t} submitted={submitted} setSubmitted={setSubmitted} /></div>}
    </div></section>
  </main>
}

function InstituteInformation() {
  return <section className="institute-information" aria-label="संस्थेची माहिती">
    <div className="student-count-card">
      <span>वेदपाठशाळा</span>
      <strong>८</strong>
      <p>संस्थेतील एकूण विद्यार्थी</p>
    </div>
    <div className="institute-motto">
      <span>संस्थेचे ब्रीदवाक्य</span>
      <h2>“वेदो खिलो धर्म मूलम्”</h2>
    </div>
    <div className="institute-facts">
      <h2>संस्थेची वैशिष्ट्ये</h2>
      <p>संस्थेत प्रामुख्याने वेदपाठशाळा आणि ज्योतिषाचे शिक्षण दिले जाते.</p>
      <ul>
        <li>वेदपाठशाळेत एकूण ८ कुमारवयीन विद्यार्थी शिक्षण घेत आहेत.</li>
        <li>विद्यार्थ्यांना शालेय शिक्षणासह वेदपाठशाळेत वेदाध्ययनही दिले जाते.</li>
        <li>चार प्रमुख वेद म्हणजे ऋग्वेद, यजुर्वेद, सामवेद आणि अथर्ववेद.</li>
        <li>ऋग्वेदी आणि यजुर्वेदी शाखा वेदपरंपरेचा भाग आहेत. भारतातील काही शाखा दुर्मिळ आहेत. मैत्रायणी ही यजुर्वेदाची एक शाखा आहे.</li>
      </ul>
    </div>
  </section>
}

function EnquiryForm({ lang, t, submitted, setSubmitted }: {
  lang: Lang; t: typeof translations[Lang]; submitted: boolean; setSubmitted: (v: boolean) => void
}) {
  const [course, setCourse] = useState('')
  return <form className="enquiry-form" onSubmit={e => { e.preventDefault(); setSubmitted(true) }}>
    <div className="form-heading"><span><Send size={20}/></span><div><h3>{lang === 'mr' ? 'प्रवेश चौकशी अर्ज' : 'Admission Enquiry'}</h3><p>{lang === 'mr' ? 'खालील माहिती भरा' : 'Fill in your details'}</p></div></div>
    {submitted ? <div className="form-success"><CheckCircle2 size={25}/><strong>{lang === 'mr' ? 'धन्यवाद!' : 'Thank you!'}</strong><p>{lang === 'mr' ? 'तुमची चौकशी पाठवली गेलेली नाही. कृपया फोनवरून संस्थेशी संपर्क साधा.' : 'Your enquiry has not been sent. Please call the institute to get in touch.'}</p></div> : <>
      <label>{t.formName}<input required placeholder={lang === 'mr' ? 'पूर्ण नाव लिहा' : 'Enter full name'} /></label>
      <label>{t.formPhone}<input required type="tel" pattern="[0-9+\-\s]{10,15}" placeholder="+91" /></label>
      <label>{t.formCourse}<select required value={course} onChange={e => setCourse(e.target.value)}><option value="">{t.selectCourse}</option>{t.courseOptions.map(c => <option key={c} value={c}>{c}</option>)}</select></label>
      <label>{t.formMessage}<textarea rows={3} placeholder={lang === 'mr' ? 'तुमचा संदेश (ऐच्छिक)' : 'Your message (optional)'} /></label>
      <button className="button button-maroon form-submit" type="submit">Submit Enquiry<ArrowRight size={17}/></button>
      <p className="form-note">{t.formNote}</p>
    </>}
  </form>
}
