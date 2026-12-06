import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const CONTACT_TO = process.env.CONTACT_TO_EMAIL || "trcoffeecompany@gmail.com";

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request) {
  try {
    const body = await request.json();
    const isEvent = body?.type === "event";
    const field = (key) => String(body?.[key] ?? "").trim();
    const name = field("name");
    const email = field("email");

    let message;
    let subject;
    if (isEvent) {
      const required = ["eventType", "eventDate", "eventLocation", "guestCount"];
      if (!name || !email || required.some((key) => !field(key))) {
        return NextResponse.json(
          { error: "Please fill in your name, email, event type, date, location, and guest count." },
          { status: 400 }
        );
      }
      message = [
        `Phone: ${field("phone") || "—"}`,
        `Event type: ${field("eventType")}`,
        `Event date: ${field("eventDate")}`,
        `Event location: ${field("eventLocation")}`,
        `Estimated guest count: ${field("guestCount")}`,
        `Preferred package: ${field("preferredPackage") || "Not sure yet"}`,
        "",
        "Special requests:",
        field("requests") || "—",
      ].join("\n");
      subject = `New event inquiry from ${name} (${field("eventType")}, ${field("eventDate")})`;
    } else {
      message = field("message");
      if (!name || !email || !message) {
        return NextResponse.json(
          { error: "Please provide name, email, and message." },
          { status: 400 }
        );
      }
      if (message.length < 10) {
        return NextResponse.json(
          { error: "Message should be at least 10 characters." },
          { status: 400 }
        );
      }
      subject = `New contact message from ${name}`;
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
    }

    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_APP_PASSWORD;

    if (!gmailUser || !gmailPass) {
      console.error("Contact form: missing GMAIL_USER or GMAIL_APP_PASSWORD");
      return NextResponse.json(
        { error: "Email is not configured yet. Please try again later." },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    await transporter.sendMail({
      from: `"Tin Roof Coffee Co. Website" <${gmailUser}>`,
      to: CONTACT_TO,
      replyTo: email,
      subject,
      text: [
        isEvent ? "You received a new event inquiry from the Tin Roof Coffee Co. website." : "You received a new message from the Tin Roof Coffee Co. website.",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        "",
        isEvent ? "Event details:" : "Message:",
        message,
      ].join("\n"),
      html: `
        <p>You received a new ${isEvent ? "event inquiry" : "message"} from the Tin Roof Coffee Co. website.</p>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>${isEvent ? "Event details" : "Message"}:</strong></p>
        <p>${escapeHtml(message).replaceAll("\n", "<br>")}</p>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form email failed:", error);
    return NextResponse.json(
      { error: "Unable to send message right now. Please try again later." },
      { status: 500 }
    );
  }
}
