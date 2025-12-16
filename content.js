(() => {
  if (window.__TG_TTL_CONTENT_LOADED__) return;
  window.__TG_TTL_CONTENT_LOADED__ = true;

  console.log('[TG-TTL] Content script loaded');

  const inject = () => {
    const script = document.createElement('script');
    script.src = chrome.runtime.getURL('injected.js');
    script.type = 'text/javascript';
    script.async = false;

    script.onload = () => {
      console.log('[TG-TTL] injected.js injected into page context');
      script.remove();
    };

    (document.head || document.documentElement).appendChild(script);
  };

  // Garante que o DOM esteja pronto
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
})();

