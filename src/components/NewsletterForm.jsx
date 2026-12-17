import React, { useEffect } from 'react';

const BREVO_ACTION_URL =
  'https://fcbaad74.sibforms.com/serve/MUIFACzpXzTM9aj98nHSI6pe-V5GfAfZPvO5xzWfrO25plovMmvXXFQSUiMKegZDxhk6XiPFrvZg1uHrDWM-KwHerokYsUFmv_mLhzHuOIKn6EX77W49L8wb_j0A131XTS596LOIWI9gq2v6E30AELJ_D7tbEV2yV465VdzVQ3WDKt2w83vx9rXkE1yznqpn_HOX3tFhT5e5k5arjA==';
const TURNSTILE_SITEKEY = '0x4AAAAAAG0pYGVuXHrXpTFe';
const SIB_STYLES_URL = 'https://sibforms.com/forms/end-form/build/sib-styles.css';
const SIB_SCRIPT_URL = 'https://sibforms.com/forms/end-form/build/main.js';
const TURNSTILE_SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js';

export default function NewsletterForm({ onOpenPrivacyPolicy }) {
  useEffect(() => {
    // 1. Load Brevo stylesheet once
    if (!document.querySelector(`link[href="${SIB_STYLES_URL}"]`)) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = SIB_STYLES_URL;
      document.head.appendChild(link);
    }

    // 2. Configure Brevo global validation messages & CAPTCHA callback
    window.REQUIRED_CODE_ERROR_MESSAGE = 'Please choose a country code';
    window.LOCALE = 'en';
    window.EMAIL_INVALID_MESSAGE = window.SMS_INVALID_MESSAGE =
      'The information provided is invalid. Please review the field format and try again.';
    window.REQUIRED_ERROR_MESSAGE = 'This field cannot be left blank. ';
    window.GENERIC_INVALID_MESSAGE =
      'The information provided is invalid. Please review the field format and try again.';
    window.INVALID_NUMBER =
      'The information provided is invalid. Please review the field format and try again.';
    window.INVALID_DATE = 'Please enter a valid date';
    window.REQUIRED_MULTISELECT_MESSAGE = 'Please select at least 1 option';
    window.translation = {
      common: {
        selectedList: '{quantity} list selected',
        selectedLists: '{quantity} lists selected',
        selectedOption: '{quantity} selected',
        selectedOptions: '{quantity} selected',
      },
    };
    window.AUTOHIDE = Boolean(0);

    window.handleCaptchaResponse = function () {
      const captchaEl = document.getElementById('sib-captcha');
      if (captchaEl) {
        const event = new Event('captchaChange');
        captchaEl.dispatchEvent(event);
      }
      if (window.turnstile) {
        window.grecaptcha = window.turnstile;
      }
    };

    // 3. Load Brevo form script once
    if (!document.querySelector(`script[src="${SIB_SCRIPT_URL}"]`)) {
      const sibScript = document.createElement('script');
      sibScript.src = SIB_SCRIPT_URL;
      sibScript.defer = true;
      document.body.appendChild(sibScript);
    }

    // 4. Load Cloudflare Turnstile script once
    if (!document.querySelector(`script[src="${TURNSTILE_SCRIPT_URL}"]`)) {
      const turnstileScript = document.createElement('script');
      turnstileScript.src = TURNSTILE_SCRIPT_URL;
      turnstileScript.async = true;
      turnstileScript.defer = true;
      document.body.appendChild(turnstileScript);
    } else if (window.turnstile) {
      // Re-render Turnstile widget if component remounts after navigation
      const captchaContainer = document.getElementById('sib-captcha');
      if (captchaContainer && captchaContainer.childElementCount === 0) {
        window.turnstile.render(captchaContainer, {
          sitekey: TURNSTILE_SITEKEY,
          callback: window.handleCaptchaResponse,
          language: 'en',
        });
      }
    }
  }, []);

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="w-full glass-card rounded-2xl border border-emerald-100 p-4 sm:p-6 shadow-sm"
    >
      <div className="max-w-3xl mx-auto">
        <div className="mb-4">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200 mb-1.5">
            Double Opt-in Newsletter
          </div>
          <h2
            id="newsletter-heading"
            className="text-lg sm:text-xl font-black text-slate-900 font-heading"
          >
            Stay Updated with PMT Recycling
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Subscribe to receive the latest industry updates, company announcements, recycling insights, and business news.
          </p>
        </div>

        <div className="sib-form" style={{ textAlign: 'left', backgroundColor: 'transparent', padding: 0 }}>
          <div id="sib-form-container" className="sib-form-container">
            {/* Brevo Error Message Panel */}
            <div
              id="error-message"
              role="alert"
              aria-atomic="true"
              className="sib-form-message-panel hidden mb-4 p-3 rounded-lg border border-red-300 bg-red-50 text-red-800 text-xs sm:text-sm"
            >
              <div className="sib-form-message-panel__text sib-form-message-panel__text--center flex items-center gap-2">
                <svg
                  viewBox="0 0 512 512"
                  className="sib-icon sib-notification__icon w-4 h-4 flex-shrink-0 fill-current"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M256 40c118.621 0 216 96.075 216 216 0 119.291-96.61 216-216 216-119.244 0-216-96.562-216-216 0-119.203 96.602-216 216-216m0-32C119.043 8 8 119.083 8 256c0 136.997 111.043 248 248 248s248-111.003 248-248C504 119.083 392.957 8 256 8zm-11.49 120h22.979c6.823 0 12.274 5.682 11.99 12.5l-7 168c-.268 6.428-5.556 11.5-11.99 11.5h-8.979c-6.433 0-11.722-5.073-11.99-11.5l-7-168c-.283-6.818 5.167-12.5 11.99-12.5zM256 340c-15.464 0-28 12.536-28 28s12.536 28 28 28 28-12.536 28-28-12.536-28-28-28z" />
                </svg>
                <span className="sib-form-message-panel__inner-text">
                  Your subscription could not be saved. Please try again.
                </span>
              </div>
            </div>

            {/* Brevo Success Message Panel */}
            <div
              id="success-message"
              role="status"
              aria-atomic="true"
              className="sib-form-message-panel hidden mb-4 p-3 rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-900 text-xs sm:text-sm"
            >
              <div className="sib-form-message-panel__text sib-form-message-panel__text--center flex items-center gap-2">
                <svg
                  viewBox="0 0 512 512"
                  className="sib-icon sib-notification__icon w-4 h-4 flex-shrink-0 fill-current"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm0 464c-118.664 0-216-96.055-216-216 0-118.663 96.055-216 216-216 118.664 0 216 96.055 216 216 0 118.663-96.055 216-216 216zm141.63-274.961L217.15 376.071c-4.705 4.667-12.303 4.637-16.97-.068l-85.878-86.572c-4.667-4.705-4.637-12.303.068-16.97l8.52-8.451c4.705-4.667 12.303-4.637 16.97.068l68.976 69.533 163.441-162.13c4.705-4.667 12.303-4.637 16.97.068l8.451 8.52c4.668 4.705 4.637 12.303-.068 16.97z" />
                </svg>
                <span className="sib-form-message-panel__inner-text">
                  Your subscription has been successful. Please check your inbox to confirm your email address.
                </span>
              </div>
            </div>

            {/* Brevo Form Container */}
            <div
              id="sib-container"
              className="sib-container--large sib-container--vertical"
              style={{
                maxWidth: '100%',
                textAlign: 'left',
                backgroundColor: 'transparent',
                border: 'none',
                padding: 0,
              }}
            >
              <form
                id="sib-form"
                method="POST"
                action={BREVO_ACTION_URL}
                data-type="subscription"
                className="space-y-3.5"
              >
                {/* First Name & Last Name side by side on desktop */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="sib-input sib-form-block" style={{ padding: 0 }}>
                    <div className="form__entry entry_block">
                      <div className="form__label-row">
                        <label
                          className="entry__label block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1"
                          htmlFor="FIRSTNAME"
                          data-required="*"
                        >
                          First Name <span className="text-emerald-700">*</span>
                        </label>
                        <div className="entry__field">
                          <input
                            className="input w-full px-3.5 py-2 rounded-lg text-xs sm:text-sm text-slate-900 bg-white border border-slate-300 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                            maxLength={200}
                            type="text"
                            id="FIRSTNAME"
                            name="FIRSTNAME"
                            autoComplete="given-name"
                            placeholder="e.g. Rajesh"
                            data-required="true"
                            required
                          />
                        </div>
                      </div>
                      <div
                        id="sib-field-9d8ff733a0139ad85279663b3c94569f-3-error"
                        className="entry__error entry__error--primary text-[11px] text-red-600 mt-1"
                      />
                    </div>
                  </div>

                  <div className="sib-input sib-form-block" style={{ padding: 0 }}>
                    <div className="form__entry entry_block">
                      <div className="form__label-row">
                        <label
                          className="entry__label block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1"
                          htmlFor="LASTNAME"
                          data-required="*"
                        >
                          Last Name <span className="text-emerald-700">*</span>
                        </label>
                        <div className="entry__field">
                          <input
                            className="input w-full px-3.5 py-2 rounded-lg text-xs sm:text-sm text-slate-900 bg-white border border-slate-300 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                            maxLength={200}
                            type="text"
                            id="LASTNAME"
                            name="LASTNAME"
                            autoComplete="family-name"
                            placeholder="e.g. Sharma"
                            data-required="true"
                            required
                          />
                        </div>
                      </div>
                      <div
                        id="sib-field-9d8ff733a0139ad85279663b3c94569f-4-error"
                        className="entry__error entry__error--primary text-[11px] text-red-600 mt-1"
                      />
                    </div>
                  </div>
                </div>

                {/* Business Email (Full Width) */}
                <div className="sib-input sib-form-block" style={{ padding: 0 }}>
                  <div className="form__entry entry_block">
                    <div className="form__label-row">
                      <label
                        className="entry__label block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1"
                        htmlFor="EMAIL"
                        data-required="*"
                      >
                        Business Email <span className="text-emerald-700">*</span>
                      </label>
                      <div className="entry__field">
                        <input
                          aria-describedby="sib-field-9d8ff733a0139ad85279663b3c94569f-5-help"
                          className="input w-full px-3.5 py-2 rounded-lg text-xs sm:text-sm text-slate-900 bg-white border border-slate-300 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                          type="email"
                          id="EMAIL"
                          name="EMAIL"
                          autoComplete="email"
                          defaultValue=""
                          placeholder="name@company.com"
                          data-required="true"
                          required
                        />
                      </div>
                    </div>
                    <div
                      id="sib-field-9d8ff733a0139ad85279663b3c94569f-5-error"
                      className="entry__error entry__error--primary text-[11px] text-red-600 mt-1"
                    />
                    <div
                      id="sib-field-9d8ff733a0139ad85279663b3c94569f-5-help"
                      className="entry__specification text-[11px] text-slate-500 mt-1"
                    >
                      Provide your business email address to receive our Double Opt-in confirmation link.
                    </div>
                  </div>
                </div>

                {/* Marketing Consent (OPT_IN) */}
                <div className="sib-optin sib-form-block" data-required="true" style={{ padding: 0 }}>
                  <div className="form__entry entry_mcq">
                    <div className="form__label-row">
                      <label
                        className="entry__label sr-only"
                        id="sib-field-9d8ff733a0139ad85279663b3c94569f-6-label"
                        htmlFor="OPT_IN"
                        data-required="*"
                      >
                        Marketing Consent
                      </label>
                      <div className="entry__choice">
                        <label className="flex items-start gap-2.5 cursor-pointer">
                          <input
                            type="checkbox"
                            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-600 cursor-pointer flex-shrink-0"
                            value="1"
                            aria-labelledby="sib-field-9d8ff733a0139ad85279663b3c94569f-6-label"
                            aria-describedby="sib-field-9d8ff733a0139ad85279663b3c94569f-6-consent sib-field-9d8ff733a0139ad85279663b3c94569f-6-help"
                            id="OPT_IN"
                            name="OPT_IN"
                            required
                          />
                          <span
                            id="sib-field-9d8ff733a0139ad85279663b3c94569f-6-consent"
                            className="text-xs text-slate-700 leading-relaxed"
                          >
                            I agree to receive marketing emails from PMT Recycling. I understand that I can unsubscribe at any time. Please review our{' '}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                if (onOpenPrivacyPolicy) onOpenPrivacyPolicy();
                              }}
                              className="text-emerald-700 hover:text-emerald-900 underline font-semibold cursor-pointer"
                            >
                              Privacy Policy
                            </button>.
                          </span>
                        </label>
                      </div>
                    </div>
                    <div
                      id="sib-field-9d8ff733a0139ad85279663b3c94569f-6-error"
                      className="entry__error entry__error--primary text-[11px] text-red-600 mt-1"
                    />
                    <div
                      id="sib-field-9d8ff733a0139ad85279663b3c94569f-6-help"
                      className="entry__specification text-[11px] text-slate-500 mt-1"
                    >
                      You may unsubscribe at any time using the link in our newsletter.
                    </div>
                  </div>
                </div>

                {/* Cloudflare Turnstile CAPTCHA */}
                <div className="sib-captcha sib-form-block" style={{ padding: 0 }}>
                  <div className="form__entry entry_block">
                    <div className="form__label-row">
                      <div
                        className="cf-turnstile g-recaptcha"
                        data-sitekey={TURNSTILE_SITEKEY}
                        id="sib-captcha"
                        data-callback="handleCaptchaResponse"
                        data-language="en"
                      />
                    </div>
                    <div
                      id="sib-field-9d8ff733a0139ad85279663b3c94569f-7-error"
                      className="entry__error entry__error--primary text-[11px] text-red-600 mt-1"
                    />
                  </div>
                </div>

                {/* Subscribe Button */}
                <div className="sib-form-block pt-1" style={{ padding: 0, textAlign: 'left' }}>
                  <button
                    className="sib-form-block__button sib-form-block__button-with-loader inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-sm transition-colors cursor-pointer"
                    form="sib-form"
                    type="submit"
                  >
                    <svg
                      className="icon clickable__icon progress-indicator__icon sib-hide-loader-icon w-3.5 h-3.5 fill-current"
                      viewBox="0 0 512 512"
                      aria-hidden="true"
                    >
                      <path d="M460.116 373.846l-20.823-12.022c-5.541-3.199-7.54-10.159-4.663-15.874 30.137-59.886 28.343-131.652-5.386-189.946-33.641-58.394-94.896-95.833-161.827-99.676C261.028 55.961 256 50.751 256 44.352V20.309c0-6.904 5.808-12.337 12.703-11.982 83.556 4.306 160.163 50.864 202.11 123.677 42.063 72.696 44.079 162.316 6.031 236.832-3.14 6.148-10.75 8.461-16.728 5.01z" />
                    </svg>
                    <span>Subscribe</span>
                  </button>
                </div>

                {/* Hidden Anti-Spam & Locale Fields */}
                <input
                  type="text"
                  name="email_address_check"
                  defaultValue=""
                  className="input--hidden"
                  style={{ display: 'none' }}
                  aria-hidden="true"
                  tabIndex={-1}
                />
                <input type="hidden" name="locale" value="en" />
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
