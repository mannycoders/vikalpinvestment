/*
 * Google Sheets enquiry endpoint
 *
 * Deployment:
 * 1. In the target spreadsheet, open Extensions > Apps Script and paste this file.
 * 2. Deploy > New deployment > Web app; execute as your account and allow Anyone.
 * 3. Copy the deployed URL ending in /exec into
 *    contact.googleSheetsWebAppUrl in controller/src/config/app.config.js.
 *
 * The endpoint locates the worksheet by its first-row headers. Keep the sheet private;
 * the public web app accepts form submissions and writes them as the deploying account.
 */

const SPREADSHEET_ID = '1JtCfHYq5jqjjGLEVZ4OlbowWKSjbPdaOt4nM--s9sVI';
const EXPECTED_HEADERS = [
  'Enquiry ID',
  'Submission Date',
  'Submission Time',
  'Name',
  'Email',
  'Enquiry Type',
  'Message',
  'Status',
  'Assigned To',
  'Remark',
  'Last Updated'
];

function doGet() {
  return response_({ type: 'sheet-enquiry-result', success: true, nonce: '', message: 'Enquiry endpoint is ready.' });
}

function doPost(event) {
  const parameters = (event && event.parameter) || {};
  const nonce = /^[a-zA-Z0-9-]{1,100}$/.test(parameters.requestId || '') ? parameters.requestId : '';

  try {
    // Quietly ignore automated submissions caught by the hidden honeypot.
    if (String(parameters.website || '').trim()) {
      return response_({ type: 'sheet-enquiry-result', success: true, nonce: nonce });
    }

    const enquiry = {
      name: clean_(parameters.name, 100),
      email: clean_(parameters.email, 254),
      type: clean_(parameters.enquiry, 200),
      message: clean_(parameters.message, 5000)
    };
    validate_(enquiry);

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = findEnquirySheet_();
      const now = new Date();
      const enquiryId = 'ENQ-' + Utilities.getUuid().split('-')[0].toUpperCase();
      const row = [
        enquiryId,
        now,
        now,
        enquiry.name,
        enquiry.email,
        enquiry.type,
        enquiry.message,
        'New',
        '',
        '',
        now
      ];

      const nextRow = sheet.getLastRow() + 1;
      const range = sheet.getRange(nextRow, 1, 1, EXPECTED_HEADERS.length);
      range.setNumberFormats([[
        '@', 'dd/MM/yyyy', 'HH:mm:ss', '@', '@', '@', '@', '@', '@', '@', 'dd/MM/yyyy HH:mm:ss'
      ]]);
      range.setValues([row]);
    } finally {
      lock.releaseLock();
    }

    return response_({ type: 'sheet-enquiry-result', success: true, nonce: nonce });
  } catch (error) {
    console.error(error);
    return response_({
      type: 'sheet-enquiry-result',
      success: false,
      nonce: nonce,
      message: 'We could not save your enquiry. Please try again or contact us by phone.'
    });
  }
}

function findEnquirySheet_() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheets().find(function (candidate) {
    const headers = candidate.getRange(1, 1, 1, EXPECTED_HEADERS.length).getDisplayValues()[0];
    return EXPECTED_HEADERS.every(function (expected, index) {
      return String(headers[index] || '').trim().toLowerCase() === expected.toLowerCase();
    });
  });

  if (!sheet) {
    throw new Error('No sheet tab with the expected enquiry headers was found.');
  }
  return sheet;
}

function clean_(value, maxLength) {
  return String(value || '').replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLength);
}

function validate_(enquiry) {
  if (enquiry.name.length < 2) throw new Error('Invalid name.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) throw new Error('Invalid email.');
  if (enquiry.type.length < 5) throw new Error('Invalid enquiry type.');
  if (enquiry.message.length < 10) throw new Error('Invalid message.');
}

function response_(result) {
  const safeResult = JSON.stringify(result).replace(/</g, '\\u003c');
  const html = '<!doctype html><html><head><meta charset="utf-8"></head><body>' +
    '<script>if (window.parent !== window) { window.parent.postMessage(' + safeResult + ', "*"); }</script>' +
    '<p>Enquiry endpoint is ready.</p></body></html>';
  return HtmlService.createHtmlOutput(html)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
