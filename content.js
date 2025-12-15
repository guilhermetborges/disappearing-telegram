(() => {
  const log = (...a) => console.log('[TG-TTL]', ...a);

  function wait(cb) {
    const i = setInterval(() => {
      if (window.webpackChunktelegram_web) {
        clearInterval(i);
        cb();
      }
    }, 50);
  }

  wait(() => {
    log('webpack ready');

    const chunk = window.webpackChunktelegram_web;
    const originalPush = chunk.push;

    chunk.push = function (data) {
      try {
        const modules = data[1];

        for (const id in modules) {
          const factory = modules[id];
          const src = factory.toString();

          // 🔥 ponto certo: callApi
          if (src.includes('callApi') && src.includes('sendMessage')) {
            log('callApi module found');

            modules[id] = function (module, exports, require) {
              factory(module, exports, require);

              if (!exports.callApi) return;

              const originalCallApi = exports.callApi;

              exports.callApi = function (method, params, ...rest) {
                if (
                  method === 'sendMessage' &&
                  params?.media &&
                  params.media['@type']?.startsWith('inputMedia')
                ) {
                  log('inject ttl_seconds');

                  params.media = {
                    ...params.media,
                    ttlSeconds: 1,
                  };
                }

                return originalCallApi.call(this, method, params, ...rest);
              };
            };
          }
        }
      } catch (e) {
        console.error('[TG-TTL] error', e);
      }

      return originalPush.apply(this, arguments);
    };
  });
})();
