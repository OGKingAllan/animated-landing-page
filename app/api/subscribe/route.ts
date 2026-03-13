import { NextRequest, NextResponse } from 'next/server';

const BREVO_API_KEY = process.env.BREVO_API_KEY || '';
const BREVO_LIST_ID = parseInt(process.env.BREVO_LIST_ID || '2', 10);
const BONUS_URL = 'https://irasoul.com/bonus';
const SENDER_EMAIL = 'ira@irasoul.com';
const SENDER_NAME = 'Ira Soul';

async function sendWelcomeEmail(email: string, name: string) {
  const firstName = name || 'there';
  await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'accept': 'application/json',
      'content-type': 'application/json',
      'api-key': BREVO_API_KEY,
    },
    body: JSON.stringify({
      sender: { name: SENDER_NAME, email: SENDER_EMAIL },
      to: [{ email, name: name || undefined }],
      subject: `${firstName}, your bonus scene is here`,
      htmlContent: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#0f0a08;color:#f0ebe0;font-family:Georgia,'Times New Roman',serif;">
  <div style="max-width:580px;margin:0 auto;padding:40px 24px;">

    <div style="text-align:center;margin-bottom:32px;">
      <div style="display:inline-block;width:8px;height:8px;background:linear-gradient(135deg,#c9a84c,#8b6914);transform:rotate(45deg);"></div>
    </div>

    <p style="font-size:18px;line-height:1.7;color:#f0ebe0;margin-bottom:24px;">
      Hey ${firstName},
    </p>

    <p style="font-size:16px;line-height:1.8;color:#8a7d70;margin-bottom:24px;">
      Thank you for subscribing. I promised you something exclusive, and I keep my promises.
    </p>

    <p style="font-size:16px;line-height:1.8;color:#8a7d70;margin-bottom:32px;">
      Here's your bonus scene from <em style="color:#c9a84c;">The Architect of Ruin</em> — the Dark Gala night, told entirely from Elias's perspective. You won't find this anywhere else. Not in the book, not on the website, not on social media. This is just for you.
    </p>

    <div style="text-align:center;margin:40px 0;">
      <a href="${BONUS_URL}" style="display:inline-block;padding:14px 32px;background:linear-gradient(to bottom,#8b1a1a,#5a1010);color:#f0ebe0;text-decoration:none;font-family:'Helvetica Neue',Arial,sans-serif;font-size:13px;letter-spacing:0.12em;text-transform:uppercase;border:1px solid #a03030;">
        Read Your Bonus Scene
      </a>
    </div>

    <div style="border-top:1px solid #3d261c44;margin:40px 0;padding-top:32px;">
      <p style="font-size:16px;line-height:1.8;color:#8a7d70;margin-bottom:16px;">
        As a subscriber, you'll also get:
      </p>
      <ul style="font-size:15px;line-height:1.8;color:#8a7d70;padding-left:20px;">
        <li>Cover reveals before anyone else</li>
        <li>Release dates the moment they're set</li>
        <li>Behind-the-scenes writing updates</li>
        <li>Content you won't find anywhere else</li>
      </ul>
    </div>

    <p style="font-size:16px;line-height:1.8;color:#8a7d70;margin-bottom:8px;">
      If you haven't started the series yet, <a href="https://www.amazon.com/dp/B0GRX7ZYJV" style="color:#c9a84c;text-decoration:underline;">The Architect of Ruin</a> is Book 1. $2.99 on Kindle, or free with Kindle Unlimited.
    </p>

    <p style="font-size:16px;line-height:1.8;color:#8a7d70;margin-bottom:32px;">
      Happy reading.
    </p>

    <p style="font-size:16px;line-height:1.8;color:#f0ebe0;">
      — Ira
    </p>

    <div style="border-top:1px solid #3d261c44;margin-top:48px;padding-top:24px;text-align:center;">
      <p style="font-size:12px;color:#5a4a40;line-height:1.6;">
        <a href="https://irasoul.com" style="color:#b8944a;text-decoration:none;">irasoul.com</a> ·
        <a href="https://www.instagram.com/officialirasoul/" style="color:#b8944a;text-decoration:none;">Instagram</a> ·
        <a href="https://x.com/OfficialIraSoul" style="color:#b8944a;text-decoration:none;">X</a> ·
        <a href="https://in.pinterest.com/OfficialIraSoul/" style="color:#b8944a;text-decoration:none;">Pinterest</a>
      </p>
    </div>

  </div>
</body>
</html>`,
    }),
  });
}

export async function POST(req: NextRequest) {
  try {
    const { email, name } = await req.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Valid email required' }, { status: 400 });
    }

    if (!BREVO_API_KEY) {
      console.error('BREVO_API_KEY not set');
      return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
    }

    // Add contact to Brevo
    const response = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'content-type': 'application/json',
        'api-key': BREVO_API_KEY,
      },
      body: JSON.stringify({
        email,
        attributes: { FIRSTNAME: name || '' },
        listIds: [BREVO_LIST_ID],
        updateEnabled: true,
      }),
    });

    if (response.ok || response.status === 201) {
      // Send welcome email with bonus link
      await sendWelcomeEmail(email, name);
      return NextResponse.json({ success: true });
    }

    // Handle "contact already exists" — still send welcome email
    if (response.status === 400) {
      const data = await response.json();
      if (data.code === 'duplicate_parameter') {
        await sendWelcomeEmail(email, name);
        return NextResponse.json({ success: true, existing: true });
      }
    }

    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
