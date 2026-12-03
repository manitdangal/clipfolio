import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, podcastUrl, selectedDay, selectedTime, timeZone, selectedTier } = body;

    const discordWebhookUrl = process.env.DISCORD_WEBHOOK_URL;
    const googleSheetWebhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
    const resendApiKey = process.env.RESEND_API_KEY;
    const notificationEmail = process.env.NOTIFICATION_EMAIL || 'hello@clipfolio.agency';
    const formspreeUrl = process.env.FORMSPREE_URL;

    // 1. DISCORD WEBHOOK NOTIFICATION (Push alert to your phone/Discord)
    if (discordWebhookUrl) {
      const discordPayload = {
        username: 'Clipfolio Leads',
        avatar_url: 'https://clipfolio.agency/icon.svg',
        content: '🚨 **New Strategy Call Booked!**',
        embeds: [
          {
            title: '🚀 Strategy Call Booking Request',
            description: `A creator has booked a 15-minute call on **clipfolio.agency**.`,
            color: 13958912, // Hex #D4FF00 in decimal (Clipfolio electric lime)
            fields: [
              {
                name: '👤 Creator Name',
                value: name || 'Not provided',
                inline: true,
              },
              {
                name: '📧 Email Address',
                value: `[${email}](mailto:${email})`,
                inline: true,
              },
              {
                name: '📦 Target Campaign Tier',
                value: selectedTier || 'Growth ($2K – $5K / campaign)',
                inline: false,
              },
              {
                name: '🗓️ Requested Date & Time',
                value: `**${selectedDay || 'Next Week'}** at **${selectedTime || 'TBD'}**`,
                inline: true,
              },
              {
                name: '🌐 Client Timezone',
                value: timeZone || 'Detected automatically',
                inline: true,
              },
              {
                name: '🎙️ Podcast / Channel Link',
                value: podcastUrl ? `[View Content / Channel](${podcastUrl})` : 'None provided',
                inline: false,
              },
            ],
            footer: {
              text: 'Clipfolio Agency • Lead Notification Engine',
            },
            timestamp: new Date().toISOString(),
          },
        ],
      };

      try {
        await fetch(discordWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(discordPayload),
        });
      } catch (err) {
        console.error('Failed to dispatch Discord webhook:', err);
      }
    }

    // 2. GOOGLE SHEETS / ZAPIER / MAKE WEBHOOK
    if (googleSheetWebhookUrl) {
      try {
        await fetch(googleSheetWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            email,
            podcastUrl,
            selectedDay,
            selectedTime,
            timeZone,
            selectedTier,
            submittedAt: new Date().toISOString(),
          }),
        });
      } catch (err) {
        console.error('Failed to log to Google Sheet Webhook:', err);
      }
    }

    // 3. EMAIL ALERT VIA FORMSPREE
    if (formspreeUrl) {
      try {
        await fetch(formspreeUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            podcastUrl,
            date: selectedDay,
            time: selectedTime,
            timeZone,
            campaignTier: selectedTier,
          }),
        });
      } catch (err) {
        console.error('Failed to send Formspree email:', err);
      }
    }

    // 4. EMAIL ALERT VIA RESEND (If RESEND_API_KEY is configured)
    if (resendApiKey) {
      try {
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: 'Clipfolio <onboarding@resend.dev>',
            to: [notificationEmail],
            subject: `🎯 New Call Booking: ${name} (${selectedDay} @ ${selectedTime})`,
            html: `
              <h2>New Strategy Call Booked on Clipfolio</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
              <p><strong>Podcast/Channel:</strong> <a href="${podcastUrl}">${podcastUrl}</a></p>
              <p><strong>Campaign Tier:</strong> ${selectedTier}</p>
              <p><strong>Date & Time:</strong> ${selectedDay} at ${selectedTime} (${timeZone})</p>
            `,
          }),
        });
      } catch (err) {
        console.error('Failed to send email via Resend:', err);
      }
    }

    // Server fallback console logging
    console.log('⚡ [LEAD LOGGED]:', {
      name,
      email,
      podcastUrl,
      selectedDay,
      selectedTime,
      timeZone,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error handling booking submission:', error);
    return NextResponse.json({ success: false, error: 'Failed to process booking' }, { status: 500 });
  }
}
