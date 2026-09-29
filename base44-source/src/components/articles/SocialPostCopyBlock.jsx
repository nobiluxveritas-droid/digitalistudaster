import React, { useState } from 'react';
import { Facebook, Copy, Check, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Másolható Facebook poszt szöveg blokk a cikk végén.
 * A látogató egy kattintással kimásolhatja a poszt szöveget, és megoszthatja a cikket Facebookon.
 */
export default function SocialPostCopyBlock({ postText, articleUrl }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(postText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (e) {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = postText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const fbShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(articleUrl)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="my-10 rounded-2xl overflow-hidden border border-soft-border"
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4" style={{ background: 'linear-gradient(135deg, #0D0517, #1E0D35)' }}>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)' }}>
          <Share2 className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-bold text-white text-sm">Oszd meg Facebookon</h3>
          <p className="text-white/70 text-xs">Kész poszt szöveg - csak másold és oszd meg</p>
        </div>
      </div>

      {/* Post text */}
      <div className="bg-white p-5">
        <div className="rounded-xl bg-warm-pearl/50 border border-soft-border p-4 mb-4">
          <pre className="whitespace-pre-wrap text-sm text-graphite/80 leading-relaxed font-sans">{postText}</pre>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-2">
          <button
            onClick={handleCopy}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm transition-all hover:scale-[1.02]"
            style={{
              background: copied ? '#10B981' : 'linear-gradient(135deg, #FF7A1A, #C2410C)',
              color: '#ffffff',
              boxShadow: '0 4px 16px rgba(255,122,26,0.3)',
            }}
          >
            {copied ? <><Check className="w-4 h-4" /> Másolva!</> : <><Copy className="w-4 h-4" /> Poszt szövegének másolása</>}
          </button>
          <a
            href={fbShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm transition-all border-2 hover:bg-warm-pearl"
            style={{ borderColor: '#1877F2', color: '#1877F2' }}
          >
            <Facebook className="w-4 h-4" /> Megosztás Facebookon
          </a>
        </div>

        {/* Info */}
        <p className="text-xs text-graphite/40 mt-3 text-center">
          A megosztáskor automatikusan megjelenik a cikk egyedi borítóképe, címe és leírása.
        </p>
      </div>
    </motion.div>
  );
}