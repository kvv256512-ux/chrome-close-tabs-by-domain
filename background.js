chrome.action.onClicked.addListener(async (activeTab) => {
    if (!activeTab?.url) return;

    let domain;
    try {
        domain = new URL(activeTab.url).hostname;
    } catch {
        return;
    }

    if (!domain) return;

    try {
        const allTabs = await chrome.tabs.query({});
        const tabsToClose = allTabs
            .filter((tab) => {
                if (tab.id === activeTab.id || tab.pinned) return false;
                try {
                    return new URL(tab.url).hostname === domain;
                } catch {
                    return false;
                }
            })
            .map((tab) => tab.id)
            .filter(Boolean);

        if (tabsToClose.length > 0) {
            await chrome.tabs.remove(tabsToClose);
        }
    } catch (err) {
        console.error("Error closing tabs:", err);
    }
});