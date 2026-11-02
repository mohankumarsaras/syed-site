import React, { useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { IconSend, IconCheckCircle, IconAlertCircle, IconRefresh } from './Icons';

export default function QuoteForm({ initialMaterial = "", className = "" }) {
  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    businessEmail: "",
    companyName: "",
    requirementsNote: initialMaterial ? `Requirement for ${initialMaterial} processing equipment.` : ""
  });

  const [formStatus, setFormStatus] = useState({
    submitting: false,
    submitted: false,
    error: null,
    isDemo: false
  });

  const [validationErrors, setValidationErrors] = useState({});

  const validate = () => {
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = "Please enter contact person name.";
    
    const cleanMobile = formData.mobileNumber.replace(/[\s-]/g, '');
    if (!cleanMobile) {
      errors.mobileNumber = "10-digit mobile number is required.";
    } else if (!/^(?:\+91|0)?[6-9]\d{9}$/.test(cleanMobile)) {
      errors.mobileNumber = "Enter a valid 10-digit mobile number.";
    }

    if (!formData.businessEmail.trim()) {
      errors.businessEmail = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.businessEmail)) {
      errors.businessEmail = "Please enter a valid email address.";
    }

    if (!formData.companyName.trim()) errors.companyName = "Company / Firm name is required.";

    if (!formData.requirementsNote.trim()) {
      errors.requirementsNote = "Please describe your machinery requirements.";
    }

    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (validationErrors[name]) {
      setValidationErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    setFormStatus({ submitting: true, submitted: false, error: null, isDemo: false });

    const endpoint = siteConfig.enquiryService.endpointUrl;

    if (!endpoint || siteConfig.enquiryService.isDemoMode) {
      setTimeout(() => {
        setFormStatus({
          submitting: false,
          submitted: true,
          error: null,
          isDemo: true
        });
      }, 500);
      return;
    }

    try {
      const payload = {
        access_key: siteConfig.enquiryService.web3FormsAccessKey || "008117f8-ae06-42ea-b853-53a756280c2e",
        subject: `New Machinery Proposal Request from ${formData.companyName}`,
        from_name: "PMT Recycling Proposal Desk",
        name: formData.fullName,
        email: formData.businessEmail,
        phone: formData.mobileNumber,
        company: formData.companyName,
        message: formData.requirementsNote,
        botcheck: "" // Honey pot anti-spam check
      };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || `Submission failed with status ${response.status}`);
      }

      setFormStatus({
        submitting: false,
        submitted: true,
        error: null,
        isDemo: false
      });
    } catch (err) {
      setFormStatus({
        submitting: false,
        submitted: false,
        error: err.message || "Failed to submit quote inquiry. Please try WhatsApp or email directly.",
        isDemo: false
      });
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      mobileNumber: "",
      businessEmail: "",
      companyName: "",
      requirementsNote: ""
    });
    setFormStatus({ submitting: false, submitted: false, error: null, isDemo: false });
    setValidationErrors({});
  };

  return (
    <div className={`w-full ${className}`}>
      {formStatus.submitted ? (
        <div className="p-6 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <IconCheckCircle className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-slate-900 font-heading">
              Proposal Request Submitted
            </h4>
            <p className="text-xs text-slate-600 mt-1 max-w-sm mx-auto">
              Inquiry registered for review by the <strong>PMT Recycling</strong> commercial dispatch desk.
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg hover:bg-emerald-800 transition-colors cursor-pointer"
          >
            <IconRefresh className="w-4 h-4 text-white" />
            <span>Submit Another Inquiry</span>
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 font-heading">
              Direct Sales Specification Request
            </h3>
            <span className="text-[11px] text-emerald-800 uppercase tracking-wider font-semibold">
              Official Quotation
            </span>
          </div>

          {formStatus.error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 flex items-start gap-2.5 text-xs">
              <IconAlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{formStatus.error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Contact Person */}
            <div>
              <label htmlFor="fullName" className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                Contact Person <span className="text-emerald-700">*</span>
              </label>
              <input
                id="fullName"
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="e.g. Rajesh Sharma"
                className={`w-full px-3.5 py-2 rounded-lg text-xs sm:text-sm text-slate-900 bg-white border transition-colors focus:outline-none ${
                  validationErrors.fullName ? 'border-red-500 focus:border-red-500' : 'border-slate-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600'
                }`}
              />
              {validationErrors.fullName && (
                <p className="mt-1 text-[11px] text-red-500">{validationErrors.fullName}</p>
              )}
            </div>

            {/* Mobile / WhatsApp */}
            <div>
              <label htmlFor="mobileNumber" className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                Mobile / WhatsApp <span className="text-emerald-700">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-emerald-700">
                  +91
                </span>
                <input
                  id="mobileNumber"
                  type="tel"
                  name="mobileNumber"
                  value={formData.mobileNumber}
                  onChange={handleChange}
                  placeholder="98765 43210"
                  className={`w-full pl-11 pr-3.5 py-2 rounded-lg text-xs sm:text-sm text-slate-900 bg-white border transition-colors focus:outline-none ${
                    validationErrors.mobileNumber ? 'border-red-500 focus:border-red-500' : 'border-slate-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600'
                  }`}
                />
              </div>
              {validationErrors.mobileNumber && (
                <p className="mt-1 text-[11px] text-red-500">{validationErrors.mobileNumber}</p>
              )}
            </div>

            {/* Business Email */}
            <div>
              <label htmlFor="businessEmail" className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                Corporate Email <span className="text-emerald-700">*</span>
              </label>
              <input
                id="businessEmail"
                type="email"
                name="businessEmail"
                value={formData.businessEmail}
                onChange={handleChange}
                placeholder="purchasing@company.in"
                className={`w-full px-3.5 py-2 rounded-lg text-xs sm:text-sm text-slate-900 bg-white border transition-colors focus:outline-none ${
                  validationErrors.businessEmail ? 'border-red-500 focus:border-red-500' : 'border-slate-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600'
                }`}
              />
              {validationErrors.businessEmail && (
                <p className="mt-1 text-[11px] text-red-500">{validationErrors.businessEmail}</p>
              )}
            </div>

            {/* Company / Firm Name */}
            <div>
              <label htmlFor="companyName" className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                Firm / Enterprise <span className="text-emerald-700">*</span>
              </label>
              <input
                id="companyName"
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="e.g. Micromatic Tools and Machinery"
                className={`w-full px-3.5 py-2 rounded-lg text-xs sm:text-sm text-slate-900 bg-white border transition-colors focus:outline-none ${
                  validationErrors.companyName ? 'border-red-500 focus:border-red-500' : 'border-slate-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600'
                }`}
              />
              {validationErrors.companyName && (
                <p className="mt-1 text-[11px] text-red-500">{validationErrors.companyName}</p>
              )}
            </div>
          </div>

          {/* Requirements Note */}
          <div>
            <label htmlFor="requirementsNote" className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
              Machinery Model / Material & Capacity Needs <span className="text-emerald-700">*</span>
            </label>
            <textarea
              id="requirementsNote"
              name="requirementsNote"
              rows={2}
              value={formData.requirementsNote}
              onChange={handleChange}
              placeholder="e.g. PCB recycling line 500 kg/hr or Dual-Shaft E-Waste Shredder..."
              className={`w-full px-3.5 py-2 rounded-lg text-xs sm:text-sm text-slate-900 bg-white border transition-colors focus:outline-none resize-none ${
                validationErrors.requirementsNote ? 'border-red-500 focus:border-red-500' : 'border-slate-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600'
              }`}
            ></textarea>
            {validationErrors.requirementsNote && (
              <p className="mt-1 text-[11px] text-red-500">{validationErrors.requirementsNote}</p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <span className="text-[11px] text-slate-500">
              Direct review by PMT Recycling commercial desk.
            </span>
            <button
              type="submit"
              disabled={formStatus.submitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 active:scale-95 disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              {formStatus.submitting ? (
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Sending...</span>
                </div>
              ) : (
                <>
                  <span>Send Proposal Request</span>
                  <IconSend className="w-3.5 h-3.5 text-white" />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
