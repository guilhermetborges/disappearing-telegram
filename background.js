chrome.runtime.onInstalled.addListener(() => {
  console.log('[TG-TTL] Extension installed');
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (tab.url && tab.url.includes('web.telegram.org/a')) {
    console.log('[TG-TTL] Telegram Web A detected:', tabId);
  }
});
