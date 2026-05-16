import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronLeft, CheckCircle2, User, Phone, MapPin, Smartphone, Laptop, Tablet, Gamepad2, Wrench, Calendar, Clock, ShieldCheck, Mail, Shield, ShieldPlus, ArrowRight, X, Droplets, Battery, Camera, Cpu, Download } from 'lucide-react';
import Logo from '../components/Logo';
import { apiUrl } from '../lib/api';
import { generateBookingReceipt } from '../utils/pdfGenerator';

export default function BookingPage() {
  const [searchParams] = useSearchParams();
  const isExtension = searchParams.get('extend') === 'true';
  const prefillServiceId = searchParams.get('serviceId') || '';

  const generateServiceId = () => {
    return 'FIX-' + Math.random().toString(36).substring(2, 8).toUpperCase();
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Multi-step State
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 3;

  // Form State
  const [formData, setFormData] = useState({
    serviceId: prefillServiceId || (!isExtension ? generateServiceId() : ''),
    deviceCategory: '', // Phone, Laptop, Tablet, Console
    brand: '',
    model: '',
    primaryIssue: '',
    issueDetails: '',
    houseNo: '',
    area: '',
    city: 'Ranchi',
    pincode: '',
    serviceMode: 'Workshop Pickup', // default
    visitDate: '',
    timeSlot: '',
    fullName: '',
    phoneNumber: '',
    agreedToTerms: true, // auto true for now
    website: '' // honeypot
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleCategorySelect = (cat) => setFormData({ ...formData, deviceCategory: cat });
  const handleIssueSelect = (issue) => setFormData({ ...formData, primaryIssue: issue });
  const handleModeSelect = (mode) => setFormData({ ...formData, serviceMode: mode });
  const handleDateSelect = (date) => setFormData({ ...formData, visitDate: date });
  const handleTimeSelect = (time) => setFormData({ ...formData, timeSlot: time });

  // Generate next 4 dates
  const getNextDates = () => {
    const dates = [];
    for (let i = 0; i < 4; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push(d);
    }
    return dates;
  };

  const nextDates = getNextDates();

  const getEstimatedCost = () => {
    if (!formData.primaryIssue) return 'Pending';
    
    switch (formData.primaryIssue) {
      case 'Screen Replacement': return '₹1,500 - ₹5,000+';
      case 'Battery': return '₹800 - ₹2,500';
      case 'Water Damage': return 'Inspection Required';
      case 'Charging Port': return '₹500 - ₹1,500';
      case 'Camera': return '₹1,000 - ₹3,500';
      case 'Software / Other': return 'From ₹300';
      default: return 'Pending';
    }
  };

  const handleNext = () => {
    if (currentStep === 1) {
      if (!formData.deviceCategory || !formData.brand || !formData.model) {
        alert("Please select category, brand, and model.");
        return;
      }
    }
    if (currentStep === 2) {
      if (!formData.primaryIssue) {
        alert("Please select the primary issue.");
        return;
      }
    }
    setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.houseNo || !formData.area || !formData.pincode || !formData.fullName || !formData.phoneNumber || !formData.visitDate || !formData.timeSlot) {
        alert("Please fill all required scheduling and contact fields.");
        return;
    }
    
    setSubmitError('');
    setIsSubmitting(true);

    const submitData = new FormData();
    submitData.append("serviceId", formData.serviceId);
    submitData.append("fullName", formData.fullName);
    submitData.append("phoneNumber", formData.phoneNumber);
    submitData.append("fullAddress", `${formData.houseNo}, ${formData.area}, ${formData.city}`);
    submitData.append("pincode", formData.pincode);
    submitData.append("deviceType", formData.deviceCategory);
    submitData.append("deviceName", formData.brand);
    submitData.append("deviceModel", formData.model);
    submitData.append("warranty", formData.serviceMode);
    submitData.append("website", formData.website);
    submitData.append("problem", formData.primaryIssue);
    submitData.append("problemDescription", formData.issueDetails);
    submitData.append("visitDate", formData.visitDate);
    submitData.append("timeSlot", formData.timeSlot);

    try {
      const res = await fetch(apiUrl('/api/v1/bookings'), {
        method: 'POST',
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
      setIsSuccess(true);
    } catch (err) {
      console.error('Booking submit error:', err);
      setSubmitError(err?.message || 'Network error. Check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-light flex flex-col font-sans">
        <div className="bg-white border-b border-gray-100 py-4 px-6 flex justify-between items-center">
            <Link to="/"><Logo /></Link>
        </div>
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="bg-white p-10 max-w-lg w-full rounded-3xl shadow-xl text-center border border-gray-100">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12 text-green-500" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Request Submitted!</h2>
            <p className="text-gray-600 text-lg mb-6">
              Our technician will contact you shortly to confirm your preferred time slot on <strong>{formData.visitDate}</strong>.
            </p>
            <div className="bg-gray-50 rounded-2xl p-4 mb-8 border border-gray-100">
              <p className="text-sm text-gray-500 mb-1">Your Service ID</p>
              <p className="text-2xl font-bold text-primary tracking-wide">{formData.serviceId}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => generateBookingReceipt({ ...formData, estimatedCost: getEstimatedCost() })}
                className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white py-3.5 rounded-xl font-bold transition-all shadow-md active:scale-95"
              >
                <Download className="w-5 h-5" />
                Receipt
              </button>
              <Link to="/" className="flex-1 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-900 py-3.5 rounded-xl font-bold transition-all shadow-sm active:scale-95">
                Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const progress = ((currentStep - 1) / (totalSteps - 1)) * 100;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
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
                { step: 1, label: 'Device Info' },
                { step: 2, label: 'Issue Details' },
                { step: 3, label: 'Schedule' }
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
              
              <input type="text" name="website" value={formData.website || ""} onChange={handleInputChange} style={{ display: "none" }} autoComplete="off" />

              {/* Step 1: Device Info */}
              {currentStep === 1 && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">What needs fixing?</h2>
                  
                  <div className="space-y-8">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">Device Category *</label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {[
                          { id: 'Phone', icon: Smartphone },
                          { id: 'Laptop', icon: Laptop },
                          { id: 'Tablet', icon: Tablet },
                          { id: 'Console', icon: Gamepad2 }
                        ].map((cat) => {
                          const Icon = cat.icon;
                          const isActive = formData.deviceCategory === cat.id;
                          return (
                            <button
                              key={cat.id}
                              type="button"
                              onClick={() => handleCategorySelect(cat.id)}
                              className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${
                                isActive ? 'border-primary bg-primary/5 text-primary' : 'border-gray-100 bg-white text-gray-500 hover:border-primary/30 hover:bg-gray-50'
                              }`}
                            >
                              <Icon className={`w-8 h-8 mb-2 ${isActive ? 'text-primary' : 'text-gray-400'}`} />
                              <span className="font-semibold text-sm">{cat.id}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Brand *</label>
                        <input
                          type="text"
                          name="brand"
                          value={formData.brand}
                          onChange={handleInputChange}
                          className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-primary focus:border-primary block p-3.5 transition-colors"
                          placeholder="e.g. Apple, Samsung"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Model *</label>
                        <input
                          type="text"
                          name="model"
                          value={formData.model}
                          onChange={handleInputChange}
                          className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-primary focus:border-primary block p-3.5 transition-colors"
                          placeholder="e.g. iPhone 15 Pro"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Issue Details */}
              {currentStep === 2 && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">What seems to be the issue?</h2>
                  
                  <div className="space-y-8">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {[
                        { id: 'Screen Replacement', icon: Smartphone },
                        { id: 'Battery', icon: Battery },
                        { id: 'Water Damage', icon: Droplets },
                        { id: 'Charging Port', icon: Wrench },
                        { id: 'Camera', icon: Camera },
                        { id: 'Software / Other', icon: Cpu }
                      ].map((issue) => {
                        const Icon = issue.icon;
                        const isActive = formData.primaryIssue === issue.id;
                        return (
                          <button
                            key={issue.id}
                            type="button"
                            onClick={() => handleIssueSelect(issue.id)}
                            className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 text-center transition-all ${
                              isActive ? 'border-primary bg-primary/5 text-primary' : 'border-gray-100 bg-white text-gray-500 hover:border-primary/30 hover:bg-gray-50'
                            }`}
                          >
                            <Icon className={`w-8 h-8 mb-3 ${isActive ? 'text-primary' : 'text-gray-400'}`} />
                            <span className="font-semibold text-sm leading-tight">{issue.id}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">Additional details (Optional)</label>
                      <textarea
                        name="issueDetails"
                        rows="3"
                        value={formData.issueDetails}
                        onChange={handleInputChange}
                        className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-primary focus:border-primary block p-3.5 transition-colors resize-none"
                        placeholder="Tell us what happened and how the device is behaving..."
                      ></textarea>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Schedule */}
              {currentStep === 3 && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8 flex-1">
                  
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Where should we meet?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">Full Name *</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none"><User className="w-5 h-5 text-gray-400"/></div>
                                <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-primary focus:border-primary block p-3.5 pl-10 transition-colors" placeholder="Your Name" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">Phone Number *</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none"><Phone className="w-5 h-5 text-gray-400"/></div>
                                <input type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-primary focus:border-primary block p-3.5 pl-10 transition-colors" placeholder="Phone Number" />
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="space-y-2 md:col-span-1">
                        <label className="block text-sm font-semibold text-gray-700">House / Flat No. *</label>
                        <input
                          type="text"
                          name="houseNo"
                          value={formData.houseNo}
                          onChange={handleInputChange}
                          className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-primary focus:border-primary block p-3.5 transition-colors"
                          placeholder="e.g. 402, Block A"
                        />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <label className="block text-sm font-semibold text-gray-700">Area / Colony *</label>
                        <input
                          type="text"
                          name="area"
                          value={formData.area}
                          onChange={handleInputChange}
                          className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-primary focus:border-primary block p-3.5 transition-colors"
                          placeholder="e.g. Kanke Road"
                        />
                      </div>
                      <div className="space-y-2 md:col-span-1">
                        <label className="block text-sm font-semibold text-gray-700">Pincode *</label>
                        <input
                          type="text"
                          name="pincode"
                          value={formData.pincode}
                          onChange={handleInputChange}
                          className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-primary focus:border-primary block p-3.5 transition-colors"
                          placeholder="e.g. 834008"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Select Service Mode</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { id: 'Workshop Pickup', desc: 'Picked up, repaired & returned (2-5 hrs)' }
                      ].map(mode => (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => handleModeSelect(mode.id)}
                          className={`flex flex-col text-left p-4 rounded-xl border-2 transition-all ${
                            formData.serviceMode === mode.id ? 'border-primary bg-primary/5' : 'border-gray-100 bg-white hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center justify-between w-full mb-1">
                            <span className={`font-bold ${formData.serviceMode === mode.id ? 'text-primary' : 'text-gray-900'}`}>{mode.id}</span>
                            {formData.serviceMode === mode.id && <CheckCircle2 className="w-5 h-5 text-primary" />}
                          </div>
                          <span className="text-sm text-gray-500">{mode.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Choose a Slot</h3>
                    <div className="space-y-4">
                      {/* Dates */}
                      <div className="flex overflow-x-auto pb-2 gap-3 snap-x [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                        {nextDates.map((d, i) => {
                          const dateString = d.toISOString().split('T')[0];
                          const isActive = formData.visitDate === dateString;
                          const dayName = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-US', { weekday: 'short' });
                          const dateNum = d.getDate();
                          return (
                            <button
                              key={dateString}
                              type="button"
                              onClick={() => handleDateSelect(dateString)}
                              className={`flex-shrink-0 snap-start flex flex-col items-center justify-center w-20 h-24 rounded-2xl border-2 transition-all ${
                                isActive ? 'border-primary bg-primary text-white shadow-md' : 'border-gray-100 bg-white text-gray-600 hover:border-primary/30'
                              }`}
                            >
                              <span className={`text-xs font-semibold uppercase mb-1 ${isActive ? 'text-blue-100' : 'text-gray-400'}`}>{dayName}</span>
                              <span className="text-2xl font-black">{dateNum}</span>
                            </button>
                          );
                        })}
                      </div>
                      
                      {/* Times */}
                      {formData.visitDate && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-in fade-in zoom-in-95">
                          {['10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM'].map(time => {
                            const isActive = formData.timeSlot === time;
                            return (
                              <button
                                key={time}
                                type="button"
                                onClick={() => handleTimeSelect(time)}
                                className={`py-3 px-2 rounded-xl border-2 text-sm font-semibold transition-all ${
                                  isActive ? 'border-primary bg-primary/5 text-primary' : 'border-gray-100 bg-white text-gray-600 hover:border-primary/30 hover:bg-gray-50'
                                }`}
                              >
                                {time}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              )}

              {/* Form Footer */}
              <div className="mt-10 pt-6 border-t border-gray-100 flex items-center justify-between">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="flex items-center gap-2 text-gray-500 font-semibold hover:text-gray-900 transition-colors py-2 px-4 rounded-lg hover:bg-gray-100"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    Back
                  </button>
                ) : <div></div>}

                {currentStep < totalSteps && (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex items-center gap-2 bg-gray-900 hover:bg-black text-white py-3.5 px-8 rounded-xl font-bold transition-all shadow-md hover:shadow-lg active:scale-95"
                  >
                    Continue
                    <ArrowRight className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Sidebar */}
          <div className="w-full lg:w-96 flex-shrink-0">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 lg:sticky lg:top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Repair Summary</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                    <Smartphone className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Device</p>
                    <p className="font-bold text-gray-900">
                      {formData.brand && formData.model ? `${formData.brand} ${formData.model}` : 'Not selected'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                    <Wrench className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Issue</p>
                    <p className="font-bold text-gray-900">
                      {formData.primaryIssue || 'Not selected'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pb-6 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Schedule</p>
                    <p className="font-bold text-gray-900 leading-tight whitespace-pre-line">
                      {formData.visitDate && formData.timeSlot ? `${formData.serviceMode}\n${formData.visitDate} at ${formData.timeSlot}` : 'Pending...'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <p className="text-gray-500 font-medium">Estimated Total</p>
                  <p className={`text-2xl font-black ${getEstimatedCost() === 'Pending' ? 'text-gray-400' : 'text-gray-900'}`}>
                    {getEstimatedCost()}
                  </p>
                </div>

                <div className="bg-green-50 border border-green-100 rounded-xl p-4 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-green-900 text-sm">15-Day Warranty</p>
                    <p className="text-xs text-green-700 mt-0.5">All repairs are covered by our comprehensive warranty.</p>
                  </div>
                </div>

                {submitError && (
                  <div className="mt-4 p-4 rounded-xl bg-red-50 border border-red-100 text-red-800 text-sm font-medium" role="alert">
                    {submitError}
                  </div>
                )}
                {currentStep === totalSteps && (
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary-hover text-white py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none mt-6"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Processing...
                      </>
                    ) : (
                      <>Confirm Booking</>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

