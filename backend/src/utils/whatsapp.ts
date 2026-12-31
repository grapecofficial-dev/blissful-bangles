import { config } from '../config.js';
import { sanitizeLine, sanitizeText } from '../middleware/security.js';

export interface WhatsAppInquiryPayload {
  referenceId: string;
  fullName: string;
  phone: string;
  email: string;
  inquiryType: string;
  collectionInterest: string;
  bangleSize: string;
  quantity: string;
  cityPincode: string;
  message: string;
}

/**
 * Formats a clean, readable WhatsApp inquiry message and constructs
 * a strictly pinned https://wa.me/<BUSINESS_NUMBER>?text=... URL.
 *
 * Pinning the origin & numeric business phone server-side prevents open-redirect
 * or phone-number tampering vulnerabilities.
 */
export function buildWhatsAppInquiryLink(payload: WhatsAppInquiryPayload): {
  formattedMessage: string;
  whatsappUrl: string;
} {
  const lines = [
    `Hello ${config.businessName}!`,
    `Reference: ${sanitizeLine(payload.referenceId, 32)}`,
    ``,
    `Name: ${sanitizeLine(payload.fullName, 80)}`,
    `Phone: ${sanitizeLine(payload.phone, 20)}`,
  ];

  if (payload.email) {
    lines.push(`Email: ${sanitizeLine(payload.email, 120)}`);
  }

  lines.push(`Inquiry: ${sanitizeLine(payload.inquiryType, 60)}`);

  if (payload.collectionInterest && payload.collectionInterest !== 'Not sure yet') {
    lines.push(`Collection: ${sanitizeLine(payload.collectionInterest, 80)}`);
  }
  if (payload.bangleSize) {
    lines.push(`Size: ${sanitizeLine(payload.bangleSize, 40)}`);
  }
  if (payload.quantity) {
    lines.push(`Quantity / Sets: ${sanitizeLine(payload.quantity, 40)}`);
  }
  if (payload.cityPincode) {
    lines.push(`City / Pincode: ${sanitizeLine(payload.cityPincode, 80)}`);
  }

  lines.push('', 'Message:', sanitizeText(payload.message, 1000));

  const formattedMessage = lines.join('\n');
  const safeNumber = config.whatsappNumber.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${safeNumber}?text=${encodeURIComponent(formattedMessage)}`;

  return { formattedMessage, whatsappUrl };
}
