import React, { useState } from 'react';
import { Send, MessageSquare, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import axios from 'axios';

/**
 * Support & Feedback Page.
 * Crucial for Pilot phase to collect real-world user data.
 */
export function SupportPage() {
  const [type, setType] = useState<'FEEDBACK' | 'ISSUE'>('FEEDBACK');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Future: Real integration with Zendesk/Freshdesk or custom backend table
      await axios.post('/api/support/tickets', { type, message, timestamp: new Date() });
      setSubmitted(true);
    } catch (err) {
      alert('Failed to send. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-md mx-auto py-20 text-center space-y-6">
        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10 text-emerald-600" />
        </div>
        <h1 className="text-3xl font-black text-gray-900 tracking-tighter">Thank you!</h1>
        <p className="text-gray-500">Your message has been received. Our team will review this to improve the pilot experience.</p>
        <Button variant="outline" onClick={() => setSubmitted(false)}>Send another message</Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-10 space-y-10">
      <div className="space-y-4">
        <h1 className="text-4xl font-black text-gray-900 tracking-tighter">Pilot Support Hub</h1>
        <p className="text-gray-600">Help us build the most farmer-friendly platform. Report technical issues or suggest new features.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border-2 border-gray-100 space-y-6 shadow-sm">
        <div className="flex gap-4">
          <button 
            type="button"
            onClick={() => setType('FEEDBACK')}
            className={cn(
              "flex-1 p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2",
              type === 'FEEDBACK' ? "border-emerald-500 bg-emerald-50 text-emerald-700" : "border-gray-100 text-gray-400"
            )}
          >
            <MessageSquare className="w-6 h-6" />
            <span className="font-bold text-sm">Feedback</span>
          </button>
          <button 
            type="button"
            onClick={() => setType('ISSUE')}
            className={cn(
              "flex-1 p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2",
              type === 'ISSUE' ? "border-red-500 bg-red-50 text-red-700" : "border-gray-100 text-gray-400"
            )}
          >
            <AlertCircle className="w-6 h-6" />
            <span className="font-bold text-sm">Report Issue</span>
          </button>
        </div>

        <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">Your Message</label>
            <textarea 
                className="w-full min-h-[150px] p-4 rounded-2xl border-2 border-gray-100 focus:border-emerald-500 outline-none transition-all resize-none"
                placeholder={type === 'FEEDBACK' ? "How can we make this better for you?" : "Describe the problem you're facing..."}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
            />
        </div>

        <Button className="w-full" size="lg" type="submit" disabled={loading}>
            <Send className="w-5 h-5 mr-2" />
            {loading ? 'Sending...' : 'Submit to Team'}
        </Button>
      </form>

      <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100 flex items-start gap-4">
          <AlertCircle className="w-6 h-6 text-blue-600 shrink-0" />
          <div className="space-y-1">
              <p className="text-sm font-bold text-blue-900">Direct Helpline</p>
              <p className="text-xs text-blue-700">For urgent logistics or payment issues, call our 24/7 Farmer Support Line at +91 1800-ROOTS-HQ</p>
          </div>
      </div>
    </div>
  );
}

import { cn } from '../lib/utils';
