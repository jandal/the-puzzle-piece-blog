'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // In a real app, you would send to an API endpoint
    console.log('Form submitted:', formData);

    setStatus('success');
    setFormData({ name: '', email: '', message: '' });

    setTimeout(() => setStatus('idle'), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-xl bg-primary/20 dark:bg-primary/10 p-8 text-center">
        <span className="material-symbols-outlined text-4xl text-primary">check_circle</span>
        <h3 className="text-xl font-bold text-text-light dark:text-text-dark">
          Message Sent!
        </h3>
        <p className="text-muted-light dark:text-muted-dark">
          Thanks for reaching out. I&apos;ll get back to you soon!
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Name Field */}
      <label className="flex flex-col">
        <span className="text-sm font-medium pb-2 text-text-light dark:text-text-dark">
          Name
        </span>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark focus:border-primary/50 h-14 placeholder:text-placeholder-light dark:placeholder:text-placeholder-dark p-[15px] text-base font-normal leading-normal transition-all"
          placeholder="Enter your name"
        />
      </label>

      {/* Email Field */}
      <label className="flex flex-col">
        <span className="text-sm font-medium pb-2 text-text-light dark:text-text-dark">
          Email Address
        </span>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark focus:border-primary/50 h-14 placeholder:text-placeholder-light dark:placeholder:text-placeholder-dark p-[15px] text-base font-normal leading-normal transition-all"
          placeholder="Enter your email address"
        />
      </label>

      {/* Message Field */}
      <label className="flex flex-col">
        <span className="text-sm font-medium pb-2 text-text-light dark:text-text-dark">
          Your Message
        </span>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          className="form-textarea flex w-full min-w-0 flex-1 resize-y overflow-hidden rounded-lg text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark focus:border-primary/50 min-h-36 placeholder:text-placeholder-light dark:placeholder:text-placeholder-dark p-[15px] text-base font-normal leading-normal transition-all"
          placeholder="Type your message here..."
        />
      </label>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="flex w-full items-center justify-center rounded-xl bg-primary px-6 py-4 text-base font-bold text-[#0d1b14] transition-transform duration-200 ease-in-out hover:scale-[1.02] active:scale-[0.98] mt-4 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
      >
        {status === 'sending' ? (
          <>
            <span className="material-symbols-outlined animate-spin mr-2">progress_activity</span>
            Sending...
          </>
        ) : (
          'Send Message'
        )}
      </button>
    </form>
  );
}
