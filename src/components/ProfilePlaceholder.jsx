import React, { useState } from 'react';
import { User, Camera } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function ProfilePlaceholder({ size = 'md', caption = 'Add your photo at public/profile.jpg' }) {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(PERSONAL_INFO.profileImage) && !imgError;

  return (
    <div className={`profile-frame profile-frame--${size}`}>
      <div className="profile-frame-ring" aria-hidden="true" />
      <div className="profile-frame-inner">
        {showImage ? (
          <img
            src={PERSONAL_INFO.profileImage}
            alt={PERSONAL_INFO.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="profile-frame-img"
          />
        ) : (
          <div className="profile-frame-placeholder">
            <div className="profile-avatar-icon">
              <User size={size === 'sm' ? 28 : 44} strokeWidth={1.5} />
            </div>
            <div className="profile-frame-monogram aurora-gradient-text">DA</div>
            <div className="profile-frame-hint">
              <Camera size={12} />
              <span>Photo Placeholder</span>
            </div>
          </div>
        )}
      </div>
      {caption && !showImage && <p className="profile-frame-caption">{caption}</p>}
    </div>
  );
}
