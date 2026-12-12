import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  X,
  CheckCircle2,
  Sparkles,
  Phone,
  Mail,
  User,
  GraduationCap,
  Calendar,
  MessageCircle
} from 'lucide-react';
import { schoolContent } from '../../data/schoolContent';
import Button from './Button';

const GRADES_LIST = [
  'Nursery (Age 3+)',
  'LKG / Lower Kindergarten (Age 4+)',
  'UKG / Upper Kindergarten (Age 5+)',
  'Class 1 (Age 6+)',
  'Class 2',
  'Class 3',
  'Class 4',
  'Class 5',
  'Class 6',
  'Class 7',
  'Class 8'
];

function resolveGradeOption(input) {
  if (!input) return GRADES_LIST[0];
  const lower = input.toLowerCase();
  if (lower.includes('nursery')) return GRADES_LIST[0];
  if (lower.includes('lkg') || lower.includes('kindergarten')) return GRADES_LIST[1];
  if (lower.includes('ukg')) return GRADES_LIST[2];
  if (lower.includes('primary')) return GRADES_LIST[3];
  if (lower.includes('middle')) return GRADES_LIST[8];
  const match = GRADES_LIST.find((g) => g.toLowerCase() === lower);
  return match || GRADES_LIST[0];
}

export default function AdmissionModal({ isOpen, onClose, initialGrade = 'Nursery (Age 3+)' }) {
  const [submitted, setSubmitted] = useState(false);
  const [refNumber, setRefNumber] = useState('');
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    childDob: '',
    grade: resolveGradeOption(initialGrade),
    phone: '',
    email: '',
    needTransport: 'yes'
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      grade: resolveGradeOption(initialGrade)
    }));
  }, [initialGrade, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.parentName.trim()) newErrors.parentName = 'Parent name is required';
    if (!formData.childName.trim()) newErrors.childName = "Child's name is required";
    if (!formData.childDob) newErrors.childDob = 'Date of birth is required';
    if (!formData.phone.trim() || formData.phone.length < 10) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      newErrors.email = 'Please enter a valid email address';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      confetti({
        particleCount: 110,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#E89D16', '#2F855A', '#D15B3B', '#152C22', '#1D4ED8']
      });
    } catch (err) {
      // ignore
    }

    const generatedRef = 'LOIS-' + Math.floor(100000 + Math.random() * 900000);
    setRefNumber(generatedRef);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#152C22]/75 backdrop-blur-sm cursor-pointer"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl bg-[#FAF7F0] border border-[#152C22]/20 rounded-[28px] shadow-2xl overflow-hidden z-10 my-8"
          >
            {/* Header */}
            <div className="bg-[#152C22] px-6 py-5 flex items-center justify-between text-[#FAF7F0]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#E89D16] text-[#152C22] font-display font-bold flex items-center justify-center text-lg">
                  LO
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-[#FAF7F0] tracking-tight">
                    Little Oak Admissions Desk
                  </h3>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#E89D16]">
                    Session 2026–27 · Nursery to Class 8
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 max-h-[76vh] overflow-y-auto">
              {submitted ? (
                <div className="text-center py-6">
                  <div className="w-16 h-16 bg-[#E3F0E6] border border-[#2F855A]/40 text-[#2F855A] rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-display font-bold text-[#152C22]">
                    Enquiry Registered Warmly
                  </h4>
                  <p className="text-xs font-mono uppercase tracking-widest text-[#1E563B] bg-[#E3F0E6] inline-block px-3.5 py-1 rounded-full mt-2">
                    Reference ID: <strong>{refNumber}</strong>
                  </p>
                  <p className="text-sm text-[#152C22]/80 mt-3 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{formData.parentName}</strong>! Our Admissions Counselor will reach out at{' '}
                    <strong>{formData.phone}</strong> within 24 hours to invite{' '}
                    <strong>{formData.childName}</strong> for a friendly campus walk and play visit.
                  </p>

                  <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href={schoolContent.brand.contact.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#2F855A] text-white text-sm font-heading font-semibold hover:bg-[#276E4A] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Chat on WhatsApp</span>
                    </a>
                    <Button variant="secondary" onClick={handleReset}>
                      Done
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <p className="text-xs text-[#152C22]/70 mb-2">
                    Share a few details below to receive our 2026–27 prospectus and schedule a guided walk through our campus.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono font-bold text-[#152C22]/70 uppercase tracking-wider mb-1">
                        Parent / Guardian *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 w-4 h-4 text-[#152C22]/40" />
                        <input
                          type="text"
                          name="parentName"
                          value={formData.parentName}
                          onChange={handleChange}
                          placeholder="e.g. Dr. Rajesh Sharma"
                          className={`w-full pl-9 pr-3 py-2 text-sm rounded-xl border bg-white focus:outline-none focus:ring-2 ${
                            errors.parentName
                              ? 'border-red-400 focus:ring-red-300'
                              : 'border-[#152C22]/20 focus:ring-[#E89D16]'
                          }`}
                        />
                      </div>
                      {errors.parentName && (
                        <span className="text-[11px] text-red-600 mt-0.5 block">{errors.parentName}</span>
                      )}
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono font-bold text-[#152C22]/70 uppercase tracking-wider mb-1">
                        Child’s Name *
                      </label>
                      <div className="relative">
                        <Sparkles className="absolute left-3 top-3 w-4 h-4 text-[#152C22]/40" />
                        <input
                          type="text"
                          name="childName"
                          value={formData.childName}
                          onChange={handleChange}
                          placeholder="e.g. Ananya Sharma"
                          className={`w-full pl-9 pr-3 py-2 text-sm rounded-xl border bg-white focus:outline-none focus:ring-2 ${
                            errors.childName
                              ? 'border-red-400 focus:ring-red-300'
                              : 'border-[#152C22]/20 focus:ring-[#E89D16]'
                          }`}
                        />
                      </div>
                      {errors.childName && (
                        <span className="text-[11px] text-red-600 mt-0.5 block">{errors.childName}</span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono font-bold text-[#152C22]/70 uppercase tracking-wider mb-1">
                        Child’s Birth Date *
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-3 w-4 h-4 text-[#152C22]/40" />
                        <input
                          type="date"
                          name="childDob"
                          value={formData.childDob}
                          onChange={handleChange}
                          className={`w-full pl-9 pr-3 py-2 text-sm rounded-xl border bg-white focus:outline-none focus:ring-2 ${
                            errors.childDob
                              ? 'border-red-400 focus:ring-red-300'
                              : 'border-[#152C22]/20 focus:ring-[#E89D16]'
                          }`}
                        />
                      </div>
                      {errors.childDob && (
                        <span className="text-[11px] text-red-600 mt-0.5 block">{errors.childDob}</span>
                      )}
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono font-bold text-[#152C22]/70 uppercase tracking-wider mb-1">
                        Wing / Grade *
                      </label>
                      <div className="relative">
                        <GraduationCap className="absolute left-3 top-3 w-4 h-4 text-[#152C22]/40" />
                        <select
                          name="grade"
                          value={formData.grade}
                          onChange={handleChange}
                          className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-[#152C22]/20 bg-white focus:outline-none focus:ring-2 focus:ring-[#E89D16]"
                        >
                          {GRADES_LIST.map((g) => (
                            <option key={g} value={g}>
                              {g}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono font-bold text-[#152C22]/70 uppercase tracking-wider mb-1">
                        Phone / WhatsApp *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 w-4 h-4 text-[#152C22]/40" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className={`w-full pl-9 pr-3 py-2 text-sm rounded-xl border bg-white focus:outline-none focus:ring-2 ${
                            errors.phone
                              ? 'border-red-400 focus:ring-red-300'
                              : 'border-[#152C22]/20 focus:ring-[#E89D16]'
                          }`}
                        />
                      </div>
                      {errors.phone && (
                        <span className="text-[11px] text-red-600 mt-0.5 block">{errors.phone}</span>
                      )}
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono font-bold text-[#152C22]/70 uppercase tracking-wider mb-1">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 w-4 h-4 text-[#152C22]/40" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="rajesh@example.com"
                          className={`w-full pl-9 pr-3 py-2 text-sm rounded-xl border bg-white focus:outline-none focus:ring-2 ${
                            errors.email
                              ? 'border-red-400 focus:ring-red-300'
                              : 'border-[#152C22]/20 focus:ring-[#E89D16]'
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <span className="text-[11px] text-red-600 mt-0.5 block">{errors.email}</span>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono font-bold text-[#152C22]/70 uppercase tracking-wider mb-1.5">
                      School Bus Transport Required?
                    </label>
                    <div className="flex gap-5">
                      <label className="flex items-center gap-2 text-sm cursor-pointer">
                        <input
                          type="radio"
                          name="needTransport"
                          value="yes"
                          checked={formData.needTransport === 'yes'}
                          onChange={handleChange}
                          className="accent-[#152C22]"
                        />
                        <span>Yes, GPS Bus Route</span>
                      </label>
                      <label className="flex items-center gap-2 text-sm cursor-pointer">
                        <input
                          type="radio"
                          name="needTransport"
                          value="no"
                          checked={formData.needTransport === 'no'}
                          onChange={handleChange}
                          className="accent-[#152C22]"
                        />
                        <span>Self Drop / Pickup</span>
                      </label>
                    </div>
                  </div>

                  <div className="pt-3">
                    <Button type="submit" variant="forest" size="lg" className="w-full">
                      Submit Admission Enquiry
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
