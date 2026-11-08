import { NextResponse } from "next/server"
import nodemailer from "nodemailer"
import fs from "fs/promises"
import path from "path"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, message } = body

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      )
    }

    // Save a local backup log of messages in messages.json
    try {
      const logPath = path.join(process.cwd(), "messages.json")
      let existing: unknown[] = []
      try {
        const raw = await fs.readFile(logPath, "utf-8")
        existing = JSON.parse(raw)
      } catch {
        existing = []
      }
      existing.unshift({
        id: Date.now(),
        name,
        email,
        message,
        createdAt: new Date().toISOString(),
      })
      await fs.writeFile(logPath, JSON.stringify(existing, null, 2), "utf-8")
    } catch {
      // Ignore file-write errors on read-only serverless filesystems
    }

    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com"
    const smtpPort = Number(process.env.SMTP_PORT || 465)
    const smtpUser = process.env.SMTP_USER || "louati.yessine1@gmail.com"
    const smtpPass = process.env.SMTP_PASS
    const emailTo = process.env.EMAIL_TO || "louati.yessine1@gmail.com"

    // Check if SMTP_PASS is configured with a real app password
    const isSmtpConfigured =
      smtpPass &&
      smtpPass.trim() !== "" &&
      !smtpPass.includes("<YOUR_16_CHAR_APP_PASSWORD>")

    if (!isSmtpConfigured) {
      return NextResponse.json({
        ok: true,
        mode: "mailto-fallback",
        recipient: emailTo,
        notice:
          "Message saved locally. Set SMTP_PASS in .env with your Gmail 16-char App Password for direct background SMTP delivery.",
      })
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    })

    await transporter.sendMail({
      from: `"${name} via Portfolio" <${smtpUser}>`,
      replyTo: email,
      to: emailTo,
      subject: `New Portfolio Direct Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #0c0d14; color: #f3f1ed; border-radius: 16px; border: 1px solid rgba(229,193,133,0.3);">
          <h2 style="color: #e5c185; margin-top: 0;">New Portfolio Direct Message</h2>
          <p><strong>From:</strong> ${name} (<a href="mailto:${email}" style="color: #f5dfb8;">${email}</a>)</p>
          <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.1); margin: 16px 0;" />
          <p style="white-space: pre-wrap; line-height: 1.6;">${message}</p>
        </div>
      `,
    })

    return NextResponse.json({
      ok: true,
      mode: "smtp",
    })
  } catch (error: any) {
    console.error("Contact API Error:", error)
    return NextResponse.json(
      { error: error?.message || "Failed to send message." },
      { status: 500 }
    )
  }
}

