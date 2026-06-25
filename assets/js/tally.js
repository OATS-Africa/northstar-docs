(function () {
  var scriptUrl = "https://tally.so/widgets/embed.js";

  function loadEmbeds() {
    if (typeof Tally !== "undefined") {
      Tally.loadEmbeds();
      return;
    }

    document
      .querySelectorAll("iframe[data-tally-src]:not([src])")
      .forEach(function (iframe) {
        iframe.src = iframe.dataset.tallySrc;
      });
  }

  if (typeof Tally !== "undefined") {
    loadEmbeds();
    return;
  }

  if (document.querySelector('script[src="' + scriptUrl + '"]') === null) {
    var script = document.createElement("script");
    script.src = scriptUrl;
    script.onload = loadEmbeds;
    script.onerror = loadEmbeds;
    document.body.appendChild(script);
  }
})();
