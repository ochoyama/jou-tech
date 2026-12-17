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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-gradient-to-b from-[#022C22]/90 to-black/95 backdrop-blur-xl border border-emerald-500/35 rounded-xl overflow-hidden text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-emerald-500/20">
          <h3 id="legal-modal-title" className="text-lg font-bold text-white">
            {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal notice"
            className="inline-flex items-center justify-center w-10 h-10 text-emerald-200/70 hover:text-white hover:bg-emerald-950/60 rounded-lg transition-colors duration-150 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm leading-relaxed text-emerald-100/80 max-h-[65vh] overflow-y-auto">
          {isPrivacy ? (
            <>
              <p>
                JOU Technologies Ltd collects account and contact information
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
                All custom software engineering, cloud infrastructure, web and
                mobile applications, and IT consulting engagements delivered by
                JOU Technologies Ltd are governed by a formal Master Services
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

        <div className="px-6 py-4 bg-black/60 border-t border-emerald-500/20 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#022C22] to-emerald-800 hover:from-emerald-900 hover:to-emerald-700 border border-emerald-500/45 rounded-lg transition-all duration-150 cursor-pointer"
          >
            Acknowledge
          </button>
        </div>
      </div>
    </div>
  );
}
