import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import {
  getNotificationEmailHTML,
  getNotificationEmailText,
  getAutoReplyEmailHTML,
  getAutoReplyEmailText,
} from '@/lib/email-templates'

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Rate limiting store (in production, use Redis or similar)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>()

// Submission log for analytics (in production, use database)
const submissionLog: Array<{
  timestamp: string
  name: string
  email: string
  ip: string
  success: boolean
}> = []

// Rate limiting function
function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const limit = rateLimitStore.get(ip)

  if (!limit || now > limit.resetTime) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + 60000 }) // 1 minute window
    return true
  }

  if (limit.count >= 3) {
    return false // Max 3 requests per minute
  }

  limit.count++
  return true
}

// Log submission for analytics
function logSubmission(data: {
  name: string
  email: string
  ip: string
  success: boolean
}) {
  submissionLog.push({
    timestamp: new Date().toISOString(),
    ...data,
  })

  // Keep only last 100 submissions in memory
  if (submissionLog.length > 100) {
    submissionLog.shift()
  }
}

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'

    // Check rate limit
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please try again later.' },
        { status: 429 }
      )
    }

    // Parse request body
    const body = await request.json()
    const { name, email, message } = body

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: 'All fields are required.' },
        { status: 400 }
      )
    }

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { success: false, error: 'Name must be between 2 and 100 characters.' },
        { status: 400 }
      )
    }

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      )
    }

    if (message.length < 10 || message.length > 5000) {
      return NextResponse.json(
        { success: false, error: 'Message must be between 10 and 5000 characters.' },
        { status: 400 }
      )
    }

    // Sanitize inputs
    const sanitizedName = name.trim().replace(/[<>]/g, '')
    const sanitizedEmail = email.trim().toLowerCase()
    const sanitizedMessage = message.trim().replace(/[<>]/g, '')

    // Prepare email data
    const emailData = {
      name: sanitizedName,
      email: sanitizedEmail,
      message: sanitizedMessage,
      timestamp: new Date().toLocaleString('en-US', {
        dateStyle: 'full',
        timeStyle: 'short',
      }),
    }

    // Create email transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER || 'abhifreelance121@gmail.com',
        pass: process.env.EMAIL_PASSWORD || '', // App password needed
      },
    })

    // Email content using templates
    const mailOptions = {
      from: process.env.EMAIL_USER || 'abhifreelance121@gmail.com',
      to: 'abhifreelance121@gmail.com',
      subject: `Portfolio Contact: ${sanitizedName}`,
      html: getNotificationEmailHTML(emailData),
      text: getNotificationEmailText(emailData),
    }

    // Send email
    await transporter.sendMail(mailOptions)

    // Send auto-reply to user using templates
    const autoReplyOptions = {
      from: process.env.EMAIL_USER || 'abhifreelance121@gmail.com',
      to: sanitizedEmail,
      subject: 'Thank you for contacting me!',
      html: getAutoReplyEmailHTML(emailData),
      text: getAutoReplyEmailText(emailData),
    }

    await transporter.sendMail(autoReplyOptions)

    // Log successful submission
    logSubmission({
      name: sanitizedName,
      email: sanitizedEmail,
      ip,
      success: true,
    })

    return NextResponse.json(
      { 
        success: true, 
        message: 'Message sent successfully! Check your email for confirmation.' 
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Contact form error:', error)
    
    // Log failed submission
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'
    logSubmission({
      name: 'unknown',
      email: 'unknown',
      ip,
      success: false,
    })
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to send message. Please try again or email directly.' 
      },
      { status: 500 }
    )
  }
}

// GET endpoint for analytics (optional - can be protected with auth)
export async function GET() {
  const stats = {
    totalSubmissions: submissionLog.length,
    successfulSubmissions: submissionLog.filter(s => s.success).length,
    failedSubmissions: submissionLog.filter(s => !s.success).length,
    recentSubmissions: submissionLog.slice(-10).map(s => ({
      timestamp: s.timestamp,
      name: s.name,
      success: s.success,
    })),
  }

  return NextResponse.json(stats, { status: 200 })
}
