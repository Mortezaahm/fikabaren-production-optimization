/*
 * FikaTracker v1.4
 * Lightweight visitor tracking for Fikabaren.
 */
(function () {
  var visitor = document.cookie.match(/fika_vid=([^;]+)/);
  var id = visitor ? visitor[1] : null;

  function createVisitorId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }

    return (
      "fika-" +
      Date.now().toString(36) +
      "-" +
      Math.random().toString(36).slice(2)
    );
  }

  if (!id) {
    id = createVisitorId();

    document.cookie =
      "fika_vid=" + id + "; path=/; max-age=31536000; SameSite=Lax";
  }

  var start = Date.now();

  window.FikaTracker = {
    id: id,

    track: function (event, data) {
      var payload = {
        id: id,
        event: event,
        data: data || {},
        t: Date.now() - start,
        url: location.pathname,
      };

      if (window.console && console.debug) {
        console.debug("[FikaTracker]", payload);
      }
    },
  };

  function trackPageview() {
    window.FikaTracker.track("pageview");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", trackPageview, {
      once: true,
    });
  } else {
    trackPageview();
  }
})();
