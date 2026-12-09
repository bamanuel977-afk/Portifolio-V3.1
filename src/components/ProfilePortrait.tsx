import { useState } from 'react';
import { User } from 'lucide-react';
import { profile } from '../data/profile';

interface ProfilePortraitProps {
  className?: string;
}

/**
 * Displays public/images/profile/amanuel.jpg when provided;
 * otherwise shows a clean monochrome portrait frame with zero broken images.
 */
export function ProfilePortrait({ className = '' }: ProfilePortraitProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <figure
      className={`relative rounded-xl overflow-hidden bg-[#101010] hairline-border ${className}`}
    >
      {!imgFailed ? (
        <img
          src={profile.profilePhoto.src}
          alt={profile.profilePhoto.alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full aspect-[4/5] object-cover"
        />
      ) : (
        <div className="w-full aspect-[4/5] flex flex-col items-center justify-center p-8 text-center space-y-4 bg-[#101010]">
          <div className="w-20 h-20 rounded-full bg-[#000000] hairline-border flex items-center justify-center">
            <User className="w-8 h-8 text-[#D7FF00]" strokeWidth={1.5} />
          </div>
          <div className="space-y-1">
            <p className="text-lg font-semibold text-[#FFFFFF]">{profile.fullName}</p>
            <p className="text-xs text-[#A3A3A3]">{profile.professionalTitle}</p>
          </div>
        </div>
      )}
    </figure>
  );
}
