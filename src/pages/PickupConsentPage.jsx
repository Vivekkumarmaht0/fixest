import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  User, 
  Phone, 
  Smartphone, 
  ClipboardList, 
  Wrench, 
  ShieldCheck, 
  MapPin, 
  Tag, 
  AlertTriangle,
  HardDrive,
  Calendar,
  Clock,
  Briefcase,
  Hash,
  X,
  ChevronLeft
} from 'lucide-react';
import Logo from '../components/Logo';
import { apiUrl } from '../lib/api';
import { generatePickupReceipt } from '../utils/pdfGenerator';

// Generate a unique Pickup ID: PU-YYYYMMDD-XXXXX
function generatePickupId() {
  const now = new Date();
  const datePart = now.getFullYear().toString() +
    String(now.getMonth() + 1).padStart(2, '0') +
    String(now.getDate()).padStart(2, '0');
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let randomPart = '';
  for (let i = 0; i < 5; i++) {
    randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `PU-${datePart}-${randomPart}`;
}

export default function PickupConsentPage() {
  const [formData, setFormData] = useState({
    // Pickup ID (auto-generated)
    pickupId: '',

    // Customer Details
    fullName: '',
    phoneNumber: '',
    houseNo: '',
    area: '',
    pincode: '',
    
    // Device Details
    deviceType: 'Smartphone',
    brand: '',
    model: '',
    imei: '',
    
    // Issue Details
    issueDescription: '',
    
    // Physical Condition
    isAllGood: true,
    conditionDescription: '',
    
    // Accessories
    accessories: {
      charger: false,
      adapter: false,
      cable: false,
      battery: false,
      cover: false,
      stylus: false,
      others: false
    },
    
    // Consent
    agreedToTerms: false
  });

  // Auto-generate the Pickup ID on mount
  useEffect(() => {
    setFormData(prev => ({ ...prev, pickupId: generatePickupId() }));
  }, []);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 3;

  const handleNext = () => {
    const form = document.getElementById('pickup-form');
    if (form && form.checkValidity()) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (form) {
      form.reportValidity();
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => Math.max(prev - 1, 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAccessoryChange = (e) => {
    const { name, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      accessories: {
        ...prev.accessories,
        [name]: checked
      }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setIsSubmitting(true);

    const submitData = new FormData();
    submitData.append("pickupId", formData.pickupId);
    submitData.append("fullName", formData.fullName);
    submitData.append("phoneNumber", formData.phoneNumber);
    submitData.append("pickupAddress", `${formData.houseNo}, ${formData.area}, ${formData.pincode}`);
    submitData.append("deviceType", formData.deviceType);
    submitData.append("brand", formData.brand);
    submitData.append("model", formData.model);
    submitData.append("imei", formData.imei);
    submitData.append("issueDescription", formData.issueDescription);
    submitData.append("physicalCondition", formData.isAllGood ? "All Good" : "Physical Damage");
    submitData.append("conditionDescription", formData.conditionDescription || "N/A");

    const collectedAccessories = Object.entries(formData.accessories)
      .filter(([, checked]) => checked)
      .map(([name]) => name.charAt(0).toUpperCase() + name.slice(1))
      .join(', ');
    submitData.append("accessories", collectedAccessories || "None");

    try {
      const res = await fetch(apiUrl('/api/v1/pickups'), {
        method: "POST",
        body: submitData,
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        const fromDetails = Array.isArray(json?.error?.details)
          ? json.error.details.map((d) => d.message).filter(Boolean).join(' ')
          : '';
        const msg =
          json?.error?.message ||
          fromDetails ||
          (res.status === 429 ? 'Too many requests. Please wait and try again.' : `Request failed (${res.status})`);
        throw new Error(msg);
      }
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error('Pickup submit error:', err);
      setSubmitError(err?.message || 'Network error. Check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
        <div className="bg-white border-b border-gray-100 py-4 px-6 flex justify-between items-center">
            <Link to="/"><Logo /></Link>
        </div>
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="bg-white p-10 max-w-lg w-full rounded-3xl shadow-xl text-center border border-gray-100 animate-in fade-in slide-in-from-bottom-4">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12 text-green-500" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Pickup Authorized!</h2>
            <p className="text-gray-600 text-lg mb-6">
              The device pickup consent form has been successfully recorded. The technician is now authorized to transport the device.
            </p>
            <div className="bg-gray-50 rounded-2xl p-4 mb-8 border border-gray-100">
              <p className="text-sm text-gray-500 mb-1">Pickup ID</p>
              <p className="text-2xl font-bold text-primary tracking-wide">{formData.pickupId}</p>
            </div>
            <div className="flex flex-col gap-3">
              <button 
                onClick={async () => await generatePickupReceipt(formData)}
                className="w-full bg-secondary hover:bg-secondary-hover text-white py-3.5 rounded-xl font-bold transition-all shadow-md active:scale-95"
              >
                Download Detailed Receipt
              </button>
              <Link to="/" className="w-full bg-primary hover:bg-primary-hover text-white py-3.5 rounded-xl font-bold transition-all shadow-md active:scale-95">
                Return to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const progress = ((currentStep - 1) / (totalSteps - 1)) * 100;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans selection:bg-primary/20 selection:text-primary">
      {/* Top Nav */}
      <div className="bg-white border-b border-gray-100 py-4 px-6 flex justify-between items-center sticky top-0 z-50">
        <Link to="/">
          <Logo />
        </Link>
        <Link to="/" className="text-gray-500 hover:text-gray-800 flex items-center gap-2 font-medium transition-colors">
          <X className="w-5 h-5" />
          Cancel
        </Link>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 sm:p-8">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">
          
          {/* Left Column: Form */}
          <div className="flex-1">
            {/* Progress Bar */}
            <div className="mb-8 flex items-center justify-between relative max-w-md mx-auto lg:max-w-none">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 rounded-full z-0"></div>
              <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary rounded-full z-0 transition-all duration-300" style={{ width: `${progress}%` }}></div>
              
              {[
                { step: 1, label: 'Customer' },
                { step: 2, label: 'Device' },
                { step: 3, label: 'Condition' }
              ].map((s) => (
                <div key={s.step} className="relative z-10 flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                    currentStep >= s.step ? 'bg-primary text-white ring-4 ring-primary/20' : 'bg-white text-gray-400 border-2 border-gray-200'
                  }`}>
                    {currentStep > s.step ? <CheckCircle2 className="w-5 h-5" /> : s.step}
                  </div>
                  <span className={`mt-2 text-xs font-semibold ${currentStep >= s.step ? 'text-gray-900' : 'text-gray-400'}`}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Form Container */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sm:p-10 min-h-[500px] flex flex-col">
              <form id="pickup-form" onSubmit={handleSubmit} className="flex-1 flex flex-col">
                {/* Step 1: Customer Info */}
                {currentStep === 1 && (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex-1 space-y-8">
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                      <User className="text-primary w-6 h-6" />
                      Customer Details
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Full Name *</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            name="fullName"
                            required
                            value={formData.fullName}
                            onChange={handleInputChange}
                            className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-primary focus:border-primary block pl-12 p-3.5 transition-colors"
                            placeholder="e.g. John Doe"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Phone Number *</label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="tel"
                            name="phoneNumber"
                            required
                            value={formData.phoneNumber}
                            onChange={handleInputChange}
                            className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-primary focus:border-primary block pl-12 p-3.5 transition-colors"
                            placeholder="e.g. 987654XXXX"
                          />
                        </div>
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <label className="block text-sm font-semibold text-gray-700">House no. / Flat No. *</label>
                        <div className="relative">
                          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            name="houseNo"
                            required
                            value={formData.houseNo}
                            onChange={handleInputChange}
                            className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-primary focus:border-primary block pl-12 p-3.5 transition-colors"
                            placeholder="e.g. Flat 4B, Dream Residency"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Area / Colony *</label>
                        <div className="relative">
                          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            name="area"
                            required
                            value={formData.area}
                            onChange={handleInputChange}
                            className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-primary focus:border-primary block pl-12 p-3.5 transition-colors"
                            placeholder="e.g. Kormangala, Sector 3"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Pincode *</label>
                        <div className="relative">
                          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            name="pincode"
                            required
                            value={formData.pincode}
                            onChange={handleInputChange}
                            className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-primary focus:border-primary block pl-12 p-3.5 transition-colors"
                            placeholder="e.g. 560034"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Device Info */}
                {currentStep === 2 && (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex-1 space-y-8">
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                      <Smartphone className="text-primary w-6 h-6" />
                      Device Details
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Device Type *</label>
                        <select
                          name="deviceType"
                          required
                          value={formData.deviceType}
                          onChange={handleInputChange}
                          className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-primary focus:border-primary block p-3.5 transition-colors appearance-none"
                        >  
                          <option value="Smartphone">Smartphone</option>
                          <option value="Laptop">Laptop</option>
                          <option value="Tablet">Tablet</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Brand *</label>
                        <div className="relative">
                          <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            name="brand"
                            required
                            value={formData.brand}
                            onChange={handleInputChange}
                            className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-primary focus:border-primary block pl-12 p-3.5 transition-colors"
                            placeholder="e.g. Apple, Samsung, Dell"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Model *</label>
                        <input
                          type="text"
                          name="model"
                          required
                          value={formData.model}
                          onChange={handleInputChange}
                          className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-primary focus:border-primary block p-3.5 transition-colors"
                          placeholder="e.g. iPhone 13 Pro"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">IMEI / Serial Number *</label>
                        <div className="relative">
                          <HardDrive className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            name="imei"
                            required
                            value={formData.imei}
                            onChange={handleInputChange}
                            className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-primary focus:border-primary block pl-12 p-3.5 transition-colors"
                            placeholder="Enter 15-digit IMEI or Serial No."
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2 md:col-span-2 mt-4">
                        <label className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
                          <Wrench className="w-4 h-4 text-primary" />
                          Describe Issue *
                        </label>
                        <textarea
                          name="issueDescription"
                          required
                          rows="3"
                          value={formData.issueDescription}
                          onChange={handleInputChange}
                          className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-primary focus:border-primary block p-3.5 transition-colors"
                          placeholder="Tell us what is wrong with the device..."
                        ></textarea>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Condition & Accessories */}
                {currentStep === 3 && (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex-1 space-y-8">
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                      <AlertTriangle className="text-primary w-6 h-6" />
                      Physical Condition
                    </h2>
                    
                    <div className="flex flex-col sm:flex-row gap-4 mb-4">
                      <label className={`flex-1 flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.isAllGood ? 'border-primary bg-primary/5 text-primary' : 'border-gray-100 bg-white text-gray-500 hover:border-primary/30 hover:bg-gray-50'}`}>
                        <input
                          type="radio"
                          name="isAllGood"
                          checked={formData.isAllGood === true}
                          onChange={() => setFormData({ ...formData, isAllGood: true, conditionDescription: '' })}
                          className="w-5 h-5 text-primary bg-white border-gray-300 focus:ring-primary"
                        />
                        <span className="font-semibold">All Good</span>
                      </label>
                      
                      <label className={`flex-1 flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${!formData.isAllGood ? 'border-red-500 bg-red-50 text-red-600' : 'border-gray-100 bg-white text-gray-500 hover:border-red-500/30 hover:bg-gray-50'}`}>
                        <input
                          type="radio"
                          name="isAllGood"
                          checked={formData.isAllGood === false}
                          onChange={() => setFormData({ ...formData, isAllGood: false })}
                          className="w-5 h-5 text-red-500 bg-white border-gray-300 focus:ring-red-500"
                        />
                        <span className="font-semibold">Physical Damage</span>
                      </label>
                    </div>

                    {!formData.isAllGood && (
                      <div className="space-y-2 animate-fade-in-up">
                        <label className="block text-sm font-semibold text-red-600">Please describe the physical damage (scratches, dents, cracks) *</label>
                        <textarea
                          name="conditionDescription"
                          required={!formData.isAllGood}
                          rows="2"
                          value={formData.conditionDescription}
                          onChange={handleInputChange}
                          className="w-full bg-red-50/30 border border-red-200 text-gray-900 rounded-xl focus:ring-red-500 focus:border-red-500 block p-3.5 transition-colors"
                          placeholder="e.g. Scratches on bottom right corner, screen cracked..."
                        ></textarea>
                      </div>
                    )}
                    
                    <div className="pt-4 space-y-4">
                      <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                        <Briefcase className="text-primary w-5 h-5" />
                        Accessories Collected
                      </h2>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {[
                          { id: 'charger', label: 'Charger' },
                          { id: 'adapter', label: 'Adapter' },
                          { id: 'cable', label: 'Cable' },
                          { id: 'battery', label: 'Battery' },
                          { id: 'cover', label: 'Bag / Cover' },
                          { id: 'stylus', label: 'Stylus' },
                          { id: 'others', label: 'Others' }
                        ].map((item) => (
                          <label key={item.id} className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${formData.accessories[item.id] ? 'border-primary bg-primary/5 text-primary' : 'border-gray-100 bg-white text-gray-500 hover:bg-gray-50'}`}>
                            <input
                              type="checkbox"
                              name={item.id}
                              checked={formData.accessories[item.id]}
                              onChange={handleAccessoryChange}
                              className="w-5 h-5 text-primary bg-white border-gray-300 rounded focus:ring-primary"
                            />
                            <span className="text-sm font-semibold">{item.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Consent Checkbox */}
                    <div className="pt-6 mt-4 border-t border-gray-100">
                      <label className="flex items-start gap-4 cursor-pointer bg-blue-50/50 p-6 rounded-2xl border border-blue-100 hover:bg-blue-50 transition-colors">
                        <div className="flex items-center h-6 mt-0.5">
                          <input
                            type="checkbox"
                            name="agreedToTerms"
                            required
                            checked={formData.agreedToTerms}
                            onChange={handleInputChange}
                            className="w-6 h-6 text-primary bg-white border-blue-300 rounded focus:ring-primary"
                          />
                        </div>
                        <div>
                          <span className="text-base font-bold text-gray-900 flex items-center gap-1.5 mb-1">
                            <ShieldCheck className="w-5 h-5 text-blue-600" />
                            Customer Consent & Authorization
                          </span>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            I confirm that the device details, physical condition, and accessories noted above are accurate. I authorize Fixest Repair to pick up my device and transport it to the workshop for repair. I understand that any pre-existing damage noted above is not the liability of Fixest Repair. *
                          </p>
                        </div>
                      </label>
                    </div>
                  </div>
                )}

                {submitError && (
                  <div className="mt-4 p-4 rounded-xl bg-red-50 border border-red-100 text-red-800 text-sm font-medium" role="alert">
                    {submitError}
                  </div>
                )}

                {/* Form Navigation Buttons */}
                <div className="mt-8 pt-6 border-t border-gray-100 flex gap-4">
                  {currentStep > 1 && (
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="px-6 py-4 bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold rounded-xl transition-all border border-gray-200"
                    >
                      Back
                    </button>
                  )}
                  
                  {currentStep < totalSteps ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="flex-1 bg-primary hover:bg-primary-hover text-white text-lg font-bold py-4 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                      Continue
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-primary hover:bg-primary-hover text-white text-lg font-bold py-4 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                          Authorizing...
                        </>
                      ) : (
                        <>Authorize Pickup</>
                      )}
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Right Column: Pickup Summary Sidebar */}
          <div className="w-full lg:w-96 flex-shrink-0">
            <div className="sticky top-24 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
              <div className="bg-gradient-to-r from-primary to-blue-600 p-6 text-white">
                <div className="flex items-center gap-2 mb-1 opacity-90">
                  <Hash className="w-4 h-4" />
                  <span className="text-sm font-medium tracking-wider">PICKUP ID</span>
                </div>
                <h3 className="text-2xl font-bold font-mono tracking-wider">{formData.pickupId || 'PU-XXXXXXXXX'}</h3>
              </div>
              
              <div className="p-6 space-y-6 flex-1 overflow-y-auto">
                {/* Customer Summary */}
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Customer</h4>
                  {formData.fullName || formData.phoneNumber || formData.houseNo ? (
                    <div className="space-y-2">
                      {formData.fullName && <p className="font-semibold text-gray-900 flex items-center gap-2"><User className="w-4 h-4 text-gray-400 shrink-0"/>{formData.fullName}</p>}
                      {formData.phoneNumber && <p className="text-sm text-gray-600 flex items-center gap-2"><Phone className="w-4 h-4 text-gray-400 shrink-0"/>{formData.phoneNumber}</p>}
                      {(formData.houseNo || formData.area || formData.pincode) && (
                        <p className="text-sm text-gray-600 flex items-start gap-2 mt-2">
                          <MapPin className="w-4 h-4 text-gray-400 shrink-0 mt-0.5"/>
                          <span>
                            {[formData.houseNo, formData.area, formData.pincode].filter(Boolean).join(', ')}
                          </span>
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-400 italic">Not provided yet</p>
                  )}
                </div>

                <div className="h-px bg-gray-100"></div>

                {/* Device Summary */}
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Device</h4>
                  {formData.brand || formData.model ? (
                    <div className="space-y-2">
                      <p className="font-semibold text-gray-900 flex items-start gap-2">
                        <Smartphone className="w-4 h-4 text-gray-400 mt-0.5 shrink-0"/>
                        <span>{formData.brand} {formData.model}</span>
                      </p>
                      {formData.issueDescription && (
                        <p className="text-sm text-gray-600 bg-gray-50 p-2 rounded-lg mt-2 italic line-clamp-2">
                          "{formData.issueDescription}"
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-400 italic">Not provided yet</p>
                  )}
                </div>

                <div className="h-px bg-gray-100"></div>

                {/* Condition & Accessories Summary */}
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Condition</h4>
                  <div className="space-y-3">
                    <p className={`text-sm font-semibold flex items-center gap-2 ${formData.isAllGood ? 'text-green-600' : 'text-red-600'}`}>
                      {formData.isAllGood ? (
                        <><CheckCircle2 className="w-4 h-4"/> No Physical Damage</>
                      ) : (
                        <><AlertTriangle className="w-4 h-4"/> Has Physical Damage</>
                      )}
                    </p>
                    
                    {(() => {
                      const selectedAccessories = Object.entries(formData.accessories)
                        .filter(([, checked]) => checked)
                        .map(([key]) => key);
                      
                      if (selectedAccessories.length > 0) {
                        return (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {selectedAccessories.map(acc => (
                              <span key={acc} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md capitalize font-medium">
                                {acc}
                              </span>
                            ))}
                          </div>
                        );
                      }
                      return <p className="text-sm text-gray-400 italic">No accessories added</p>;
                    })()}
                  </div>
                </div>


              </div>

              <div className="bg-gray-50 p-4 border-t border-gray-100 flex items-center justify-center gap-2 text-gray-500 text-sm font-medium">
                <ShieldCheck className="w-4 h-4 text-green-500" />
                Secure Workshop Pickup
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
