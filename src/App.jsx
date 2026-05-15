import React, { useState, useEffect } from 'react';

export default function RoyalWeddingInvitation() {
  const engagementDate = new Date('2026-05-29T20:00:00');
  const weddingDate = new Date('2026-07-22T20:00:00');

  const getTimeLeft = (targetDate) => {
    const difference = targetDate.getTime() - new Date().getTime();

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [engagementCountdown, setEngagementCountdown] = useState(
    getTimeLeft(engagementDate)
  );
  const [weddingCountdown, setWeddingCountdown] = useState(
    getTimeLeft(weddingDate)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setEngagementCountdown(getTimeLeft(engagementDate));
      setWeddingCountdown(getTimeLeft(weddingDate));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const CountdownCard = ({ label, value }) => (
    <div className="bg-white/10 backdrop-blur-xl border border-yellow-400/20 rounded-3xl p-5 min-w-[90px] shadow-2xl">
      <div className="text-3xl font-bold text-yellow-300">{value}</div>
      <div className="text-sm text-white/70 mt-2">{label}</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,215,0,0.15),transparent_40%)]"></div>

      <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center"></div>

      <div className="relative z-10 px-6 py-14 max-w-5xl mx-auto text-center">
        <div className="animate-pulse text-yellow-300 tracking-[10px] uppercase text-sm mb-6">
          Royal Wedding Invitation
        </div>

        <h1 className="text-6xl md:text-8xl font-black mb-4 bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-100 bg-clip-text text-transparent">
          محمد & آيه
        </h1>

        <div className="w-40 h-[2px] bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-8"></div>

        <p className="text-xl md:text-2xl leading-loose text-white/90 max-w-3xl mx-auto mb-14">
          بكل الحب والسعادة نتشرف بدعوتكم لمشاركتنا أجمل لحظات العمر،
          لنحتفل سويًا ببداية حكاية جديدة مليئة بالمودة والفرح.
        </p>

        <div className="grid md:grid-cols-2 gap-10 mb-16">
          <div className="bg-white/5 backdrop-blur-2xl border border-yellow-500/20 rounded-[32px] p-8 shadow-[0_0_50px_rgba(255,215,0,0.1)]">
            <div className="text-yellow-300 text-3xl mb-4">✨ كتب الكتاب ✨</div>
            <div className="text-2xl font-bold mb-2">29 / 5 / 2026</div>
            <div className="text-white/70 mb-8">المسجد العمري (البحري)</div>

            <div className="flex justify-center gap-4 flex-wrap">
              <CountdownCard label="يوم" value={engagementCountdown.days} />
              <CountdownCard label="ساعة" value={engagementCountdown.hours} />
              <CountdownCard label="دقيقة" value={engagementCountdown.minutes} />
              <CountdownCard label="ثانية" value={engagementCountdown.seconds} />
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-2xl border border-yellow-500/20 rounded-[32px] p-8 shadow-[0_0_50px_rgba(255,215,0,0.1)]">
            <div className="text-yellow-300 text-3xl mb-4">👑 حفل الزفاف 👑</div>
            <div className="text-2xl font-bold mb-2">22 / 7 / 2026</div>
            <div className="text-white/70 mb-8">قاعة الأندلس - الدور الأول</div>

            <div className="flex justify-center gap-4 flex-wrap">
              <CountdownCard label="يوم" value={weddingCountdown.days} />
              <CountdownCard label="ساعة" value={weddingCountdown.hours} />
              <CountdownCard label="دقيقة" value={weddingCountdown.minutes} />
              <CountdownCard label="ثانية" value={weddingCountdown.seconds} />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-500/10 via-white/5 to-yellow-500/10 border border-yellow-400/20 rounded-[40px] p-10 backdrop-blur-xl mb-12">
          <div className="text-3xl md:text-4xl font-bold text-yellow-200 mb-6 leading-relaxed">
            “وجودكم بيننا يزيد فرحتنا جمالًا ويجعل ليلتنا أكثر بهجة”
          </div>

          <div className="text-white/70 text-lg leading-loose">
            نتطلع لرؤيتكم ومشاركتكم أجمل الذكريات في ليلة لا تُنسى ✨
          </div>
        </div>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="px-10 py-4 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-200 text-black font-bold text-lg hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(255,215,0,0.5)]"
        >
          Save The Date
        </button>

        <div className="mt-16 text-white/40 text-sm tracking-widest">
          MADE WITH LOVE FOR MOHAMED & AYA
        </div>
      </div>
    </div>
  );
}
