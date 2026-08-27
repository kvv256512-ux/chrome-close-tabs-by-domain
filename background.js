function isSameDomainOrFile(activeUrl, tabUrl) {
    // 1. Обработка локальных файлов (file://)
    if (activeUrl.protocol === 'file:' && tabUrl.protocol === 'file:') {
        try {
            const path1 = decodeURI(activeUrl.pathname).toLowerCase();
            const path2 = decodeURI(tabUrl.pathname).toLowerCase();
            return path1 === path2;
        } catch {
            return activeUrl.pathname.toLowerCase() === tabUrl.pathname.toLowerCase();
        }
    }

    // 2. Обработка стандартных веб-сайтов (http://, https:// и др.)
    if (activeUrl.hostname && tabUrl.hostname) {
        return activeUrl.hostname.toLowerCase() === tabUrl.hostname.toLowerCase();
    }

    // 3. Обработка служебных страниц (chrome://, edge://, chrome-extension://)
    if (activeUrl.protocol === tabUrl.protocol && activeUrl.hostname === tabUrl.hostname && activeUrl.hostname !== '') {
        return true;
    }

    return false;
}

chrome.action.onClicked.addListener(async (activeTab) => {
    if (!activeTab?.url) return;

    let activeUrl;
    try {
        activeUrl = new URL(activeTab.url);
    } catch {
        return;
    }

    try {
        const allTabs = await chrome.tabs.query({});
        const tabsToClose = allTabs
            .filter((tab) => {
                if (!tab.id || tab.id === activeTab.id || tab.pinned || !tab.url) {
                    return false;
                }
                try {
                    const tabUrl = new URL(tab.url);
                    return isSameDomainOrFile(activeUrl, tabUrl);
                } catch {
                    return false;
                }
            })
            .map((tab) => tab.id);

        if (tabsToClose.length > 0) {
            await chrome.tabs.remove(tabsToClose);
        }
    } catch (err) {
        console.error("Error closing tabs:", err);
    }
});