'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, ExternalLink, Loader2, MessageCircle, ShieldCheck } from 'lucide-react';
import {
  BANGLE_SIZES,
  BRAND,
  INQUIRY_TYPES,
  buildDirectWhatsAppUrl,
} from '@/lib/constants';
import { submitInquiry } from '@/lib/api';

const COLLECTION_OPTIONS = [
  'Glass Bangles',
  'Stone Bangles',
  'Rain Drop Bangles',
  'Heart Bangles',
  'Anti-Tarnish Collections',
  'Customized Valaikappu Bangles',
  'Not sure yet',
] as const;

export default function WhatsAppSupportForm() {
  const searchParams = useSearchParams();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TYPES[0]);
  const [collectionInterest, setCollectionInterest] = useState<string>('Not sure yet');
  const [bangleSize, setBangleSize] = useState<string>('2.6');
  const [quantity, setQuantity] = useState('');
  const [cityPincode, setCityPincode] = useState('');
  const [message, setMessage] = useState('');
  // Anti-spam honeypot field
  const [website, setWebsite] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorBanner, setErrorBanner] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[] | undefined>>({});
  const [sentState, setSentState] = useState<{
    referenceId: string;
    whatsappUrl: string;
    formattedMessage: string;
  } | null>(null);

  useEffect(() => {
    const col = searchParams.get('collection');
    const size = searchParams.get('size');
    const type = searchParams.get('type');
    if (col) setCollectionInterest(col);
    if (size) setBangleSize(size);
    if (type && INQUIRY_TYPES.includes(type as (typeof INQUIRY_TYPES)[number])) {
      setInquiryType(type);
    }
  }, [searchParams]);

  // Live preview of the formatted WhatsApp message
  const livePreview = useMemo(() => {
    const lines = [
      `Hello ${BRAND.name}!`,
      `Name: ${fullName.trim() || '[Your Name]'}`,
      `Phone: ${phone.trim() || '[Your Mobile Number]'}`,
    ];
    if (email.trim()) lines.push(`Email: ${email.trim()}`);
    lines.push(`Inquiry: ${inquiryType}`);
    if (collectionInterest !== 'Not sure yet') lines.push(`Collection: ${collectionInterest}`);
    if (bangleSize) lines.push(`Size: ${bangleSize}`);
    if (quantity.trim()) lines.push(`Quantity / Sets: ${quantity.trim()}`);
    if (cityPincode.trim()) lines.push(`City / Pincode: ${cityPincode.trim()}`);
    lines.push('', 'Message:', message.trim() || '[Your message details here]');
    return lines.join('\n');
  }, [fullName, phone, email, inquiryType, collectionInterest, bangleSize, quantity, cityPincode, message]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorBanner('');
    setFieldErrors({});

    // Friendly client-side validation first
    const digits = phone.replace(/[\s\-()+]/g, '');
    const localErrors: Record<string, string[]> = {};
    if (fullName.trim().length < 2) localErrors.fullName = ['Please enter your full name.'];
    if (!/^(91)?[6-9]\d{9}$/.test(digits) && !/^\d{10,13}$/.test(digits)) {
      localErrors.phone = ['Please enter a valid 10-digit Indian mobile number.'];
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      localErrors.email = ['Please enter a valid email address.'];
    }
    if (message.trim().length < 5) {
      localErrors.message = ['Please share a short message (at least 5 characters).'];
    }
    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setErrorBanner('Please review the highlighted fields before sending.');
      return;
    }

    setSubmitting(true);
    const res = await submitInquiry({
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      inquiryType,
      collectionInterest,
      bangleSize,
      quantity: quantity.trim(),
      cityPincode: cityPincode.trim(),
      message: message.trim(),
      website,
    });
    setSubmitting(false);

    if (res.ok && res.whatsappUrl && res.referenceId) {
      setSentState({
        referenceId: res.referenceId,
        whatsappUrl: res.whatsappUrl,
        formattedMessage: res.formattedMessage || livePreview,
      });
      // Open WhatsApp cleanly in a new tab with strict noopener/noreferrer
      window.open(res.whatsappUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    if (res.error === 'NETWORK_UNAVAILABLE') {
      // Graceful fallback: never block a real customer from reaching WhatsApp!
      const fallbackUrl = buildDirectWhatsAppUrl(livePreview);
      setSentState({
        referenceId: 'DIRECT-WA',
        whatsappUrl: fallbackUrl,
        formattedMessage: livePreview,
      });
      window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    setFieldErrors(res.fieldErrors ?? {});
    setErrorBanner(res.error || 'Could not submit right now. Please check your details and try again.');
  }

  const inputBase =
    'w-full bg-ivory border border-cocoa/20 px-4 py-3 text-sm text-cocoa placeholder:text-cocoa-muted/70 focus:outline-none focus:border-rose-dark transition-colors';
  const labelBase = 'block text-[11px] uppercase tracking-[0.14em] text-cocoa font-medium mb-1.5';

  if (sentState) {
    return (
      <div className="bg-ivory border border-cocoa/14 p-8 sm:p-10 space-y-6">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-8 h-8 text-rose-dark shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <p className="text-[11px] tracking-[0.18em] uppercase text-rose-dark font-medium">
              {sentState.referenceId === 'DIRECT-WA'
                ? 'Ready to Send'
                : `Reference ${sentState.referenceId}`}
            </p>
            <h3 className="font-serif-display text-3xl text-cocoa">
              Opening WhatsApp With Your Message
            </h3>
            <p className="text-sm text-cocoa-muted leading-relaxed">
              Your inquiry is formatted and ready. If WhatsApp did not open automatically
              (for example due to a popup blocker), click the button below to continue directly.
            </p>
          </div>
        </div>

        <pre className="bg-blush-light border border-cocoa/10 p-4 text-xs text-cocoa whitespace-pre-wrap font-sans leading-relaxed">
          {sentState.formattedMessage}
        </pre>

        <div className="flex flex-wrap gap-3">
          <a
            href={sentState.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-rose-dark text-ivory text-[12px] tracking-[0.12em] uppercase hover:bg-rose-deep transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Open WhatsApp Chat</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={() => {
              setSentState(null);
              setMessage('');
            }}
            className="px-6 py-3.5 rounded-full border border-cocoa/24 text-cocoa text-[12px] tracking-[0.12em] uppercase hover:border-rose-dark transition-colors"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* Main Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="lg:col-span-8 bg-ivory border border-cocoa/14 p-6 sm:p-10 space-y-6"
      >
        <div className="space-y-1.5 border-b border-cocoa/10 pb-5">
          <p className="text-[11px] tracking-[0.18em] uppercase text-rose-dark font-medium">
            WhatsApp Connect
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-cocoa">
            Send Us a Message
          </h2>
          <p className="text-sm text-cocoa-muted">
            Fill in your details below — clicking Send validates your message and opens WhatsApp
            ({BRAND.phoneDisplay}) pre-filled so we can reply right away.
          </p>
        </div>

        {errorBanner && (
          <div
            role="alert"
            className="bg-blush/70 border border-rose-dark/40 px-4 py-3 text-sm text-cocoa"
          >
            {errorBanner}
          </div>
        )}

        {/* Hidden anti-spam honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="bb-website">Website</label>
          <input
            id="bb-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="fullName" className={labelBase}>
              Full Name <span className="text-rose-dark">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              maxLength={80}
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Priya Dharshini"
              className={inputBase}
            />
            {fieldErrors.fullName?.[0] && (
              <p className="text-xs text-rose-deep mt-1">{fieldErrors.fullName[0]}</p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className={labelBase}>
              Mobile / WhatsApp Number <span className="text-rose-dark">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              maxLength={18}
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 9876543210"
              className={inputBase}
            />
            {fieldErrors.phone?.[0] && (
              <p className="text-xs text-rose-deep mt-1">{fieldErrors.phone[0]}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className={labelBase}>
              Email Address <span className="text-cocoa-muted font-normal">(optional)</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              maxLength={120}
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputBase}
            />
            {fieldErrors.email?.[0] && (
              <p className="text-xs text-rose-deep mt-1">{fieldErrors.email[0]}</p>
            )}
          </div>

          <div>
            <label htmlFor="inquiryType" className={labelBase}>
              How Can We Help?
            </label>
            <select
              id="inquiryType"
              name="inquiryType"
              value={inquiryType}
              onChange={(e) => setInquiryType(e.target.value)}
              className={inputBase}
            >
              {INQUIRY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="collectionInterest" className={labelBase}>
              Collection Interest
            </label>
            <select
              id="collectionInterest"
              name="collectionInterest"
              value={collectionInterest}
              onChange={(e) => setCollectionInterest(e.target.value)}
              className={inputBase}
            >
              {COLLECTION_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="bangleSize" className={labelBase}>
              Bangle Size
            </label>
            <select
              id="bangleSize"
              name="bangleSize"
              value={bangleSize}
              onChange={(e) => setBangleSize(e.target.value)}
              className={inputBase}
            >
              {BANGLE_SIZES.map((s) => (
                <option key={s.size} value={s.size}>
                  Size {s.size} ({s.innerDiameterCm})
                </option>
              ))}
              <option value="Need help measuring">Need help measuring</option>
              <option value="Multiple sizes (Bulk/Event)">Multiple sizes (Bulk / Event)</option>
            </select>
          </div>

          <div>
            <label htmlFor="quantity" className={labelBase}>
              Quantity / Sets <span className="text-cocoa-muted font-normal">(optional)</span>
            </label>
            <input
              id="quantity"
              name="quantity"
              type="text"
              maxLength={40}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="e.g. 2 sets / 25 return gift pouches"
              className={inputBase}
            />
          </div>

          <div>
            <label htmlFor="cityPincode" className={labelBase}>
              City &amp; Pincode <span className="text-cocoa-muted font-normal">(optional)</span>
            </label>
            <input
              id="cityPincode"
              name="cityPincode"
              type="text"
              maxLength={80}
              value={cityPincode}
              onChange={(e) => setCityPincode(e.target.value)}
              placeholder="e.g. Krishnagiri 635001"
              className={inputBase}
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className={labelBase}>
            Your Message <span className="text-rose-dark">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            maxLength={1000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your saree colours, preferred occasion date, or questions about shipping and sizing..."
            className={`${inputBase} resize-y`}
          />
          <div className="flex justify-between mt-1">
            {fieldErrors.message?.[0] ? (
              <p className="text-xs text-rose-deep">{fieldErrors.message[0]}</p>
            ) : (
              <span />
            )}
            <span className="text-[11px] text-cocoa-muted">{message.length}/1000</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-rose-dark text-ivory text-[12px] tracking-[0.14em] uppercase hover:bg-rose-deep transition-colors disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Preparing WhatsApp...</span>
              </>
            ) : (
              <>
                <MessageCircle className="w-4 h-4" />
                <span>Send &amp; Redirect to WhatsApp</span>
              </>
            )}
          </button>

          <p className="flex items-center gap-1.5 text-xs text-cocoa-muted">
            <ShieldCheck className="w-4 h-4 text-rose-dark shrink-0" aria-hidden="true" />
            <span>Validated &amp; sent directly to {BRAND.phoneDisplay}</span>
          </p>
        </div>
      </form>

      {/* Live WhatsApp Message Preview */}
      <aside className="lg:col-span-4 bg-blush-light border border-cocoa/12 p-6 sm:p-7 space-y-4 lg:sticky lg:top-28">
        <div className="flex items-center justify-between border-b border-cocoa/12 pb-3">
          <h3 className="font-serif-display text-2xl text-cocoa">Message Preview</h3>
          <span className="text-[10px] tracking-[0.16em] uppercase text-rose-dark font-medium">
            WhatsApp
          </span>
        </div>
        <p className="text-xs text-cocoa-muted leading-relaxed">
          This is the exact message that will be pre-filled when WhatsApp opens:
        </p>
        <div className="bg-ivory border border-cocoa/10 p-4 text-xs text-cocoa whitespace-pre-wrap font-sans leading-relaxed min-h-[190px]">
          {livePreview}
        </div>
        <p className="text-[11px] text-cocoa-muted leading-relaxed">
          Need to share a saree photo for custom valaikappu matching? Once WhatsApp opens, simply
          attach the photo in the chat thread.
        </p>
      </aside>
    </div>
  );
}
