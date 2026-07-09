(function() {
    console.log("Loading mock Yandex Games SDK for Wave-Challenge...");

    const mockPlayer = {
        getMode: function() { return 'lite'; },
        getName: function() { return 'Player'; },
        getPhoto: function() { return ''; },
        getUniqueID: function() { return '123456'; },
        isAuthorized: function() { return false; },
        getPayingStatus: function() { return 'unknown'; },
        setData: function() { return Promise.resolve(); },
        getData: function() { return Promise.resolve({}); },
        getStats: function() { return Promise.resolve({}); },
        setStats: function() { return Promise.resolve(); }
    };

    const mockYsdk = {
        on: function(event, callback) {},
        onEvent: function(event, callback) {},
        serverTime: function() { return Date.now(); },
        isAvailableMethod: function() { return Promise.resolve(true); },
        getFlags: function() { return Promise.resolve({}); },
        dispatchEvent: function() {},
        openAuthDialog: function() { return Promise.resolve(); },
        getPlayer: function() { return Promise.resolve(mockPlayer); },
        environment: {
            app: { id: "490772" },
            browser: { lang: "en" },
            i18n: { tld: "com", lang: "en" },
            payload: ""
        },
        deviceInfo: {
            isMobile: function() { return false; },
            isTablet: function() { return false; },
            isDesktop: function() { return true; },
            isTV: function() { return false; },
            type: "desktop"
        },
        auth: {
            openAuthDialog: function() { return Promise.resolve(); }
        },
        adv: {
            showFullscreenAdv: function(opts) {
                if (opts && opts.callbacks) {
                    if (opts.callbacks.onOpen) opts.callbacks.onOpen();
                    setTimeout(function() {
                        if (opts.callbacks.onClose) opts.callbacks.onClose(true);
                    }, 100);
                }
            },
            showRewardedVideo: function(opts) {
                if (opts && opts.callbacks) {
                    if (opts.callbacks.onOpen) opts.callbacks.onOpen();
                    if (opts.callbacks.onRewarded) opts.callbacks.onRewarded();
                    setTimeout(function() {
                        if (opts.callbacks.onClose) opts.callbacks.onClose();
                    }, 100);
                }
            },
            showBannerAdv: function() { return Promise.resolve(); },
            hideBannerAdv: function() { return Promise.resolve(); }
        },
        features: {
            LoadingAPI: {
                ready: function() { console.log("Mock LoadingAPI.ready"); }
            },
            GameplayAPI: {
                start: function() {},
                stop: function() {}
            },
            GamesAPI: {
                getAllGames: function() {
                    return Promise.resolve({ games: [], developerURL: '' });
                }
            },
            PluginEngineDataReporterAPI: {
                report: function() {}
            }
        },
        leaderboards: {
            setScore: function() { return Promise.resolve(); },
            getDescription: function() {
                return Promise.resolve({
                    default: false,
                    description: {
                        invert_sort_order: false,
                        score_format: { options: { decimal_offset: 0 } },
                        type: 'numeric'
                    }
                });
            },
            getEntries: function() { return Promise.resolve({ entries: [] }); }
        },
        feedback: {
            canReview: function() { return Promise.resolve({ value: true }); },
            requestReview: function() { return Promise.resolve({ feedbackSent: true }); }
        },
        shortcut: {
            canShowPrompt: function() { return Promise.resolve({ canShow: true }); },
            showPrompt: function() { return Promise.resolve({ outcome: 'accepted' }); }
        },
        clipboard: {
            writeText: function() { return Promise.resolve(); }
        },
        getPayments: function() {
            return Promise.resolve({
                purchase: function() { return Promise.resolve(); },
                getPurchases: function() { return Promise.resolve([]); },
                getCatalog: function() { return Promise.resolve([]); }
            });
        },
        getLeaderboards: function() {
            return Promise.resolve({
                setLeaderboardScore: function() { return Promise.resolve(); },
                getLeaderboardEntries: function() { return Promise.resolve({ entries: [] }); }
            });
        },
        EVENTS: {
            HISTORY_BACK: 'HISTORY_BACK'
        }
    };

    window.YaGames = {
        init: function() {
            return Promise.resolve(mockYsdk);
        }
    };

    window.ysdk = mockYsdk;
    console.log("Mock Yandex SDK loaded for Wave-Challenge");
})();
