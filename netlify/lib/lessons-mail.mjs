// The email after the /trial-lessons form: one personal link that opens all the lessons.
// It holds only what the visitor asked for. An offer in it would make it a commercial email (CAN-SPAM: postal address
// and unsubscribe link). Nothing the visitor typed goes into the text: the form is public and could be used for spam.
import nodemailer from 'nodemailer';

export function lessonsMail({ link, days }) {
  const subject = 'Your five trial lessons';
  const lines = {
    intro: 'Here are the five trial lessons you asked for: Minecraft Education, Python, Roblox Studio, Delightex and robotics.',
    inside: 'Each one has slides, a teacher script and materials to print.',
    days: `The link works for ${days} days, on any device. Please don’t forward it: it is personal.`,
    ignore: 'Didn’t ask for the lessons? Just ignore this email. Questions? Reply to it.',
    sign: 'GoCoding, alexkey.tech',
  };
  const p = (s) => `<p style="margin:0 0 16px">${s}</p>`;
  return {
    subject,
    text: `Hi,\n\n${lines.intro} ${lines.inside}\n\nOpen the lessons: ${link}\n\n${lines.days}\n\n${lines.ignore}\n\n${lines.sign}\n`,
    html: `<!doctype html><html lang="en"><body style="margin:0;padding:24px;background:#fff;color:#14213d;font:16px/1.5 Arial,Helvetica,sans-serif"><div style="max-width:560px">${p('Hi,')}${p(`${lines.intro} ${lines.inside}`)}<p style="margin:24px 0"><a href="${link}" style="display:inline-block;padding:14px 24px;border-radius:6px;background:#eba844;color:#14213d;font-weight:bold;text-decoration:none">Open the lessons</a></p>${p(lines.days)}${p(lines.ignore)}${p(lines.sign)}</div></body></html>`,
  };
}

/** Returns a sender, or null while the mailbox is not set up in Netlify. */
export function mailer(env) {
  const { LESSONS_SMTP_USER: user, LESSONS_SMTP_PASS: pass } = env;
  if (!user || !pass) return null;
  const transport = nodemailer.createTransport({
    host: env.LESSONS_SMTP_HOST || 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user, pass: pass.replace(/\s/g, '') },
    // The visitor waits for this: better no email than a page that hangs.
    connectionTimeout: 4000,
    greetingTimeout: 4000,
    socketTimeout: 6000,
  });
  return (to, message) => transport.sendMail({ from: { name: 'GoCoding', address: user }, to, ...message });
}
