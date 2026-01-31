import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, AlertCircle } from 'lucide-react';

export function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSent, setIsSent] = useState(false);

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = "Name is required";
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Email is invalid";
        }
        if (!formData.message.trim()) newErrors.message = "Message is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setIsSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSent(true);
        setFormData({ name: '', email: '', message: '' });

        // Reset success message after 5 seconds
        setTimeout(() => setIsSent(false), 5000);
    };

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
        // Clear error when user types
        if (errors[id]) {
            setErrors(prev => ({ ...prev, [id]: null }));
        }
    };

    return (
        <div className="pt-32 pb-20 px-4 min-h-screen container mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl mx-auto"
            >
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">Get in Touch</h1>
                    <p className="text-xl text-muted-foreground">
                        Have a project in mind? We'd love to hear from you.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                            <div className="space-y-6">
                                <a href="mailto:hello@fabulousmedia.in" className="flex items-center gap-4 text-muted-foreground hover:text-red-600 transition-colors p-4 rounded-xl border border-border hover:bg-muted/50">
                                    <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center text-red-600">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-foreground">Email Us</p>
                                        <p>hello@fabulousmedia.in</p>
                                    </div>
                                </a>

                                <a href="tel:+917654484444" className="flex items-center gap-4 text-muted-foreground hover:text-red-600 transition-colors p-4 rounded-xl border border-border hover:bg-muted/50">
                                    <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center text-red-600">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-foreground">Call Us</p>
                                        <p>+91 76544 84444</p>
                                    </div>
                                </a>

                                <div className="flex items-center gap-4 text-muted-foreground p-4 rounded-xl border border-border">
                                    <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center text-red-600">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-foreground">Visit Us</p>
                                        <p>India • USA • UK • UAE</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-card p-8 rounded-3xl border border-border shadow-lg">
                        <h3 className="text-2xl font-bold mb-6">Send Message</h3>

                        {isSent ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-green-500/10 border border-green-500/20 rounded-xl p-6 text-center text-green-600 dark:text-green-400"
                            >
                                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                                    <Send size={24} />
                                </div>
                                <h4 className="font-bold text-xl mb-2">Message Sent!</h4>
                                <p>Thank you for reaching out. We'll get back to you shortly.</p>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-muted-foreground ml-1">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className={`w-full p-4 rounded-xl bg-background border ${errors.name ? 'border-red-500 focus:border-red-500' : 'border-border focus:border-red-600'} focus:ring-1 focus:ring-red-600/20 outline-none transition-all`}
                                        placeholder="Your Name"
                                    />
                                    {errors.name && (
                                        <p className="text-red-500 text-xs flex items-center gap-1 ml-1">
                                            <AlertCircle size={12} /> {errors.name}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-muted-foreground ml-1">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className={`w-full p-4 rounded-xl bg-background border ${errors.email ? 'border-red-500 focus:border-red-500' : 'border-border focus:border-red-600'} focus:ring-1 focus:ring-red-600/20 outline-none transition-all`}
                                        placeholder="your@email.com"
                                    />
                                    {errors.email && (
                                        <p className="text-red-500 text-xs flex items-center gap-1 ml-1">
                                            <AlertCircle size={12} /> {errors.email}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium text-muted-foreground ml-1">Message</label>
                                    <textarea
                                        id="message"
                                        rows="4"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className={`w-full p-4 rounded-xl bg-background border ${errors.message ? 'border-red-500 focus:border-red-500' : 'border-border focus:border-red-600'} focus:ring-1 focus:ring-red-600/20 outline-none transition-all resize-none`}
                                        placeholder="How can we help?"
                                    ></textarea>
                                    {errors.message && (
                                        <p className="text-red-500 text-xs flex items-center gap-1 ml-1">
                                            <AlertCircle size={12} /> {errors.message}
                                        </p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-4 bg-red-600 hover:bg-red-700 disabled:opacity-70 text-white font-bold rounded-xl transition-all shadow-lg shadow-red-600/20 hover:shadow-red-600/40 hover:-translate-y-1"
                                >
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
