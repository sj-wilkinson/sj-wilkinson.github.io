(function () {
  var notices = document.querySelectorAll("[data-hide-after]");

  for (var i = 0; i < notices.length; i++) {
    var endOfDay = new Date(notices[i].getAttribute("data-hide-after") + "T23:59:59");

    if (Date.now() > endOfDay.getTime()) {
      notices[i].hidden = true;
    }
  }
})();
