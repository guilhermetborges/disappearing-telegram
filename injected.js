(() => {
  console.log('[TG-TTL] Injected script running');

  window.takeHomeChallenge = async function (blob) {
    console.log('[TG-TTL] takeHomeChallenge called');

    window.__TG_TTL_PENDING__ = true;

    const file = new File([blob], 'ttl.jpg', {
      type: blob.type || 'image/jpeg',
      lastModified: Date.now()
    });

    // 🔑 1. Dispara atalho oficial de anexo (Ctrl+U)
    document.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'u',
        code: 'KeyU',
        ctrlKey: true,
        bubbles: true
      })
    );

    console.log('[TG-TTL] Ctrl+U dispatched');

    // 2. Espera o input REAL surgir
    let input;
    for (let i = 0; i < 30; i++) {
      input = document.querySelector('input[type="file"]');
      if (input) break;
      await new Promise(r => setTimeout(r, 100));
    }

    if (!input) {
      console.error('[TG-TTL] File input not found after Ctrl+U');
      return;
    }

    // 3. Injeta o arquivo
    const dt = new DataTransfer();
    dt.items.add(file);
    input.files = dt.files;

    input.dispatchEvent(new Event('change', { bubbles: true }));
    input.dispatchEvent(new Event('input', { bubbles: true }));

    console.log('[TG-TTL] File injected via real Telegram pipeline');
  };

  // ===============================
  // TTL HOOK (continua válido)
  // ===============================
  const waitForWebpack = setInterval(() => {
    if (!window.webpackChunktelegram_web) return;

    clearInterval(waitForWebpack);
    console.log('[TG-TTL] Webpack detected');

    const chunk = window.webpackChunktelegram_web;
    const originalPush = chunk.push;

    chunk.push = function (...args) {
      const modules = args[0]?.[1];
      if (!modules) return originalPush.apply(this, args);

      for (const id in modules) {
        const fn = modules[id];
        const src = fn.toString();

        if (src.includes('inputMediaUploadedPhoto') && src.includes('ttlSeconds')) {
          modules[id] = function (module, exports, require) {
            fn(module, exports, require);

            const orig = exports.default || exports;

            exports.default = function (...args) {
              const media = args[0];
              if (window.__TG_TTL_PENDING__) {
                media.ttlSeconds = 1;
                window.__TG_TTL_PENDING__ = false;
                console.log('[TG-TTL] ttlSeconds injected');
              }
              return orig.apply(this, args);
            };
          };
        }
      }

      return originalPush.apply(this, args);
    };
  }, 50);
})();
