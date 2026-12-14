// Runs in the page's own JavaScript world (manifest "world": "MAIN") at
// document_start, so it replaces window.fetch before LinkedIn's scripts run.
// Any fetch() to a chrome-extension:// URL fails as if the extension
// were not installed.
(() => {
  const realFetch = window.fetch;

  window.fetch = function (input, init) {
    const url = typeof input === 'string' ? input : (input?.url ?? String(input));
    if (url.startsWith('chrome-extension://')) {
      return Promise.reject(new TypeError('Failed to fetch'));
    }
    return realFetch.apply(this, arguments);
  };
})();
