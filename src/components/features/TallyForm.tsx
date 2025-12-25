"use client";

import React, { useEffect } from 'react';

export function TallyForm() {
  useEffect(() => {
    // Exact script logic provided in the embed code
    var d = document;
    var w = "https://tally.so/widgets/embed.js";
    var v = function() {
      // @ts-ignore
      if (typeof Tally !== "undefined") {
        // @ts-ignore
        Tally.loadEmbeds();
      } else {
        d.querySelectorAll("iframe[data-tally-src]:not([src])").forEach(function(e) {
          // @ts-ignore
          e.src = e.dataset.tallySrc;
        });
      }
    };

    // @ts-ignore
    if (typeof Tally !== "undefined") {
      v();
    } else if (d.querySelector('script[src="' + w + '"]') == null) {
      var s = d.createElement("script");
      s.src = w;
      s.onload = v;
      s.onerror = v;
      d.body.appendChild(s);
    } else {
      v();
    }
  }, []);

  return (
    <div className="w-full">
      <iframe 
        data-tally-src="https://tally.so/embed/ZjoR4v?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1" 
        loading="lazy" 
        width="100%" 
        height="240" 
        frameBorder="0" 
        marginHeight={0} 
        marginWidth={0} 
        title="Contact form"
        style={{ width: '100%', height: '240px', border: 'none' }}
      ></iframe>
    </div>
  );
}
