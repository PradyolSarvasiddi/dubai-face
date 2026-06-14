import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, MapPin, Send, CheckCircle } from "lucide-react";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProperty?: string;
}

export default function ConsultationModal({ isOpen, onClose, selectedProperty }: ConsultationModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "Villa Acquisition",
    propertyOfInterest: selectedProperty || "General Inquiry",
    timeframe: "Immediate (1-3 months)",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate luxury-grade response processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1800);
  };

  const handleReset = () => {
    setIsSuccess(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      serviceType: "Villa Acquisition",
      propertyOfInterest: "General Inquiry",
      timeframe: "Immediate (1-3 months)",
      message: ""
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="consultation-modal-overlay" className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-zinc-950/40 backdrop-blur-md">
          {/* Backdrop click to close */}
          <div className="absolute inset-0" onClick={onClose} />

          {/* Modal Container */}
          <motion.div
            id="consultation-modal-card"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="relative w-full max-w-2xl bg-white border border-zinc-200 rounded-t-2xl sm:rounded-2xl overflow-hidden shadow-2xl z-10 font-sans max-h-[90vh] overflow-y-auto"
          >
            {/* Top architectural Accent Line */}
            <div className="h-1.5 w-full bg-zinc-950" />

            <button
              id="close-modal-btn"
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-full border border-zinc-200 text-zinc-400 hover:text-zinc-950 hover:bg-zinc-50 transition-colors duration-200 active:scale-[0.95]"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="p-5 sm:p-6 md:p-10">
                <div className="mb-6">
                  <span className="text-xs uppercase font-mono tracking-widest text-[#7C6348] block mb-1">
                    Bespoke Consultation
                  </span>
                  <h3 className="text-2xl md:text-3xl font-serif text-zinc-900 font-semibold tracking-tight">
                    Begin Your Masterpiece
                  </h3>
                  <p className="text-zinc-600 text-sm mt-1">
                    Connect with our premier real estate coordinators and spatial designers to discuss your high-end requirements.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-xs uppercase font-mono tracking-wider text-zinc-500 mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Christian Oliver"
                      className="w-full bg-zinc-50/50 border border-zinc-200 rounded-lg px-4 py-2.5 text-zinc-900 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-zinc-950 focus:border-zinc-950 transition-all placeholder:text-zinc-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-mono tracking-wider text-zinc-500 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="type"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. contact@luxuryliving.com"
                      className="w-full bg-zinc-50/50 border border-zinc-200 rounded-lg px-4 py-2.5 text-zinc-900 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-zinc-950 focus:border-zinc-950 transition-all placeholder:text-zinc-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-mono tracking-wider text-zinc-500 mb-1.5">
                      Contact Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. +971 50 123 4567"
                      className="w-full bg-zinc-50/50 border border-zinc-200 rounded-lg px-4 py-2.5 text-zinc-900 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-zinc-950 focus:border-zinc-950 transition-all placeholder:text-zinc-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-mono tracking-wider text-zinc-500 mb-1.5">
                      Service Category
                    </label>
                    <select
                      value={formData.serviceType}
                      onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-zinc-900 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-zinc-950 focus:border-zinc-950 transition-all cursor-pointer"
                    >
                      <option className="bg-white">Villa Acquisition</option>
                      <option className="bg-white">Bespoke Exterior Planning</option>
                      <option className="bg-white">Curated Interior Architecture</option>
                      <option className="bg-white">Custom Consultation</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-mono tracking-wider text-zinc-500 mb-1.5">
                      Property of Interest
                    </label>
                    <input
                      type="text"
                      value={formData.propertyOfInterest}
                      onChange={(e) => setFormData({ ...formData, propertyOfInterest: e.target.value })}
                      placeholder="e.g. VILLA SERENE"
                      className="w-full bg-zinc-50/50 border border-zinc-200 rounded-lg px-4 py-2.5 text-zinc-900 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-zinc-950 focus:border-zinc-950 transition-all placeholder:text-zinc-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-mono tracking-wider text-zinc-500 mb-1.5">
                      Expected Timeline
                    </label>
                    <select
                      value={formData.timeframe}
                      onChange={(e) => setFormData({ ...formData, timeframe: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-zinc-900 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-zinc-950 focus:border-zinc-950 transition-all cursor-pointer"
                    >
                      <option className="bg-white">Immediate (0-3 months)</option>
                      <option className="bg-white">Strategic Plan (3-6 months)</option>
                      <option className="bg-white">Long-term investment</option>
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-xs uppercase font-mono tracking-wider text-zinc-500 mb-1.5">
                    Describe Your Vision (Aesthetic, Locations, Scale)
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="We seek to design customized wellness spaces and expansive glass walls facing the waves..."
                    className="w-full bg-zinc-50/50 border border-zinc-200 rounded-lg px-4 py-2.5 text-zinc-900 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-zinc-950 focus:border-zinc-950 transition-all placeholder:text-zinc-400 resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center text-xs text-zinc-500 gap-1.5">
                    <MapPin size={14} className="text-zinc-900" />
                    <span>Locations: Dubai Marina & Offshore</span>
                  </div>

                  <button
                    id="submit-consultation-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="relative px-6 py-3 bg-zinc-950 font-sans font-medium text-white hover:bg-zinc-800 text-sm rounded-lg flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed group cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Enregistering request...</span>
                      </>
                    ) : (
                      <>
                        <span>Request Private Meeting</span>
                        <Send size={15} className="group-hover:translate-x-0.5 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <motion.div
                id="consultation-success-screen"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-10 text-center flex flex-col items-center justify-center"
              >
                <div className="w-16 h-16 bg-[#F9F9F6] border border-zinc-200 text-zinc-900 rounded-full flex items-center justify-center mb-6 shadow-sm">
                  <CheckCircle size={32} />
                </div>
                <h3 className="text-2xl font-serif text-zinc-900 font-medium mb-2 tracking-tight">
                  Request Initiated Successfully
                </h3>
                <p className="text-zinc-650 text-sm max-w-md mx-auto mb-8 font-sans">
                  Thank you, <span className="text-zinc-950 font-semibold">{formData.name}</span>. An executive concierge coordinator has been assigned to your workspace. We will contact you at <span className="text-zinc-950 font-medium">{formData.email}</span> within 2 hours.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <div className="flex items-center gap-2 text-zinc-500 text-xs font-mono">
                    <Calendar size={14} className="text-zinc-950" />
                    <span>UTC Coordinator Assignment</span>
                  </div>

                  <button
                    id="close-success-btn"
                    onClick={handleReset}
                    className="px-6 py-2.5 bg-zinc-950 text-white rounded-lg hover:bg-zinc-850 transition-all font-sans text-xs cursor-pointer"
                  >
                    Return to Portfolio Website
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
