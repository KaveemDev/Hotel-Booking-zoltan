import React, { useState } from 'react';

// <img> with a pulse placeholder until it loads. Parent must be `relative`.
const LoadingImage = ({ src, alt = '', onLoad, onError, ...props }) => {
  const [doneSrc, setDoneSrc] = useState(null);
  const done = doneSrc === src; // resets when src changes (carousels)

  return (
    <>
      <img
        src={src}
        alt={alt}
        onLoad={(e) => { setDoneSrc(src); onLoad && onLoad(e); }}
        onError={(e) => { setDoneSrc(src); onError && onError(e); }}
        {...props}
      />
      {!done && (
        <div aria-hidden="true" className="absolute inset-0 animate-pulse bg-gray-200 dark:bg-slate-700 pointer-events-none" />
      )}
    </>
  );
};

export default LoadingImage;
