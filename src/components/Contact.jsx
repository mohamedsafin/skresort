import { useState } from 'react';
import { Calendar, Users, MessageSquare, User, Phone, CheckCircle, AlertCircle } from 'lucide-react';
import { resortData } from '../config/resortData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    roomType: 'General Enquiry',
    checkIn: '',
    checkOut: '',
    guests: '1',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    const today = new Date().setHours(0,0,0,0);

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your phone number';
    } else {
      const phoneRegex = /^\+?[0-9]{10,14}$/;
      if (!phoneRegex.test(formData.phone.replace(/[\s-]/g, ''))) {
        newErrors.phone = 'Please enter a valid phone number (min 10 digits)';
      }
    }

    if (!formData.checkIn) {
      newErrors.checkIn = 'Select check-in date';
    } else {
      const checkInDate = new Date(formData.checkIn).setHours(0,0,0,0);
      if (checkInDate < today) {
        newErrors.checkIn = 'Check-in cannot be in the past';
      }
    }

    if (!formData.checkOut) {
      newErrors.checkOut = 'Select check-out date';
    } else {
      const checkInDate = new Date(formData.checkIn).setHours(0,0,0,0);
      const checkOutDate = new Date(formData.checkOut).setHours(0,0,0,0);
      if (formData.checkIn && checkOutDate <= checkInDate) {
        newErrors.checkOut = 'Check-out must be after check-in';
      }
    }

    const guestCount = parseInt(formData.guests, 10);
    if (!formData.guests || isNaN(guestCount) || guestCount < 1) {
      newErrors.guests = 'Must have at least 1 guest';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitted(true);
      
      const checkInFormatted = formData.checkIn ? new Date(formData.checkIn).toLocaleDateString() : '';
      const checkOutFormatted = formData.checkOut ? new Date(formData.checkOut).toLocaleDateString() : '';
      
      const whatsappMsg = `*Booking Enquiry - SK Golden Villass*\n\n` +
        `• *Name:* ${formData.name}\n` +
        `• *Phone:* ${formData.phone}\n` +
        `• *Accommodation:* ${formData.roomType}\n` +
        `• *Check-in:* ${checkInFormatted}\n` +
        `• *Check-out:* ${checkOutFormatted}\n` +
        `• *Guests:* ${formData.guests}\n` +
        `• *Message:* ${formData.message || 'None'}`;
        
      const encodedMsg = encodeURIComponent(whatsappMsg);
      const whatsappLink = `https://wa.me/${resortData.whatsappNumber}?text=${encodedMsg}`;
      
      setTimeout(() => {
        window.open(whatsappLink, '_blank');
      }, 1500);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      roomType: 'General Enquiry',
      checkIn: '',
      checkOut: '',
      guests: '1',
      message: ''
    });
    setIsSubmitted(false);
    setErrors({});
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#FAF8F5] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-xs tracking-[0.3em] uppercase text-gold font-sans font-bold mb-3 block">
                RESERVATIONS
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-forest-dark mb-6">
                Booking Enquiry
              </h2>
              <div className="h-[1px] w-16 bg-gold my-4" />
              
              <p className="font-sans text-sm sm:text-base text-forest-dark/80 font-light leading-relaxed mb-8">
                Plan your hillside retreat at SK Golden Villass. Submit your preferred dates and guest count using our enquiry form. 
              </p>

              <div className="space-y-4 mb-8 text-forest-dark/80">
                <p className="font-sans text-sm font-light">
                  <strong>What happens next?</strong>
                </p>
                <ul className="list-disc pl-5 font-sans text-xs sm:text-sm font-light space-y-2">
                  <li>Upon clicking submit, the details will compile and open in WhatsApp.</li>
                  <li>Our hospitality desk will verify room availability for the requested dates.</li>
                  <li>We will get in touch with rate quotes and confirmation details.</li>
                </ul>
              </div>
            </div>

            <div className="bg-cream p-6 rounded-xl border border-forest-light/5 shadow-sm text-center">
              <span className="block font-sans text-[11px] font-bold text-forest-dark/45 uppercase tracking-widest mb-1">
                Prefer Direct Call?
              </span>
              <a
                href={`tel:${resortData.phoneFormatted}`}
                className="font-serif text-2xl font-bold text-forest hover:text-gold transition-colors duration-300 block mb-1"
              >
                {resortData.phone}
              </a>
              <span className="font-sans text-[10px] text-forest-dark/50 font-light">
                Available daily for reservation inquiries
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 relative">
            <div className="bg-cream rounded-2xl p-6 sm:p-10 shadow-lg border border-forest-light/10 relative z-10">
              
              {isSubmitted ? (
                <div className="py-12 text-center flex flex-col items-center animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-forest/5 text-forest flex items-center justify-center mb-6 border border-gold/30">
                    <CheckCircle size={36} className="stroke-[1.5]" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest-dark mb-4">
                    Enquiry Prepared!
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-forest-dark/75 font-light leading-relaxed max-w-md mb-8">
                    Thank you, <strong>{formData.name}</strong>. Your enquiry details have been captured successfully. We are now redirecting you to WhatsApp to send the message.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                    <button
                      onClick={handleReset}
                      className="border border-forest/20 hover:border-gold hover:text-gold text-forest-dark font-sans text-xs font-semibold uppercase tracking-widest px-6 py-3.5 rounded-sm transition-colors duration-300 w-full sm:w-auto"
                    >
                      New Enquiry
                    </button>
                    <a
                      href={`https://wa.me/${resortData.whatsappNumber}?text=${encodeURIComponent(
                        `*Booking Enquiry - SK Golden Villass*\n\nName: ${formData.name}\nDates: ${formData.checkIn} to ${formData.checkOut}\nGuests: ${formData.guests}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-forest hover:bg-forest-dark text-cream font-sans text-xs font-semibold uppercase tracking-widest px-6 py-3.5 rounded-sm transition-colors duration-300 w-full sm:w-auto"
                    >
                      Send Message Manually
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col">
                      <label htmlFor="name" className="font-sans text-xs font-semibold uppercase tracking-wider text-forest-dark/70 mb-2 flex items-center gap-1.5">
                        <User size={13} className="text-gold" />
                        <span>Your Name *</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className={`bg-[#FAF8F5] border rounded-md py-3 px-4 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-gold transition-all duration-300 ${
                          errors.name ? 'border-red-400 bg-red-50/20' : 'border-forest-light/10 focus:border-gold'
                        }`}
                      />
                      {errors.name && (
                        <span className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                          <AlertCircle size={12} />
                          <span>{errors.name}</span>
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col">
                      <label htmlFor="phone" className="font-sans text-xs font-semibold uppercase tracking-wider text-forest-dark/70 mb-2 flex items-center gap-1.5">
                        <Phone size={13} className="text-gold" />
                        <span>Phone Number *</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="090921 31555"
                        className={`bg-[#FAF8F5] border rounded-md py-3 px-4 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-gold transition-all duration-300 ${
                          errors.phone ? 'border-red-400 bg-red-50/20' : 'border-forest-light/10 focus:border-gold'
                        }`}
                      />
                      {errors.phone && (
                        <span className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                          <AlertCircle size={12} />
                          <span>{errors.phone}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col">
                      <label htmlFor="room-select" className="font-sans text-xs font-semibold uppercase tracking-wider text-forest-dark/70 mb-2 flex items-center gap-1.5">
                        <Users size={13} className="text-gold" />
                        <span>Accommodation Type</span>
                      </label>
                      <select
                        id="room-select"
                        name="roomType"
                        value={formData.roomType}
                        onChange={handleChange}
                        className="bg-[#FAF8F5] border border-forest-light/10 rounded-md py-3 px-3 text-sm font-sans focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors duration-300"
                      >
                        <option value="General Enquiry">General Inquiry / Not Sure</option>
                        {resortData.accommodations.map((room) => (
                          <option key={room.id} value={room.name}>
                            {room.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col">
                      <label htmlFor="guests" className="font-sans text-xs font-semibold uppercase tracking-wider text-forest-dark/70 mb-2 flex items-center gap-1.5">
                        <Users size={13} className="text-gold" />
                        <span>Number of Guests *</span>
                      </label>
                      <input
                        type="number"
                        id="guests"
                        name="guests"
                        min="1"
                        max="20"
                        value={formData.guests}
                        onChange={handleChange}
                        className={`bg-[#FAF8F5] border rounded-md py-3 px-4 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-gold transition-all duration-300 ${
                          errors.guests ? 'border-red-400 bg-red-50/20' : 'border-forest-light/10 focus:border-gold'
                        }`}
                      />
                      {errors.guests && (
                        <span className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                          <AlertCircle size={12} />
                          <span>{errors.guests}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col">
                      <label htmlFor="checkIn" className="font-sans text-xs font-semibold uppercase tracking-wider text-forest-dark/70 mb-2 flex items-center gap-1.5">
                        <Calendar size={13} className="text-gold" />
                        <span>Check-In Date *</span>
                      </label>
                      <input
                        type="date"
                        id="checkIn"
                        name="checkIn"
                        value={formData.checkIn}
                        onChange={handleChange}
                        className={`bg-[#FAF8F5] border rounded-md py-3 px-4 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-gold transition-all duration-300 ${
                          errors.checkIn ? 'border-red-400 bg-red-50/20' : 'border-forest-light/10 focus:border-gold'
                        }`}
                      />
                      {errors.checkIn && (
                        <span className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                          <AlertCircle size={12} />
                          <span>{errors.checkIn}</span>
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col">
                      <label htmlFor="checkOut" className="font-sans text-xs font-semibold uppercase tracking-wider text-forest-dark/70 mb-2 flex items-center gap-1.5">
                        <Calendar size={13} className="text-gold" />
                        <span>Check-Out Date *</span>
                      </label>
                      <input
                        type="date"
                        id="checkOut"
                        name="checkOut"
                        value={formData.checkOut}
                        onChange={handleChange}
                        className={`bg-[#FAF8F5] border rounded-md py-3 px-4 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-gold transition-all duration-300 ${
                          errors.checkOut ? 'border-red-400 bg-red-50/20' : 'border-forest-light/10 focus:border-gold'
                        }`}
                      />
                      {errors.checkOut && (
                        <span className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                          <AlertCircle size={12} />
                          <span>{errors.checkOut}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label htmlFor="message" className="font-sans text-xs font-semibold uppercase tracking-wider text-forest-dark/70 mb-2 flex items-center gap-1.5">
                      <MessageSquare size={13} className="text-gold" />
                      <span>Message / Custom Requirements</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Add any specific requirements (campfire availability, extra beds, pick up assistance)..."
                      className="bg-[#FAF8F5] border border-forest-light/10 rounded-md py-3 px-4 text-sm font-sans focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors duration-300 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-forest hover:bg-forest-dark text-cream font-sans text-xs font-semibold uppercase tracking-widest py-4 rounded-sm transition-all duration-300 hover:shadow-lg hover:translate-y-[-1px] focus:outline-none"
                  >
                    Send Booking Enquiry
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
