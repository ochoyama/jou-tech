import { useEffect } from 'react';
import { X } from 'lucide-react';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ docType, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docType) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [docType, onClose]);

  if (!docType) return null;

  const isPrivacy = docType === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-xl overflow-hidden text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <h3 id="legal-modal-title" className="text-lg font-bold text-white">
            {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal notice"
            className="inline-flex items-center justify-center w-10 h-10 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors duration-150 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm leading-relaxed text-slate-300 max-h-[65vh] overflow-y-auto">
          {isPrivacy ? (
            <>
              <p>
                J.O.U Technologies Ltd collects account and contact information
                solely to provide access to our client portal and respond to
                service inquiries.
              </p>
              <p>
                We do not sell or share client information with third-party
                brokers. All project discussions and architectural documents are
                handled under strict confidentiality.
              </p>
              <p>
                For privacy requests, contact{' '}
                <span className="font-medium text-white">
                  privacy@joutechnologies.com
                </span>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                All software engineering, cloud infrastructure, cybersecurity,
                consulting, and design engagements delivered by J.O.U
                Technologies Ltd are governed by a formal Master Services
                Agreement.
              </p>
              <p>
                Client portal accounts are intended for authorized organization
                representatives reviewing project deliverables and service
                schedules.
              </p>
            </>
          )}
        </div>

        <div className="px-6 py-4 bg-slate-950/60 border-t border-slate-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors duration-150 cursor-pointer"
          >
            Acknowledge
          </button>
        </div>
      </div>
    </div>
  );
}
