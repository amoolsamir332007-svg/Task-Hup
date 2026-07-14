import React, { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import emailjs from "@emailjs/browser";
import "./Home.css";

const LightningIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);

const FilterIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
  </svg>
);

const ShieldIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

const MailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 4-10 8L2 4"/>
  </svg>
);

const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const Home = () => {
  const form = useRef();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_tng40gs",
        "template_h5x0tyt",
        form.current,
        "qLKq-5DrFG6b69Ks9"
      )
      .then(
        () => {
          alert("تم إرسال رسالتك بنجاح!");
          form.current.reset();
        },
        (error) => {
          alert("حدث خطأ في الإرسال، يرجى المحاولة لاحقاً.");
          console.log(error.text);
        }
      );
  };

  return (
    <div className="home-page">
      <header className="hero-section">
        <div className="hero-container">
          <div className="hero-text">
            <h1>نظّم مهامك، أنجز مشاريعك، وزد من إنتاجيتك اليومية</h1>
            <p>
              منصة <span>TaskHub</span> تمنحك التحكم الكامل بإدارة مهامك اليومية
              وأعمالك البرمجية بواجهة ذكية، بسيطة ومخصصة للمطورين والمبدعين.
            </p>
            <div className="hero-cta">
              <Link to="/signup" className="btn-cta-primary">
                ابدأ مجاناً الآن
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
                  <path d="M5 12h14"/>
                  <path d="m12 5 7 7-7 7"/>
                </svg>
              </Link>
              <Link to="/dashboard" className="btn-cta-secondary">
                شاهد لوحة التحكم
              </Link>
            </div>
            <div className="hero-social-proof">
              <div className="proof-item">
                <span className="proof-number">+١٠٠</span>
                <span className="proof-label">مستخدم نشط</span>
              </div>
              <div className="proof-divider" />
              <div className="proof-item">
                <span className="proof-number">٤.٩</span>
                <span className="proof-label">تقييم المستخدمين</span>
              </div>
              <div className="proof-divider" />
              <div className="proof-item">
                <span className="proof-number">+٥٠٠</span>
                <span className="proof-label">مهمة مكتملة</span>
              </div>
            </div>
          </div>

          <div className="hero-image-placeholder">
            <div className="mock-window">
              <div className="mock-header">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
              </div>
              <div className="mock-body">
                <p className="mock-comment">// لوحة تحكم TaskHub الذكية</p>
                <div className="mock-task-list">
                  <div className="mock-task done">
                    <span className="mock-check">✓</span>
                    <span>تهيئة بيئة المشروع</span>
                  </div>
                  <div className="mock-task done">
                    <span className="mock-check">✓</span>
                    <span>بناء واجهة المستخدم</span>
                  </div>
                  <div className="mock-task active">
                    <span className="mock-dot-indicator" />
                    <span>اختبار وحدات التطبيق</span>
                  </div>
                  <div className="mock-task">
                    <span className="mock-circle" />
                    <span>نشر الإصدار الأول</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="features-section">
        <div className="section-header">
          <span className="section-badge">المميزات</span>
          <h2>لماذا قمنا بتصميم TaskHub؟</h2>
          <p>
            تم بناء هذه المنصة لحل مشكلة تشتت المهام البرمجية واليومية وتقديم
            واجهة سريعة وخفيفة
          </p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <LightningIcon />
            </div>
            <h3>سرعة فائقة بالأداء</h3>
            <p>
              تم بناؤه باستخدام React SPA لضمان تنقل فوري بدون أي انتظار أو
              تحميل ممل للصفحات.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <FilterIcon />
            </div>
            <h3>تصفية ذكية للمهام</h3>
            <p>
              فرز مهامك حسب الأولوية وحالتها بنقرة واحدة من خلال فلاتر لوحة
              التحكم المتقدمة.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <ShieldIcon />
            </div>
            <h3>حماية كاملة للمسارات</h3>
            <p>
              بياناتك ومهامك محمية بالكامل بنظام حماية المسارات لمنع أي وصول غير
              مصرح به.
            </p>
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="section-header">
          <span className="section-badge">آراء المستخدمين</span>
          <h2>ماذا يقول مستخدمونا عن TaskHub؟</h2>
        </div>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>
            <p className="testimonial-text">
              "أفضل أداة لإدارة المهام استخدمتها على الإطلاق. بسيطة، سريعة، وتفي بالغرض."
            </p>
            <div className="testimonial-author">
              <div className="testimonial-avatar">أح</div>
              <div>
                <span className="testimonial-name">أحمد محمد</span>
                <span className="testimonial-role">مطور برمجيات</span>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>
            <p className="testimonial-text">
              "ساعدتني TaskHub في تنظيم مشاريعي البرمجية بشكل لم أتخيله."
            </p>
            <div className="testimonial-author">
              <div className="testimonial-avatar">سا</div>
              <div>
                <span className="testimonial-name">سارة خالد</span>
                <span className="testimonial-role">مصممة واجهات</span>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>
            <p className="testimonial-text">
              "الواجهة البسيطة والتصميم النظيف جعلاني أنتقل إليها من كل الأدوات الأخرى."
            </p>
            <div className="testimonial-author">
              <div className="testimonial-avatar">مح</div>
              <div>
                <span className="testimonial-name">محمد علي</span>
                <span className="testimonial-role">مدير مشروع</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section">
        <div className="section-header">
          <span className="section-badge">تواصل معنا</span>
          <h2>هل لديك أي استفسار؟</h2>
          <p>نحن هنا لمساعدتك وتلقي اقتراحاتك</p>
        </div>
        <div className="contact-container">
          <div className="contact-info">
            <div className="contact-info-item">
              <MailIcon />
              <span>support@taskhub.app</span>
            </div>
            <div className="contact-info-item">
              <PhoneIcon />
              <span>+٩٧٠ ٥٩٢ ١٢٣ ٤٥٦</span>
            </div>
          </div>
          <form ref={form} className="contact-form" onSubmit={sendEmail}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">الاسم الكامل</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="أدخل اسمك الكامل"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">البريد الإلكتروني</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="example@domain.com"
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="message">رسالتك</label>
              <textarea
                id="message"
                name="message"
                placeholder="اكتب رسالتك هنا..."
                rows="5"
                required
              />
            </div>
            <button type="submit" className="btn-submit">
              إرسال الرسالة
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
                <path d="M22 2 11 13"/>
                <path d="m22 2-7 20-4-9-9-4 20-7z"/>
              </svg>
            </button>
          </form>
        </div>
      </section>

      <footer className="footer-section">
        <div className="footer-container">
          <div className="footer-about">
            <h3>
              Task<span>Hub</span>
            </h3>
            <p>منصتك الأولى لإدارة المهام وتنظيم الوقت باحترافية وسهولة.</p>
          </div>
          <div className="footer-links">
            <h4>روابط سريعة</h4>
            <ul>
              <li><Link to="/">الرئيسية</Link></li>
              <li><Link to="/dashboard">لوحة التحكم</Link></li>
              <li><Link to="/signup">إنشاء حساب</Link></li>
              <li><Link to="/login">تسجيل الدخول</Link></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>المصادر</h4>
            <ul>
              <li><a href="#features">المميزات</a></li>
              <li><a href="#testimonials">آراء المستخدمين</a></li>
              <li><a href="#contact">تواصل معنا</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} TaskHub. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
