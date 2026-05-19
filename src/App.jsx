import React, { useEffect, useMemo, useState } from 'react';
import './App.css';

function formatTime(value) {
  return String(value).padStart(2, '0');
}

function getTimeLeft(targetDate) {
  const difference = targetDate.getTime() - Date.now();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function CountdownBlock({ values }) {
  return (
    <div className="countdown-grid">
      <div className="countdown-card gold-card">
        <span>أيام</span>
        <strong>{formatTime(values.days)}</strong>
      </div>
      <div className="countdown-card">
        <span>ساعة</span>
        <strong>{formatTime(values.hours)}</strong>
      </div>
      <div className="countdown-card">
        <span>دقيقة</span>
        <strong>{formatTime(values.minutes)}</strong>
      </div>
      <div className="countdown-card countdown-large">
        <span>ثانية</span>
        <strong>{formatTime(values.seconds)}</strong>
      </div>
    </div>
  );
}

export default function RoyalWeddingInvitation() {
  const engagementDate = useMemo(() => new Date('2026-05-29T20:00:00'), []);
  const weddingDate = useMemo(() => new Date('2026-07-22T20:00:00'), []);

  const [engagementCountdown, setEngagementCountdown] = useState(getTimeLeft(engagementDate));
  const [weddingCountdown, setWeddingCountdown] = useState(getTimeLeft(weddingDate));
  const [wishText, setWishText] = useState('');
  const [wishSent, setWishSent] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setEngagementCountdown(getTimeLeft(engagementDate));
      setWeddingCountdown(getTimeLeft(weddingDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [engagementDate, weddingDate]);

  const whatsappNumber = '201021217002';
  const whatsappMessage = encodeURIComponent('السلام عليكم، أؤكد حضوري لكتب الكتاب والفرح.');

  const handleWhatsappRsvp = () => {
    window.open(`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, '_blank');
  };

  const handleSendWish = () => {
    if (!wishText.trim()) return;
    setWishSent(wishText.trim());
    setWishText('');
  };

  return (
    <div dir="rtl" className="page-container">
      <div className="background-layer" />
      <div className="light-ring" />
      <div className="sparkle-top" />

      <main className="content">
        <div className="headline-bar">Royal Wedding Invitation</div>

        <section className="hero-panel">
          <p className="hero-caption">بكل الحب والسعادة نتشرف بدعوتكم لمشاركتنا أجمل لحظات العمر</p>
          <h1 className="hero-title">محمد & آية</h1>
        </section>

        <section className="cards-grid">
          <article className="event-card">
            <div className="event-top">
              <span className="event-tag">✨ كتب الكتاب ✨</span>
              <div className="event-meta">المسجد العمري</div>
            </div>
            <div className="event-date">29 / 5 / 2026</div>
            <CountdownBlock values={engagementCountdown} />
          </article>

          <article className="event-card">
            <div className="event-top">
              <span className="event-tag">✨ حفل الزفاف ✨</span>
              <div className="event-meta">قاعة الأندلس - الدور الأول</div>
            </div>
            <div className="event-date">22 / 7 / 2026</div>
            <CountdownBlock values={weddingCountdown} />
          </article>
        </section>

        <section className="actions-panel">
          <p className="actions-text">نتطلع لرؤيتكم ومشاركتكم أجمل الذكريات في ليلة لا تُنسى ✨</p>
          <button type="button" className="action-primary" onClick={handleWhatsappRsvp}>
            سأحضر
          </button>
        </section>

        <section className="wish-panel">
          <div className="wish-card">
            <p>أرسل أمنية جميلة للعروسين</p>
            <textarea
              className="wish-input"
              value={wishText}
              onChange={(event) => setWishText(event.target.value)}
              placeholder="اكتب هنا تمنياتك للعرسان"
            />
            <button type="button" className="action-secondary" onClick={handleSendWish}>
              أرسل التهنئة
            </button>
            <p className="wish-status">
              {wishSent ? `تم الإرسال! رسالتك: ${wishSent}` : 'لا توجد رسالة بعد، شارك أمنياتك معنا.'}
            </p>
          </div>
        </section>

        <section className="footer-panel">
          <p className="footer-quote">"وجودكم بيننا يزيد فرحتنا جمالًا، ليلتنا أكثر بهجة."</p>
          <p className="footer-note">Made by Engineer Ahmed El-Saeed</p>
        </section>
      </main>
    </div>
  );
}
