import React from 'react';
import { motion } from 'motion/react';
import {
  X,
  Layers,
  LogOut,
  Sparkles,
  Calendar,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useFocusTrap } from '../../utils/useFocusTrap';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectsCount?: number;
  onNavigateToProjects?: () => void;
  onStartNewDesign?: () => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  projectsCount = 0,
  onNavigateToProjects,
  onStartNewDesign
}) => {
  const { user, logout } = useAuth();
  const modalRef = useFocusTrap<HTMLDivElement>(isOpen, onClose);

  if (!isOpen || !user) return null;

  const handleLogoutClick = () => {
    onClose();
    logout();
  };

  const authDate = user.authenticatedAt
    ? new Date(user.authenticatedAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-4 overflow-y-auto bg-black/60 backdrop-blur-xs font-sans"
      role="dialog"
      aria-modal="true"
      aria-labelledby="user-profile-title"
    >
      <motion.div
        ref={modalRef}
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="bg-white rounded-3xl shadow-2xl border border-neutral-200/90 max-w-[440px] w-full max-h-[92vh] overflow-y-auto p-6 sm:p-7 relative focus:outline-none"
        tabIndex={-1}
      >
        {/* Subtle Ambient Top Accent Glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-clay/20 via-rose-500/10 to-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-700 p-2 rounded-xl hover:bg-neutral-100 transition-colors cursor-pointer"
          aria-label="Close profile modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Profile Header */}
        <div className="flex items-center gap-4 pt-1">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-14 h-14 rounded-2xl border-2 border-white shadow-md object-cover bg-neutral-100 shrink-0"
          />

          <div className="flex-1 min-w-0">
            <h2 id="user-profile-title" className="text-lg font-bold text-neutral-900 truncate">
              {user.name}
            </h2>
            <p className="text-xs text-neutral-500 truncate mt-0.5">{user.email}</p>
          </div>
        </div>

        {/* Account Summary */}
        <div className="mt-6 space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="p-3 bg-neutral-50 rounded-2xl border border-neutral-200/80 space-y-0.5">
              <div className="flex items-center gap-1.5 text-neutral-500">
                <Layers className="w-3.5 h-3.5 text-clay" />
                <span className="text-[10px] font-mono uppercase tracking-wider font-bold">Saved Projects</span>
              </div>
              <p className="text-sm font-bold text-neutral-900">
                {projectsCount} {projectsCount === 1 ? 'Design System' : 'Design Systems'}
              </p>
            </div>

            <div className="p-3 bg-neutral-50 rounded-2xl border border-neutral-200/80 space-y-0.5">
              <div className="flex items-center gap-1.5 text-neutral-500">
                <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                <span className="text-[10px] font-mono uppercase tracking-wider font-bold">Signed In</span>
              </div>
              <p className="text-sm font-bold text-neutral-900">
                {authDate || 'Today'}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 space-y-2">
          {onStartNewDesign && (
            <button
              onClick={() => {
                onClose();
                onStartNewDesign();
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-clay hover:bg-clay-deep text-white text-xs font-bold tracking-wide transition-all shadow-md shadow-clay/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Create New Design System</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          {onNavigateToProjects && (
            <button
              onClick={() => {
                onClose();
                onNavigateToProjects();
              }}
              className="w-full py-2.5 px-4 rounded-xl border border-neutral-200 hover:bg-neutral-50 text-neutral-800 text-xs font-semibold tracking-wide transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-neutral-500" />
              <span>View All My Saved Projects</span>
            </button>
          )}

          <button
            onClick={handleLogoutClick}
            className="w-full py-2.5 px-4 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-700 text-xs font-semibold tracking-wide transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5 text-rose-600" />
            <span>Sign Out of Studio</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
