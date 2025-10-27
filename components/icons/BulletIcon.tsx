import React from 'react';

const BulletIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <rect width="12" height="2" x="4" y="9" rx="1" />
  </svg>
);

export default BulletIcon;