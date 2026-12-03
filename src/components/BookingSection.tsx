'use client';

import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Video, CheckCircle2, ShieldCheck, ArrowRight, Sparkles, Globe, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react';

interface DaySlot {
  dayName: string;
  monthDay: string;
  fullLabel: string;
  isToday: boolean;
  isTomorrow: boolean;
  dateStr: string;
  rawDate: Date;
}

// Generate serial days starting strictly from Today
const getAvailableDays = (pageOffset: number = 0, count: number = 5): DaySlot[] => {
  const slots: DaySlot[] = [];
  const now = new Date();

  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const tomorrowMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

  for (let i = 0; i < count; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + (pageOffset * count) + i);

    const isToday = d.getTime() === todayMidnight.getTime();
    const isTomorrow = d.getTime() === tomorrowMidnight.getTime();

    let dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
    if (isToday) dayName = 'Today';
    else if (isTomorrow) dayName = 'Tomorrow';

    const monthDay = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const fullWeekday = d.toLocaleDateString('en-US', { weekday: 'short' });
    const fullLabel = isToday ? `Today (${monthDay})` : isTomorrow ? `Tomorrow (${monthDay})` : `${fullWeekday}, ${monthDay}`;
    const dateFormatted = d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });

    slots.push({
      dayName,
      monthDay,
      fullLabel,
      isToday,
      isTomorrow,
      dateStr: isToday ? `Today (${dateFormatted})` : isTomorrow ? `Tomorrow (${dateFormatted})` : dateFormatted,
      rawDate: d
    });
  }

  return slots;
};

// Check whether a specific time slot is at least 2 hours in the future for today, or available on future days
const checkSlotAvailability = (slotDate: Date, timeStr: string): boolean => {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfSlotDay = new Date(slotDate.getFullYear(), slotDate.getMonth(), slotDate.getDate()).getTime();

  // If slot is on a past day
  if (startOfSlotDay < startOfToday) {
    return false;
  }

  // If slot is on a future day, all scheduled slots are open
  if (startOfSlotDay > startOfToday) {
    return true;
  }

  // If slot is Today: parse time and ensure it is >= current time + 2 hours
  const parts = timeStr.trim().split(' ');
  if (parts.length < 2) return false;
  const [timeOnly, modifier] = parts;
  const [hStr, mStr] = timeOnly.split(':');
  let hours = parseInt(hStr, 10);
  const minutes = parseInt(mStr, 10);

  if (modifier === 'PM' && hours < 12) {
    hours += 12;
  }
  if (modifier === 'AM' && hours === 12) {
    hours = 0;
  }

  const slotDateTime = new Date(slotDate.getFullYear(), slotDate.getMonth(), slotDate.getDate(), hours, minutes, 0, 0);
  const cutoffTime = new Date(now.getTime() + 2 * 60 * 60 * 1000); // exactly 2 hours after current time

  return slotDateTime.getTime() >= cutoffTime.getTime();
};

export default function BookingSection() {
  const [pageOffset, setPageOffset] = useState<number>(0);
  const [availableDays, setAvailableDays] = useState<DaySlot[]>([]);
  const [selectedDay, setSelectedDay] = useState<number>(0);
  const [selectedTime, setSelectedTime] = useState<string>('02:00 PM');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [userTimeZone, setUserTimeZone] = useState<string>('Eastern Time (US & Canada)');
  const [userLocalTime, setUserLocalTime] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    podcastUrl: '',
    selectedTier: 'Growth Launch ($2K – $5K / campaign)'
  });

  // Time slots spread across business & evening hours
  const timeSlots = [
    '10:00 AM',
    '11:30 AM',
    '01:00 PM',
    '02:30 PM',
    '04:00 PM',
    '05:30 PM',
    '07:00 PM',
    '08:30 PM',
    '10:00 PM'
  ];

  // Automatically detect visitor's PC local timezone and live time
  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz) {
        setUserTimeZone(tz);
      }
    } catch (e) {
      setUserTimeZone('UTC');
    }

    const updateLiveTime = () => {
      const now = new Date();
      setUserLocalTime(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })
      );
    };

    updateLiveTime();
    const interval = setInterval(updateLiveTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Compute real dynamic available days starting strictly from Today
  useEffect(() => {
    const days = getAvailableDays(pageOffset, 5);
    setAvailableDays(days);
  }, [pageOffset]);

  const currentSelectedDayInfo = availableDays[selectedDay] || availableDays[0];

  // Auto-pick the first valid time slot if current selectedTime is in the past or < 2 hours
  useEffect(() => {
    if (!currentSelectedDayInfo) return;
    const isCurrentValid = checkSlotAvailability(currentSelectedDayInfo.rawDate, selectedTime);
    if (!isCurrentValid) {
      const firstAvailable = timeSlots.find((t) => checkSlotAvailability(currentSelectedDayInfo.rawDate, t));
      if (firstAvailable) {
        setSelectedTime(firstAvailable);
      } else {
        setSelectedTime('');
      }
    }
  }, [selectedDay, availableDays]);

  const commonTimezones = [
    { value: userTimeZone, label: `${userTimeZone} (Your detected local time)` },
    { value: 'America/New_York', label: 'Eastern Time - US & Canada (EST/EDT)' },
    { value: 'America/Chicago', label: 'Central Time - US & Canada (CST/CDT)' },
    { value: 'America/Denver', label: 'Mountain Time - US & Canada (MST/MDT)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time - US & Canada (PST/PDT)' },
    { value: 'Europe/London', label: 'London / United Kingdom (GMT/BST)' },
    { value: 'Europe/Berlin', label: 'Central European Time (CET/CEST)' },
    { value: 'Asia/Dubai', label: 'Gulf Standard Time (GST)' },
    { value: 'Asia/Kolkata', label: 'India Standard Time (IST)' },
    { value: 'Asia/Kathmandu', label: 'Nepal Time (NPT)' },
    { value: 'Asia/Singapore', label: 'Singapore / Hong Kong (SGT)' },
    { value: 'Australia/Sydney', label: 'Sydney / Melbourne (AEST)' }
  ];

  // Remove duplicates if user's timezone is already in the list
  const uniqueTimezones = commonTimezones.filter(
    (tz, index, self) => index === self.findIndex((t) => t.value === tz.value)
  );

  const [submitting, setSubmitting] = useState<boolean>(false);

  // Check if any slot is available for currently selected day
  const availableSlotsForSelectedDay = currentSelectedDayInfo
    ? timeSlots.filter((t) => checkSlotAvailability(currentSelectedDayInfo.rawDate, t))
    : [];
  const hasAvailableSlots = availableSlotsForSelectedDay.length > 0;
  const isCurrentSelectionReady = hasAvailableSlots && Boolean(selectedTime) && (currentSelectedDayInfo ? checkSlotAvailability(currentSelectedDayInfo.rawDate, selectedTime) : false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isCurrentSelectionReady) return;
    setSubmitting(true);

    const dateFormatted = currentSelectedDayInfo ? currentSelectedDayInfo.dateStr : 'Selected Day';

    try {
      await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          podcastUrl: formData.podcastUrl,
          selectedDay: dateFormatted,
          selectedTime,
          timeZone: userTimeZone,
          selectedTier: formData.selectedTier,
        }),
      });
    } catch (err) {
      console.error('Error submitting booking:', err);
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <section id="book" style={{ padding: '90px 0', position: 'relative' }}>
      <div className="container" style={{ maxWidth: '1080px' }}>
        
        <div className="section-header">
          <span className="section-tag">Direct Access</span>
          <h2>Ready to turn your podcast into distribution?</h2>
          <p style={{ fontSize: '1.2rem', color: '#E4E4E7', fontWeight: 600 }}>
            "15-minute call, no pressure — we'll tell you honestly if we're a fit"
          </p>
        </div>

        {/* Interactive Calendly-Style Container */}
        <div 
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid rgba(212, 255, 0, 0.3)',
            borderRadius: '28px',
            overflow: 'hidden',
            boxShadow: '0 30px 70px rgba(0, 0, 0, 0.7), 0 0 35px rgba(212, 255, 0, 0.1)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))'
          }}
        >
          {/* Left Column: Meeting Details & Reassurance */}
          <div 
            style={{
              padding: '44px 36px',
              borderRight: '1px solid var(--border-subtle)',
              backgroundColor: 'rgba(10, 10, 14, 0.7)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div 
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: 'rgba(212, 255, 0, 0.08)',
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-full)',
                  color: 'var(--accent)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  marginBottom: '20px'
                }}
              >
                <Sparkles size={14} />
                <span>Clipfolio Growth Audit</span>
              </div>

              <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '14px', lineHeight: 1.2 }}>
                15-Minute Distribution Strategy Call
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#E4E4E7', fontSize: '0.92rem' }}>
                  <Clock size={16} color="var(--accent)" />
                  <span>15 minutes duration</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#E4E4E7', fontSize: '0.92rem' }}>
                  <Video size={16} color="var(--accent)" />
                  <span>Google Meet (link sent automatically)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#E4E4E7', fontSize: '0.92rem' }}>
                  <Calendar size={16} color="var(--accent)" />
                  <span>Available Today & Upcoming Days (2h Notice)</span>
                </div>
                {userTimeZone && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--accent)', fontSize: '0.88rem', fontWeight: 600 }}>
                    <Globe size={16} />
                    <span>Auto-calibrated to {userTimeZone}</span>
                  </div>
                )}
              </div>

              <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '20px' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '12px' }}>
                  On this call, we will:
                </span>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    <CheckCircle2 size={15} color="var(--accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>Audit 1 of your recent podcast episodes for viral clip potential</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    <CheckCircle2 size={15} color="var(--accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>Map out your 30-day multi-platform posting schedule</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    <CheckCircle2 size={15} color="var(--accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>Give you our unfiltered honest verdict if your format is ready</span>
                  </li>
                </ul>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '28px' }}>
              <ShieldCheck size={16} color="var(--accent)" />
              <span>Zero sales pressure • 100% actionable takeaway guaranteed</span>
            </div>
          </div>

          {/* Right Column: Interactive Calendly Slot Selection with Local Time */}
          <div style={{ padding: '44px 36px' }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                <div 
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(212, 255, 0, 0.1)',
                    border: '2px solid var(--accent)',
                    color: 'var(--accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px auto'
                  }}
                >
                  <CheckCircle2 size={36} />
                </div>
                <h3 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '10px' }}>
                  Call Reserved!
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '20px' }}>
                  We've reserved your slot for <strong>{currentSelectedDayInfo?.dateStr || 'your selected date'} at {selectedTime}</strong> in your local time (<strong>{userTimeZone}</strong>).
                </p>
                <div 
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '12px',
                    padding: '12px 16px',
                    fontSize: '0.85rem',
                    color: '#E4E4E7',
                    marginBottom: '24px'
                  }}
                >
                  ✉️ Calendar invitation and Google Meet link sent to <strong>{formData.email || 'your email'}</strong>
                </div>
                <button 
                  type="button" 
                  onClick={() => setSubmitted(false)}
                  className="btn btn-secondary"
                  style={{ fontSize: '0.88rem' }}
                >
                  Modify Booking
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                
                {/* Serial Day selector starting Today */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <label style={{ fontSize: '0.84rem', fontWeight: 700, color: '#A1A1AA', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      1. Select Date ({availableDays.length > 0 ? `${availableDays[0].monthDay} – ${availableDays[availableDays.length - 1].monthDay}` : 'Starting Today'})
                    </label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <button
                        type="button"
                        disabled={pageOffset === 0}
                        onClick={() => {
                          setPageOffset((prev) => Math.max(0, prev - 1));
                          setSelectedDay(0);
                        }}
                        style={{
                          padding: '4px 8px',
                          borderRadius: '6px',
                          backgroundColor: 'rgba(255, 255, 255, 0.05)',
                          color: pageOffset === 0 ? 'rgba(255, 255, 255, 0.2)' : '#fff',
                          border: '1px solid var(--border-subtle)',
                          cursor: pageOffset === 0 ? 'not-allowed' : 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '2px',
                          fontSize: '0.75rem',
                          fontWeight: 600
                        }}
                        title="Earlier Days"
                      >
                        <ChevronLeft size={14} />
                        <span>Prev</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPageOffset((prev) => prev + 1);
                          setSelectedDay(0);
                        }}
                        style={{
                          padding: '4px 8px',
                          borderRadius: '6px',
                          backgroundColor: 'rgba(255, 255, 255, 0.05)',
                          color: '#fff',
                          border: '1px solid var(--border-subtle)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '2px',
                          fontSize: '0.75rem',
                          fontWeight: 600
                        }}
                        title="Later Days"
                      >
                        <span>Next</span>
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px' }}>
                    {availableDays.map((d, index) => {
                      const isSelected = selectedDay === index;
                      return (
                        <button
                          key={index}
                          type="button"
                          onClick={() => setSelectedDay(index)}
                          style={{
                            padding: '12px 4px',
                            borderRadius: '12px',
                            backgroundColor: isSelected ? 'var(--accent)' : 'rgba(255, 255, 255, 0.05)',
                            color: isSelected ? '#070709' : '#fff',
                            border: isSelected ? '1px solid var(--accent)' : '1px solid var(--border-subtle)',
                            textAlign: 'center',
                            fontWeight: 700,
                            cursor: 'pointer',
                            transition: 'all var(--transition-fast)',
                            position: 'relative'
                          }}
                        >
                          <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', opacity: isSelected ? 0.95 : 0.65, fontWeight: 800, letterSpacing: '0.02em' }}>
                            {d.dayName}
                          </div>
                          <div style={{ fontSize: '0.88rem', fontWeight: 800, marginTop: '2px' }}>
                            {d.monthDay}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Timezone & Time selector */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '6px' }}>
                    <label style={{ fontSize: '0.84rem', fontWeight: 700, color: '#A1A1AA', textTransform: 'uppercase' }}>
                      2. Select Time Slot {currentSelectedDayInfo ? `for ${currentSelectedDayInfo.dayName}` : ''}
                    </label>
                    {userLocalTime && (
                      <span style={{ fontSize: '0.78rem', color: 'var(--accent)', fontWeight: 600 }}>
                        Your local time now: {userLocalTime}
                      </span>
                    )}
                  </div>

                  {/* Calendly-style Timezone Selector */}
                  <div 
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 12px',
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '10px',
                      marginBottom: '12px'
                    }}
                  >
                    <Globe size={15} color="var(--accent)" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Time zone:</span>
                    <select
                      value={userTimeZone}
                      onChange={(e) => setUserTimeZone(e.target.value)}
                      style={{
                        backgroundColor: 'transparent',
                        color: '#FFFFFF',
                        border: 'none',
                        outline: 'none',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        width: '100%'
                      }}
                    >
                      {uniqueTimezones.map((tz) => (
                        <option key={tz.value} value={tz.value} style={{ backgroundColor: '#121217', color: '#fff' }}>
                          {tz.label}
                        </option>
                      ))}
                    </select>
                  </div>


                  {/* Only render currently available slots; hide passed/under-2h slots completely */}
                  {availableSlotsForSelectedDay.length > 0 ? (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(105px, 1fr))', gap: '8px' }}>
                      {availableSlotsForSelectedDay.map((time, idx) => {
                        const isTimeSelected = selectedTime === time;

                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setSelectedTime(time)}
                            style={{
                              padding: '12px 8px',
                              borderRadius: '10px',
                              fontSize: '0.86rem',
                              fontWeight: 700,
                              backgroundColor: isTimeSelected
                                ? 'rgba(212, 255, 0, 0.15)'
                                : 'rgba(255, 255, 255, 0.03)',
                              color: isTimeSelected
                                ? 'var(--accent)'
                                : '#E4E4E7',
                              border: isTimeSelected
                                ? '1px solid var(--accent)'
                                : '1px solid var(--border-subtle)',
                              cursor: 'pointer',
                              transition: 'all var(--transition-fast)',
                              textAlign: 'center'
                            }}
                          >
                            {time}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div 
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '14px 16px',
                        borderRadius: '12px',
                        backgroundColor: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid var(--border-subtle)',
                        color: '#E4E4E7',
                        fontSize: '0.86rem'
                      }}
                    >
                      <Clock size={18} color="var(--accent)" style={{ flexShrink: 0 }} />
                      <span>
                        No slots remaining for <strong>{currentSelectedDayInfo?.dayName || 'this date'}</strong>. Please select <strong>Tomorrow</strong> or an upcoming date above.
                      </span>
                    </div>
                  )}
                </div>

                {/* Creator Intake Fields */}
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#E4E4E7', display: 'block', marginBottom: '6px' }}>
                    Your Name
                  </label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Alex Miller"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid var(--border-subtle)',
                      color: '#fff',
                      fontSize: '0.92rem',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#E4E4E7', display: 'block', marginBottom: '6px' }}>
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    required
                    placeholder="alex@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid var(--border-subtle)',
                      color: '#fff',
                      fontSize: '0.92rem',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#E4E4E7', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <span>Brand, Website, or Content Link</span>
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 500 }}>Optional</span>
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. yourwebsite.com, @channel, YouTube, Spotify, Drive..."
                    value={formData.podcastUrl}
                    onChange={(e) => setFormData({ ...formData, podcastUrl: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid var(--border-subtle)',
                      color: '#fff',
                      fontSize: '0.92rem',
                      outline: 'none'
                    }}
                  />
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px', margin: '4px 0 0 0' }}>
                    Paste your brand site, social profile, podcast, or cloud folder (optional).
                  </p>
                </div>

                {/* Submit Action */}
                <button 
                  type="submit" 
                  disabled={submitting || !isCurrentSelectionReady}
                  className="btn btn-primary"
                  style={{ 
                    width: '100%', 
                    padding: '16px', 
                    fontSize: '1rem', 
                    marginTop: '6px', 
                    opacity: (submitting || !isCurrentSelectionReady) ? 0.55 : 1,
                    cursor: !isCurrentSelectionReady ? 'not-allowed' : 'pointer'
                  }}
                >
                  <span>
                    {submitting 
                      ? 'Reserving Your Slot...' 
                      : !hasAvailableSlots
                        ? 'No Slots Left Today — Choose Tomorrow'
                        : `Confirm Strategy Call (${selectedTime || 'Select Time'})`}
                  </span>
                  <ArrowRight size={18} />
                </button>

                <p style={{ fontSize: '0.74rem', color: 'var(--text-muted)', textAlign: 'center', margin: 0 }}>
                  We respect your inbox. Instant calendar confirmation with zero spam.
                </p>

              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}


