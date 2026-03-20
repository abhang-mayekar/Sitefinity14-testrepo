// CleverTap start 
//var clevertap = { event: [], profile: [], account: [], onUserLogin: [], region: 'in1', notifications: [], privacy: [] };
//// replace with the CLEVERTAP_ACCOUNT_ID with the actual ACCOUNT ID value from your Dashboard -> Settings page
//clevertap.account.push({ "id": "TEST-Z48-76W-WW6Z" });
//clevertap.privacy.push({ optOut: false });
//clevertap.privacy.push({ useIP: true });
//(function () {
//    var wzrk = document.createElement('script');
//    wzrk.type = 'text/javascript';
//    wzrk.async = true;
//    wzrk.src = ('https:' == document.location.protocol ? 'https://d2r1yp2w7bby2u.cloudfront.net' : 'http://static.clevertap.com') + '/js/clevertap.min.js';
//    var s = document.getElementsByTagName('script')[0];
//    s.parentNode.insertBefore(wzrk, s);
//})();
//clevertap.notifications.push({
//    "titleText": "Would you like to receive Push Notifications?",
//    "bodyText": "We promise to only send you relevant content and give you updates on your transactions",
//    "okButtonText": "Sign me up!",
//    "rejectButtonText": "No thanks",
//    "okButtonColor": "#F28046",
//    "askAgainTimeInSeconds": 5,
//    "serviceWorkerPath": "/service-worker.js" // path to your custom service worker file
//});

// CleverTap end    

function targetPageParams() {
    return {
        "at_property": "bc8ebdf3-d56d-dd7a-02a1-25b8f4799e3e"
    };
}

function GoogleTagManager() {
    var load = function () {
        document.querySelectorAll("script[data-type='lazy']").forEach(t => t.src = t.getAttribute("data-src")), document.querySelectorAll("iframe[data-type='lazy']").forEach(t => t.src = t.getAttribute("data-src"))
    };
    var timer1 = setTimeout(load, 5e3);
    var trigger = () => {
        load(), clearTimeout(timer1)
    };
    ["mouseover", "keydown", "touchmove", "touchstart"].forEach(t => window.addEventListener(t, trigger, {
        passive: !0,
        once: !0
    }));

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
}

function LinkedIn() {
    _linkedin_partner_id = "2739201";
    window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
    window._linkedin_data_partner_ids.push(_linkedin_partner_id);

}

function loadScript(src) {
    return new Promise(function (resolve, reject) {
        var s;
        var head = document.getElementsByTagName('head')[0],
            done = false;
        s = document.createElement('script');
        s.src = src;
        s.async = true;
        s.type = 'text/javascript';
        s.onload = resolve;
        s.onerror = function (e) {
            script.onload = null;
            head.removeChild(s);
            reject(e);
        };
        head.appendChild(s);
    });
}

function loadFBTwitter() {
    (function (n, t, i) {
        var r,
            u = n.getElementsByTagName(t)[0];
        n.getElementById(i) ||
            (((r = n.createElement(t)).id = i),
                (r.src =
                    "https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v3.0"),
                u.parentNode.insertBefore(r, u));
    })(document, "script", "facebook-jssdk");

    (function (n, t, i) {
        var r,
            u = n.getElementsByTagName(t)[0];
        n.getElementById(i) ||
            (((r = n.createElement(t)).id = i),
                (r.src = "//platform.twitter.com/widgets.js"),
                u.parentNode.insertBefore(r, u));
    })(document, "script", "twitter-wjs");
}

function loadGA_GTM() {
    (function (w, d, s, l, i) {
        w[l] = w[l] || [];
        w[l].push({
            'gtm.start': new Date().getTime(),
            event: 'gtm.js'
        });
        var f = d.getElementsByTagName(s)[0],
            j = d.createElement(s),
            dl = l != 'dataLayer' ? '&l=' + l : '';
        j.defer = true;
        j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
        f.parentNode.insertBefore(j, f);
    })(window, document, 'script', 'dataLayer', 'GTM-TFJQKFG');

    (function (i, s, o, g, r, a, m) {
        i['GoogleAnalyticsObject'] = r;
        i[r] = i[r] || function () {
            (i[r].q = i[r].q || []).push(arguments);
        }, i[r].l = 1 * new Date();
        a = s.createElement(o),
            m = s.getElementsByTagName(o)[0];
        a.defer = true;
        a.src = '//www.google-analytics.com/analytics.js';
        m.parentNode.insertBefore(a, m);
    })(window, document, 'script', 'https://www.google-analytics.com/analytics.js', 'ga');
}

function linkedinFunc() {
    (function (l) {
        if (!l) {
            window.lintrk = function (a, b) { window.lintrk.q.push([a, b]) };
            window.lintrk.q = []
        }
        var s = document.getElementsByTagName("script")[0];
        var b = document.createElement("script");
        b.type = "text/javascript"; b.async = true;
        b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
        s.parentNode.insertBefore(b, s);
    })(window.lintrk);
}

function gtmPreconnect() {
    var preconnect = document.createElement('link');
    preconnect.rel = 'preconnect';
    preconnect.href = 'https://www.googletagmanager.com';
    document.head.appendChild(preconnect);
}

function loadNormalScript(src) {
    const script = document.createElement('script');
    script.src = src;
    script.defer = true;
    document.body.appendChild(script);
}
function createCSSLink(href) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
}

window.addEventListener('load', function () {
    targetPageParams();
    //CleverTap();
    GoogleTagManager();
    LinkedIn();
     setTimeout(function () {
        loadGA_GTM();
        loadFBTwitter();
        gtmPreconnect();
        linkedinFunc();
        createCSSLink("/assets/css/main.5d5eff1a.chunk.css");
        loadNormalScript("/assets/js/main.69445c03.chunk.js");
        loadScript("https://smart-search.senseforth.com/AxisBankMLSmartSearch/Axis_Bank_UAT/dist/loader.js");
    }, 3000);

    setTimeout(function () {
        $('#mob_search_icon').show();
    }, 4000);

});


