import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Newsletter subscribers store (in production, use database)
const subscribers = new Set<string>()

// Rate limiting
const rateLimitStore = new Map<string, { count: number; resetTime: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const limit = rateLimitStore.get(ip)

  if (!limit || now > limit.resetTime) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + 300000 }) // 5 minute window
    return true
  }

  if (limit.count >= 2) {
    return false
  }

  limit.count++
  return true
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please try again later.' },
        { status: 429 }
      )
    }

    const body = await request.json()
    const { email } = body

    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      )
    }

    const sanitizedEmail = email.trim().toLowerCase()

    if (subscribers.has(sanitizedEmail)) {
      return NextResponse.json(
        { success: false, error: 'This email is already subscribed.' },
        { status: 400 }
      )
    }

    subscribers.add(sanitizedEmail)

    // Send confirmation email
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    })

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: sanitizedEmail,
      subject: 'Welcome to my newsletter!',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #FF9FFC 0%, #5227FF 100%); color: white; padding: 40px; text-align: center; border-radius: 10px 10px 0 0; }
              .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Welcome! 🎉</h1>
              </div>
              <div class="content">
                <p>Thank you for subscribing to my newsletter!</p>
                <p>You'll receive updates about:</p>
                <ul>
                  <li>New projects and case studies</li>
                  <li>Web development tips and tricks</li>
                  <li>Design inspiration</li>
                  <li>Exclusive content</li>
                </ul>
                <p>Stay tuned for great content!</p>
                <p>Best regards,<br><strong>Abhijit Surain</strong></p>
              </div>
            </div>
          </body>
        </html>
      `,
    })

    // Notify yourself
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: 'abhifreelance121@gmail.com',
      subject: 'New Newsletter Subscriber',
      text: `New subscriber: ${sanitizedEmail}`,
    })

    return NextResponse.json(
      { success: true, message: 'Successfully subscribed! Check your email.' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Newsletter subscription error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to subscribe. Please try again.' },
      { status: 500 }
    )
  }
}

// Get subscriber count
export async function GET() {
  return NextResponse.json(
    { subscriberCount: subscribers.size },
    { status: 200 }
  )
}
