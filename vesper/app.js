(function () {
  var reveals = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  var nav = document.getElementById("nav");
  var last = 0;

  window.addEventListener(
    "scroll",
    function () {
      var y = window.scrollY;
      if (nav) {
        nav.style.borderBottomColor = y > 8 ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.06)";
      }
      last = y;
    },
    { passive: true }
  );

  // keep marquee seamless on very wide screens
  var track = document.querySelector(".marquee__track");
  if (track && track.children.length) {
    var fill = function () {
      var first = track.children[0];
      if (!first) return;
      while (track.scrollWidth < window.innerWidth * 2.2) {
        track.appendChild(first.cloneNode(true));
      }
    };
    fill();
  }

  var year = new Date().getFullYear();
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = year;
  });
})();
