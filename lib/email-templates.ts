// Email template utilities for consistent styling

export interface EmailData {
  name: string
  email: string
  message: string
  timestamp?: string
}

export function getNotificationEmailHTML(data: EmailData): string {
  const timestamp = data.timestamp || new Date().toLocaleString('en-US', {
    dateStyle: 'full',
    timeStyle: 'short',
  })

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.6; 
            color: #333;
            margin: 0;
            padding: 0;
            background-color: #f4f4f4;
          }
          .container { 
            max-width: 600px; 
            margin: 20px auto; 
            background: white;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          }
          .header { 
            background: linear-gradient(135deg, #FF9FFC 0%, #5227FF 100%); 
            color: white; 
            padding: 40px 30px; 
            text-align: center;
          }
          .header h1 {
            margin: 0 0 10px 0;
            font-size: 28px;
            font-weight: 700;
          }
          .header p {
            margin: 0;
            opacity: 0.95;
            font-size: 16px;
          }
          .content { 
            padding: 30px; 
          }
          .field { 
            margin-bottom: 25px; 
          }
          .label { 
            font-weight: 600; 
            color: #5227FF; 
            margin-bottom: 8px;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
          .value { 
            background: #f9f9f9; 
            padding: 15px; 
            border-radius: 8px; 
            border-left: 4px solid #5227FF;
            font-size: 15px;
            word-wrap: break-word;
          }
          .value a {
            color: #5227FF;
            text-decoration: none;
          }
          .value a:hover {
            text-decoration: underline;
          }
          .footer { 
            text-align: center; 
            margin-top: 30px; 
            padding-top: 20px;
            border-top: 1px solid #e0e0e0;
            color: #666; 
            font-size: 13px;
          }
          .reply-button {
            display: inline-block;
            margin-top: 20px;
            padding: 12px 30px;
            background: linear-gradient(135deg, #FF9FFC 0%, #5227FF 100%);
            color: white;
            text-decoration: none;
            border-radius: 25px;
            font-weight: 600;
            transition: transform 0.2s;
          }
          .reply-button:hover {
            transform: translateY(-2px);
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>📬 New Contact Form Submission</h1>
            <p>Someone reached out through your portfolio</p>
          </div>
          <div class="content">
            <div class="field">
              <div class="label">👤 Name</div>
              <div class="value">${data.name}</div>
            </div>
            <div class="field">
              <div class="label">📧 Email</div>
              <div class="value">
                <a href="mailto:${data.email}">${data.email}</a>
              </div>
            </div>
            <div class="field">
              <div class="label">💬 Message</div>
              <div class="value">${data.message.replace(/\n/g, '<br>')}</div>
            </div>
            <div style="text-align: center;">
              <a href="mailto:${data.email}?subject=Re: Your inquiry" class="reply-button">
                Reply to ${data.name}
              </a>
            </div>
            <div class="footer">
              <p>📅 Received on ${timestamp}</p>
              <p style="margin-top: 10px; color: #999;">
                This email was sent from your portfolio contact form
              </p>
            </div>
          </div>
        </div>
      </body>
    </html>
  `
}

export function getAutoReplyEmailHTML(data: EmailData): string {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.6; 
            color: #333;
            margin: 0;
            padding: 0;
            background-color: #f4f4f4;
          }
          .container { 
            max-width: 600px; 
            margin: 20px auto; 
            background: white;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          }
          .header { 
            background: linear-gradient(135deg, #FF9FFC 0%, #5227FF 100%); 
            color: white; 
            padding: 40px 30px; 
            text-align: center;
          }
          .header h1 {
            margin: 0;
            font-size: 32px;
            font-weight: 700;
          }
          .content { 
            padding: 40px 30px; 
          }
          .content p {
            margin: 0 0 15px 0;
            font-size: 16px;
            line-height: 1.8;
          }
          .message-box {
            background: #f9f9f9; 
            padding: 20px; 
            border-radius: 8px; 
            border-left: 4px solid #5227FF;
            margin: 25px 0;
          }
          .message-box p {
            margin: 0;
            color: #555;
            font-style: italic;
          }
          .signature {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #e0e0e0;
          }
          .signature p {
            margin: 5px 0;
          }
          .signature strong {
            color: #5227FF;
            font-size: 18px;
          }
          .footer { 
            text-align: center; 
            padding: 30px;
            background: #f9f9f9;
            border-top: 1px solid #e0e0e0;
          }
          .footer p {
            margin: 8px 0;
            font-size: 14px;
            color: #666;
          }
          .social-links {
            margin-top: 15px;
          }
          .social-links a {
            display: inline-block;
            margin: 0 8px;
            color: #5227FF;
            text-decoration: none;
            font-weight: 500;
          }
          .social-links a:hover {
            text-decoration: underline;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>✨ Thank You, ${data.name}!</h1>
          </div>
          <div class="content">
            <p>Hi ${data.name},</p>
            <p>Thank you for reaching out! I've received your message and truly appreciate you taking the time to connect.</p>
            <p>I'll review your inquiry and get back to you within <strong>24-48 hours</strong>. In the meantime, feel free to check out my latest work or connect with me on social media.</p>
            
            <div class="message-box">
              <p><strong>Your message:</strong></p>
              <p style="margin-top: 10px;">${data.message.replace(/\n/g, '<br>')}</p>
            </div>

            <p>Looking forward to discussing how we can work together!</p>

            <div class="signature">
              <p>Best regards,</p>
              <p><strong>Abhijit Surain</strong></p>
              <p style="color: #666; font-size: 14px;">Web Designer & Front-End Developer</p>
            </div>
          </div>
          <div class="footer">
            <p><strong>📧 abhifreelance121@gmail.com</strong></p>
            <p>📱 +91 7595946055</p>
            <div class="social-links">
              <a href="https://www.linkedin.com/in/abhijit-surain/" target="_blank">LinkedIn</a>
              <span style="color: #ddd;">|</span>
              <a href="https://wa.me/917595946055" target="_blank">WhatsApp</a>
            </div>
            <p style="margin-top: 20px; color: #999; font-size: 12px;">
              This is an automated confirmation. Please do not reply to this email.
            </p>
          </div>
        </div>
      </body>
    </html>
  `
}

export function getNotificationEmailText(data: EmailData): string {
  const timestamp = data.timestamp || new Date().toLocaleString()
  
  return `
New Contact Form Submission

Name: ${data.name}
Email: ${data.email}
Message: ${data.message}

Received on ${timestamp}

Reply to: ${data.email}
  `.trim()
}

export function getAutoReplyEmailText(data: EmailData): string {
  return `
Hi ${data.name},

Thank you for reaching out! I've received your message and truly appreciate you taking the time to connect.

I'll review your inquiry and get back to you within 24-48 hours.

Your message:
${data.message}

Looking forward to discussing how we can work together!

Best regards,
Abhijit Surain
Web Designer & Front-End Developer

Email: abhifreelance121@gmail.com
Phone: +91 7595946055
LinkedIn: https://www.linkedin.com/in/abhijit-surain/
WhatsApp: https://wa.me/917595946055
  `.trim()
}
