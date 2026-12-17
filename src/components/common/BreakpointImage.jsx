import React from 'react';

// A hidden <img> still downloads its src. Let the browser pick a no-network
// placeholder when the artwork is only meant for a different layout.
const EMPTY_IMAGE = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

export function BreakpointImage({ media, src, onLoad, ...props }) {
  return (
    <picture className="contents">
      <source media={media} srcSet={src} />
      <img
        {...props}
        src={EMPTY_IMAGE}
        onLoad={onLoad && ((event) => {
          if (event.currentTarget.currentSrc !== EMPTY_IMAGE) onLoad(event);
        })}
      />
    </picture>
  );
}
