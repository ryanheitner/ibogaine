/**
 * Contact form handler for israelisforibogaine.org
 *
 * Deploy:
 * 1. Publish the website first, so real submissions include form_started_at.
 * 2. Open the contact spreadsheet > Extensions > Apps Script.
 * 3. Replace the existing script with this file.
 * 4. Save, then Deploy > Manage deployments > Edit > New version > Deploy.
 *    Keep Execute as: Me, and Who has access: Anyone.
 * 5. If Google issues a new /exec URL, update the form action in contact.html.
 * 6. Send one real test message and confirm it arrives at
 *    info@israelisforibogaine.org.
 *
 * Spam submissions return "success" and are not written to the sheet or emailed.
 */

const CONTACT_INBOX = 'info@israelisforibogaine.org';
const MIN_FILL_MS = 3000;
const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000;
const MAX_CLOCK_SKEW_MS = 5 * 60 * 1000;
const MAX_URLS_IN_MESSAGE = 3;
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_SEC = 60 * 60;

function doPost(e) {
  try {
    const params = (e && e.parameter) ? e.parameter : {};

    if (isSpam_(params)) {
      return textOutput_('success');
    }

    const fullname = String(params.fullname || '').trim();
    const email = String(params.replyto || '').trim();
    const phone = String(params.phone || '').trim();
    const subject = String(params.subject || '').trim();
    const message = String(params.message || '').trim();
    const timestamp = new Date().toLocaleString();

    const sheet = SpreadsheetApp.getActiveSheet();
    sheet.appendRow([fullname, email, phone, subject, message, timestamp]);

    MailApp.sendEmail(
      CONTACT_INBOX,
      'New Contact Form Submission: ' + subject,
      'Name: ' + fullname + '\nEmail: ' + email + '\nPhone: ' + phone +
        '\nSubject: ' + subject + '\n\nMessage:\n' + message,
      { replyTo: email }
    );

    rememberSubmission_(email);
    return textOutput_('success');
  } catch (error) {
    return textOutput_('error: ' + error.toString());
  }
}

function doGet() {
  return textOutput_('Google Apps Script is working');
}

function isSpam_(params) {
  if (String(params.ibo_hp || '').trim()) return true;

  const fullname = String(params.fullname || '').trim();
  const email = String(params.replyto || '').trim();
  const message = String(params.message || '').trim();
  if (!fullname || !email || !message) return true;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return true;

  const started = Number(params.form_started_at);
  if (!isFinite(started) || started <= 0) return true;

  const now = Date.now();
  if (started > now + MAX_CLOCK_SKEW_MS) return true;

  const elapsed = now - started;
  // A client clock that is slightly ahead makes elapsed negative; only
  // treat a non-negative elapsed time as "too fast".
  if (elapsed >= 0 && elapsed < MIN_FILL_MS) return true;
  if (elapsed > MAX_FORM_AGE_MS) return true;

  const urls = message.match(/https?:\/\/|www\./gi) || [];
  if (urls.length >= MAX_URLS_IN_MESSAGE) return true;

  if (isRateLimited_(email)) return true;

  return false;
}

function isRateLimited_(email) {
  const cache = CacheService.getScriptCache();
  const key = rateLimitKey_(email);
  const count = Number(cache.get(key) || '0');
  return count >= RATE_LIMIT_MAX;
}

function rememberSubmission_(email) {
  const cache = CacheService.getScriptCache();
  const key = rateLimitKey_(email);
  const count = Number(cache.get(key) || '0');
  cache.put(key, String(count + 1), RATE_LIMIT_WINDOW_SEC);
}

function rateLimitKey_(email) {
  return 'contact:' + String(email || '').trim().toLowerCase();
}

function textOutput_(text) {
  return ContentService.createTextOutput(text)
    .setMimeType(ContentService.MimeType.TEXT);
}
