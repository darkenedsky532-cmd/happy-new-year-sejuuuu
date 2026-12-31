import { motion, AnimatePresence } from 'framer-motion';
import { WashiTape } from './ScrapbookDoodles';

interface ResetModalProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ResetModal({ open, onCancel, onConfirm }: ResetModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#423128]/35 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          onClick={onCancel}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 10, rotate: -1 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: -0.6 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="paper-shadow relative w-full max-w-sm rounded-2xl border border-[#755d50]/18 bg-[#fffdf8] p-6 pt-8 text-left"
          >
            <WashiTape color="#f1cdd0" angle={-2} className="absolute -top-2.5 left-1/2 -translate-x-1/2" />
            <h2 id="reset-dialog-title" className="font-display text-xl font-semibold text-[#423128]">
              Start the scrapbook fresh?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#755d50]">
              This clears your local progress, unlocked stickers, clues, and any 2027 note saved on this device.
            </p>
            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onCancel}
                className="min-h-[42px] cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-[#755d50] transition-colors hover:bg-[#755d50]/10 hover:text-[#423128]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className="min-h-[42px] cursor-pointer rounded-full border border-[#755d50]/20 bg-[#f1cdd0] px-5 py-2 text-sm font-bold text-[#423128] shadow-sm transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Reset
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
