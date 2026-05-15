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

  const whatsappNumber = '01021217002';
  const whatsappMessage = encodeURIComponent('السلام عليكم، أؤكد حضوري لكتب الكتاب والفرح.');

  const handleWhatsappRsvp = () => {
    window.open(`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, '_blank');
  };

  const handleSendWish = () => {
    if (!wishText.trim()) return;
    setWishSent(wishText.trim());
    setWishText('');
  };

  const CountdownCard = ({ label, value }) => (
    <div className="countdown-item">
      <div className="countdown-number">{formatTime(value)}</div>
      <div className="countdown-label">{label}</div>
    </div>
  );

  return (
    <div dir="rtl" className="page-container">
      <div className="background-layer" />
      <div className="arch-overlay">
        <div className="arch arch-left" />
        <div className="arch arch-right" />
      </div>

      <main className="content">
        <h1 className="hero-title">محمد & آية</h1>
        <p className="hero-description">
          بكل الحب والسعادة نتشرف بدعوتكم لمشاركتنا أجمل لحظات العمر تحت قباب وعرشان تحاكي قصص الأحلام.
        </p>

        <section className="cards-grid">
          <article className="event-card">
            <div className="event-label">كتابة الكتاب</div>
            <div className="event-date">الجمعة 29 / 05 / 2026</div>
            <div className="event-place">المسجد العمري</div>
            <div className="countdown-row">
              <CountdownCard label="أيام" value={engagementCountdown.days} />
              <CountdownCard label="ساعات" value={engagementCountdown.hours} />
              <CountdownCard label="دقائق" value={engagementCountdown.minutes} />
              <CountdownCard label="ثواني" value={engagementCountdown.seconds} />
            </div>
          </article>

          <article className="event-card">
            <div className="event-label">حفل الزفاف</div>
            <div className="event-date">الأربعاء 22 / 07 / 2026</div>
            <div className="event-place">قاعة الأندلس - الدور الأول</div>
            <div className="countdown-row">
              <CountdownCard label="أيام" value={weddingCountdown.days} />
              <CountdownCard label="ساعات" value={weddingCountdown.hours} />
              <CountdownCard label="دقائق" value={weddingCountdown.minutes} />
              <CountdownCard label="ثواني" value={weddingCountdown.seconds} />
            </div>
          </article>
        </section>

        <section className="hero-actions">
          <button type="button" className="action-primary" onClick={handleWhatsappRsvp}>
            سأحضر
          </button>
        </section>

        <section className="message-card">
          <p>أرسل أمنية جميلة للعروسين</p>
          <textarea
            className="wish-input"
            value={wishText}
            onChange={(event) => setWishText(event.target.value)}
            placeholder="اكتب هنا تمنياتك للعرسان"
          />
          <button type="button" className="action-primary" onClick={handleSendWish}>
            أرسل التهنئة
          </button>
          <div className="wish-detail">
            {wishSent ? `تم الإرسال! رسالتك: ${wishSent}` : 'لا توجد رسالة بعد شارك أمنياتك.'}
          </div>
        </section>

        <div className="footer-text">نتمنى لكم ليلة مليئة بالأمل والفرح.</div>
        <div className="copyright-note">© البشمهندس أحمد السعيد</div>
      </main>
    </div>
  );
}
