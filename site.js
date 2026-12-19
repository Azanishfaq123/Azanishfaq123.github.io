(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var details = {
    mex: {
      cat: "Enterprise Management Software",
      title: "MEX Enterprises Management Software",
      client: "Client: Muhammad Saleh",
      body: "Developed management software for MEX Enterprises to support business operations, records, transactions, and organizational workflows.",
      points: ["Purchase, sales, inventory, production, vouchers, and ledgers", "Department tools for stock, garments, import, and reports"],
      tech: ["C#", ".NET", "Windows Forms", "SQL Server"],
      image: "erp.jpeg"
    },
    pos: {
      cat: "Business & Retail Management",
      title: "Point of Sale (POS) System",
      client: "",
      body: "A software solution designed for managing point-of-sale operations and business transactions.",
      points: ["Sale screen with receipt and payment action", "Built for retail billing and daily transactions"],
      tech: ["C#", ".NET", "SQL Server", "Windows Forms"],
      image: "pos-screen.jpg",
      link: "https://github.com/Azanishfaq123/POS-Management-System",
      linkLabel: "Public repository"
    },
    job: {
      cat: "Web Application",
      title: "Job Portal",
      client: "Client: Faisal",
      body: "Worked on a client-based job portal project designed to connect employers and job seekers through an online recruitment platform.",
      points: ["Job search by location and role", "Employer and job-seeker flows on one platform"],
      tech: ["ASP.NET Core", "C#", "SQL Server", "HTML", "CSS", "JavaScript"],
      image: "job-portal.png"
    },
    web: {
      cat: "Website",
      title: "Zari Sports Impact",
      client: "",
      body: "Built websites and web applications for business use. This screen is the Zari Sports Impact site, with products, about, and contact pages.",
      points: ["Product, about, and contact navigation", "Business website for a sports wear brand"],
      tech: ["ASP.NET Core", "C#", "HTML", "CSS", "JavaScript"],
      image: "zari-sports.png"
    },
    issue: {
      cat: "Software issues",
      title: "Live system issues",
      client: "",
      body: "Worked on software issues in systems already in use: screen problems, slow search, data issues, and support after installation.",
      points: ["Login, performance, and data issues", "Support after installation on live systems"],
      tech: ["C#", ".NET", "SQL Server", "Windows Forms"],
      image: "support-screen.jpg"
    },
    lease: {
      cat: "Leasing & Recovery",
      title: "Leasing Software + Mobile",
      client: "",
      body: "Installments and recovery on the desktop, with an Android field app for collectors who work offline.",
      points: ["Installments, cash sale, purchase, and stock tools", "Android field app for offline collection work"],
      tech: ["C#", ".NET", "SQL Server", "Android", "Java"],
      image: "leasing.jpeg"
    },
    grocery: {
      cat: "Mobile Application",
      title: "Grocery Management App",
      client: "",
      body: "Final-year project: a native Android app for grocery operations from shelf to sale.",
      points: ["Category browsing and item details", "Cart flow from shelf to sale"],
      tech: ["Java", "Android", "Android Studio"],
      image: "andriod.jpeg",
      link: "https://github.com/Azanishfaq123/Grocery-Management-Android-App",
      linkLabel: "GitHub repository"
    },
    inventory: {
      cat: "Personal / demo",
      title: "Inventory & Stock Management System",
      client: "",
      body: "A personal demo for exploring stock records. Not a client delivery.",
      points: ["Stock record exploration", "Personal demo, separate from client work"],
      tech: ["C#", ".NET", "SQL Server"]
    },
    employee: {
      cat: "Personal / demo",
      title: "Employee Management System",
      client: "",
      body: "A personal demo for exploring employee records. Not a client delivery.",
      points: ["Employee record exploration", "Personal demo, separate from client work"],
      tech: ["C#", ".NET", "SQL Server"]
    }
  };

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  ready(function () {
    var year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
    bindTheme();
    bindMenu();
    bindAnchors();
    bindSpy();
    bindProgress();
    bindHeader();
    bindCounters();
    bindForm();
    bindCopy();
    bindDetails();
    bindProjectFilters();
    bindParticles();
    bindGlobe();
    bindWorkSlider();
    if (fine && !reduce) {
      document.documentElement.classList.add("cursor-on");
      bindCursor();
      bindMagnetic();
    }
    finishLoader();
    if (reduce || !window.gsap || !window.ScrollTrigger) {
      revealFallback();
      return;
    }
    document.documentElement.classList.add("motion");
    animate();
  });

  function bindTheme() {
    var button = document.getElementById("theme-toggle");
    var apply = function (theme) {
      document.documentElement.setAttribute("data-theme", theme);
      if (button) button.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", theme === "dark" ? "#050B18" : "#FFFFFF");
      document.dispatchEvent(new CustomEvent("themechange"));
    };
    apply(document.documentElement.getAttribute("data-theme") || "dark");
    if (!button) return;
    button.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      try { localStorage.setItem("aa-theme", next); } catch (error) {}
      apply(next);
    });
  }

  function bindWorkSlider() {
    var windowEl = document.querySelector(".work-window");
    var note = document.getElementById("work-note");
    var dots = document.querySelector(".work-dots");
    if (!windowEl || !dots) return;
    var slides = Array.prototype.slice.call(windowEl.querySelectorAll(".work-slide"));
    if (!slides.length) return;
    var current = 0;
    var timer = 0;
    var lock = false;
    var queued = null;

    slides.forEach(function (slide, index) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", slide.textContent.replace(/\s+/g, " ").trim());
      dot.setAttribute("aria-selected", index === 0 ? "true" : "false");
      dot.addEventListener("click", function () { go(index); });
      dots.appendChild(dot);
    });

    function paint(index) {
      slides.forEach(function (slide, i) {
        var on = i === index;
        slide.classList.toggle("is-on", on);
        if (on) slide.removeAttribute("aria-hidden");
        else slide.setAttribute("aria-hidden", "true");
      });
      Array.prototype.forEach.call(dots.children, function (dot, i) {
        dot.setAttribute("aria-selected", i === index ? "true" : "false");
      });
      if (note) note.textContent = slides[index].getAttribute("data-note") || "";
      current = index;
    }

    function go(index) {
      var next = (index + slides.length) % slides.length;
      if (lock) {
        if (next !== current) queued = next;
        arm();
        return;
      }
      if (next === current) {
        arm();
        return;
      }
      var dir = next > current ? 1 : -1;
      if (current === slides.length - 1 && next === 0) dir = 1;
      if (current === 0 && next === slides.length - 1) dir = -1;
      var incoming = slides[next];
      var outgoing = slides[current];
      lock = true;
      slides.forEach(function (slide) {
        slide.style.transform = "";
        slide.style.transition = "";
        slide.classList.remove("is-prep", "from-above", "from-below", "is-leave-up", "is-leave-down");
      });
      incoming.classList.add("is-prep", dir > 0 ? "from-below" : "from-above");
      void incoming.offsetWidth;
      outgoing.classList.remove("is-on");
      outgoing.classList.add(dir > 0 ? "is-leave-up" : "is-leave-down");
      incoming.classList.remove("is-prep", "from-above", "from-below");
      incoming.classList.add("is-on");
      paint(next);
      window.setTimeout(function () {
        outgoing.classList.remove("is-leave-up", "is-leave-down");
        lock = false;
        if (queued !== null) {
          var pending = queued;
          queued = null;
          go(pending);
        }
      }, reduce ? 0 : 720);
      arm();
    }

    function arm() {
      window.clearInterval(timer);
      if (reduce) return;
      timer = window.setInterval(function () { go(current + 1); }, 3400);
    }

    document.querySelectorAll("[data-work]").forEach(function (button) {
      button.addEventListener("click", function () {
        go(current + (button.getAttribute("data-work") === "prev" ? -1 : 1));
      });
    });

    var startX = 0;
    windowEl.addEventListener("pointerdown", function (event) { startX = event.clientX; });
    windowEl.addEventListener("pointerup", function (event) {
      var delta = event.clientX - startX;
      if (Math.abs(delta) < 40) return;
      go(current + (delta < 0 ? 1 : -1));
    });
    windowEl.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight" || event.key === "ArrowDown") { event.preventDefault(); go(current + 1); }
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") { event.preventDefault(); go(current - 1); }
    });

    var copy = document.querySelector(".hero-copy");
    if (copy) {
      copy.addEventListener("mouseenter", function () { window.clearInterval(timer); });
      copy.addEventListener("mouseleave", arm);
      copy.addEventListener("focusin", function () { window.clearInterval(timer); });
      copy.addEventListener("focusout", arm);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) window.clearInterval(timer);
      else arm();
    });
    arm();
  }

  function finishLoader() {
    var loader = document.getElementById("loader");
    if (!loader) return;
    if (reduce) {
      loader.classList.add("done");
      return;
    }
    var label = loader.querySelector("[data-loader-label]");
    var steps = ["Boot", "Sync", "Live"];
    var step = 0;
    var tick = window.setInterval(function () {
      step += 1;
      if (step >= steps.length) {
        window.clearInterval(tick);
        return;
      }
      if (label) label.textContent = steps[step];
    }, 700);
    window.setTimeout(function () {
      window.clearInterval(tick);
      loader.classList.add("done");
    }, 2300);
  }

  function bindMenu() {
    var button = document.querySelector(".menu-btn");
    var menu = document.getElementById("menu");
    if (!button || !menu) return;
    var setOpen = function (open) {
      menu.classList.toggle("open", open);
      document.body.classList.toggle("nav-open", open);
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    button.addEventListener("click", function () { setOpen(!menu.classList.contains("open")); });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 980) setOpen(false);
    });
  }

  function scrollToTarget(target) {
    var offset = target.id === "top" ? 0 : 88;
    var y = Math.max(0, target.getBoundingClientRect().top + window.pageYOffset - offset);
    if (reduce || !window.gsap || !window.ScrollToPlugin) {
      window.scrollTo(0, y);
      return;
    }
    window.gsap.registerPlugin(window.ScrollToPlugin);
    window.gsap.to(window, {
      duration: 1.05,
      ease: "power3.inOut",
      scrollTo: { y: y, autoKill: true },
      overwrite: true
    });
  }

  function bindAnchors() {
    document.addEventListener("click", function (event) {
      var link = event.target.closest('a[href^="#"]');
      if (!link) return;
      var id = link.getAttribute("href");
      if (!id || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      scrollToTarget(target);
      history.replaceState(null, "", id);
    });
  }

  function movePill() {
    var menu = document.getElementById("menu");
    var pill = menu && menu.querySelector(".nav-pill");
    var active = menu && menu.querySelector("a.active");
    if (!pill || !active || window.innerWidth <= 980) return;
    pill.style.width = active.offsetWidth + "px";
    pill.style.transform = "translateX(" + (active.offsetLeft) + "px)";
  }

  function bindSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll("#menu a[href^='#']"));
    var sections = links.map(function (link) { return document.querySelector(link.getAttribute("href")); }).filter(Boolean);
    var setActive = function () {
      var current = sections[0];
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= 140) current = section;
      });
      links.forEach(function (link) {
        var active = link.getAttribute("href") === "#" + current.id;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
      movePill();
    };
    window.addEventListener("scroll", setActive, { passive: true });
    window.addEventListener("resize", movePill);
    setActive();
  }

  function bindHeader() {
    var nav = document.getElementById("nav");
    if (!nav) return;
    var update = function () { nav.classList.toggle("scrolled", window.scrollY > 16); };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function bindProgress() {
    var bar = document.querySelector(".progress i");
    if (!bar) return;
    var update = function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function bindCounters() {
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var end = parseInt(el.getAttribute("data-count"), 10);
      var suffix = el.getAttribute("data-suffix") || "";
      var run = function () {
        if (reduce) { el.textContent = String(end) + suffix; return; }
        var start = performance.now();
        var tick = function (now) {
          var p = Math.min((now - start) / 900, 1);
          el.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 3)))) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      };
      if (!("IntersectionObserver" in window)) { run(); return; }
      var observer = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        run();
        observer.disconnect();
      }, { threshold: 0.6 });
      observer.observe(el);
    });
  }

  function bindForm() {
    var form = document.getElementById("contact-form");
    var note = document.getElementById("form-note");
    if (!form) return;
    form.addEventListener("input", function () {
      if (!note.classList.contains("is-error")) return;
      note.textContent = "";
      note.classList.remove("is-error");
    });
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var topic = String(data.get("topic") || "").trim();
      var message = String(data.get("message") || "").trim();
      if (!name || !email || !topic || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        note.textContent = "Add your name, a valid email, a topic, and a message.";
        note.classList.add("is-error");
        return;
      }
      note.classList.remove("is-error");
      note.textContent = "Opening your email app…";
      var body = "Name: " + name + "\nEmail: " + email + "\nTopic: " + topic + "\n\n" + message;
      window.location.href = "mailto:azanishfaq223@gmail.com?subject=" + encodeURIComponent(topic + " from " + name) + "&body=" + encodeURIComponent(body);
    });
  }

  function bindCopy() {
    document.querySelectorAll("[data-copy]").forEach(function (button) {
      button.addEventListener("click", function () {
        var value = button.getAttribute("data-copy") || "";
        var done = function () {
          var original = button.getAttribute("data-label") || button.textContent;
          button.setAttribute("data-label", original);
          button.textContent = "Copied";
          button.classList.add("is-copied");
          window.setTimeout(function () {
            button.textContent = original;
            button.classList.remove("is-copied");
          }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(value).then(done).catch(function () {
            window.prompt("Copy this value", value);
          });
          return;
        }
        window.prompt("Copy this value", value);
      });
    });
  }

  function bindDetails() {
    var dialog = document.getElementById("detail");
    if (!dialog) return;
    document.querySelectorAll("[data-detail]").forEach(function (button) {
      button.addEventListener("click", function () {
        var item = details[button.getAttribute("data-detail")];
        if (!item) return;
        document.getElementById("detail-cat").textContent = item.cat;
        document.getElementById("detail-title").textContent = item.title;
        document.getElementById("detail-client").textContent = item.client || "";
        document.getElementById("detail-body").textContent = item.body;
        var shot = document.getElementById("detail-shot");
        if (item.image) {
          shot.src = item.image;
          shot.alt = item.title;
          shot.hidden = false;
        } else {
          shot.removeAttribute("src");
          shot.alt = "";
          shot.hidden = true;
        }
        var points = document.getElementById("detail-points");
        points.textContent = "";
        (item.points || []).forEach(function (point) {
          var li = document.createElement("li");
          li.textContent = point;
          points.appendChild(li);
        });
        var tech = document.getElementById("detail-tech");
        tech.textContent = "";
        (item.tech || []).forEach(function (name) {
          var li = document.createElement("li");
          li.textContent = name;
          tech.appendChild(li);
        });
        var link = document.getElementById("detail-link");
        link.textContent = "";
        if (item.link) {
          var anchor = document.createElement("a");
          anchor.href = item.link;
          anchor.target = "_blank";
          anchor.rel = "noopener noreferrer";
          anchor.textContent = item.linkLabel;
          link.appendChild(anchor);
        }
        if (typeof dialog.showModal === "function") dialog.showModal();
      });
    });
    dialog.querySelectorAll("[data-close]").forEach(function (button) {
      button.addEventListener("click", function () { dialog.close(); });
    });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
  }

  function bindProjectFilters() {
    var buttons = document.querySelectorAll("[data-filter]");
    var cards = document.querySelectorAll(".project-card");
    var count = document.getElementById("project-count");
    var empty = document.getElementById("project-empty");
    if (!buttons.length || !cards.length) return;

    var apply = function (filter) {
      var visible = 0;
      cards.forEach(function (card) {
        var kinds = (card.getAttribute("data-kind") || "").split(/\s+/);
        var show = filter === "all" || kinds.indexOf(filter) !== -1;
        card.classList.toggle("is-hidden", !show);
        if (show) visible += 1;
      });
      buttons.forEach(function (button) {
        var on = button.getAttribute("data-filter") === filter;
        button.classList.toggle("is-on", on);
        button.setAttribute("aria-selected", on ? "true" : "false");
      });
      if (count) count.textContent = visible + (visible === 1 ? " project" : " projects");
      if (empty) empty.hidden = visible !== 0;
    };

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        apply(button.getAttribute("data-filter") || "all");
      });
    });
    apply("all");
  }

  function bindMagnetic() {
    document.querySelectorAll("[data-magnetic]").forEach(function (button) {
      button.addEventListener("pointermove", function (event) {
        var rect = button.getBoundingClientRect();
        var x = (event.clientX - (rect.left + rect.width / 2)) * 0.2;
        var y = (event.clientY - (rect.top + rect.height / 2)) * 0.25;
        button.style.transform = "translate(" + x.toFixed(1) + "px, " + y.toFixed(1) + "px)";
      });
      button.addEventListener("pointerleave", function () { button.style.transform = ""; });
    });
  }

  function bindCursor() {
    var ring = document.querySelector(".cursor");
    var dot = document.querySelector(".cursor-dot");
    if (!ring || !dot) return;
    var x = 0;
    var y = 0;
    var rx = 0;
    var ry = 0;
    window.addEventListener("pointermove", function (event) {
      x = event.clientX;
      y = event.clientY;
      dot.style.left = x + "px";
      dot.style.top = y + "px";
    });
    var loop = function () {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
      requestAnimationFrame(loop);
    };
    loop();
  }

  function bindParallax() {
    var visual = document.getElementById("hero-visual");
    if (!visual) return;
    visual.addEventListener("pointermove", function (event) {
      var rect = visual.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;
      visual.style.transform = "translate3d(" + (x * -10).toFixed(1) + "px, " + (y * -8).toFixed(1) + "px, 0)";
    });
    visual.addEventListener("pointerleave", function () { visual.style.transform = ""; });
  }

  function bindParticles() {
    var canvas = document.getElementById("particles");
    if (!canvas || reduce) return;
    var context = canvas.getContext("2d");
    if (!context) return;
    var parent = canvas.parentElement;
    var points = [];
    var frame = 0;
    var running = true;
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(parent.clientWidth * dpr));
      canvas.height = Math.max(1, Math.floor(parent.clientHeight * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.min(parent.clientWidth < 700 ? 22 : 36, 36);
      points = [];
      for (var i = 0; i < count; i += 1) {
        points.push({
          x: Math.random() * parent.clientWidth,
          y: Math.random() * parent.clientHeight,
          v: (Math.random() - 0.5) * 0.25,
          r: Math.random() * 1.2 + 0.3
        });
      }
    }
    function draw() {
      if (!running) return;
      var w = parent.clientWidth;
      var h = parent.clientHeight;
      context.clearRect(0, 0, w, h);
      var color = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#49d2ff";
      points.forEach(function (point) {
        point.y += point.v;
        if (point.y < 0 || point.y > h) point.v *= -1;
        context.beginPath();
        context.fillStyle = color;
        context.globalAlpha = 0.45;
        context.arc(point.x, point.y, point.r, 0, Math.PI * 2);
        context.fill();
      });
      context.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    }
    resize();
    draw();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { running = false; cancelAnimationFrame(frame); }
      else if (!running) { running = true; draw(); }
    });
  }

  function accentColor() {
    var value = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    return value || "#49d2ff";
  }

  function bindGlobe() {
    var canvas = document.getElementById("globe");
    if (!canvas || !window.THREE) return;
    var renderer;
    try {
      renderer = new window.THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    } catch (error) {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1 : 1.5));
    var scene = new window.THREE.Scene();
    var camera = new window.THREE.PerspectiveCamera(42, 1, 0.1, 20);
    camera.position.z = 3.1;
    var globe = new window.THREE.Mesh(
      new window.THREE.IcosahedronGeometry(1.15, window.innerWidth < 700 ? 1 : 2),
      new window.THREE.MeshBasicMaterial({ color: accentColor(), wireframe: true, transparent: true, opacity: 0.7 })
    );
    var ring = new window.THREE.Mesh(
      new window.THREE.TorusGeometry(1.6, 0.012, 8, 64),
      new window.THREE.MeshBasicMaterial({ color: accentColor(), transparent: true, opacity: 0.45 })
    );
    ring.rotation.x = 1.15;
    scene.add(globe);
    scene.add(ring);
    var running = true;
    var frame = 0;
    function resize() {
      var width = canvas.clientWidth || 280;
      var height = canvas.clientHeight || 280;
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    }
    function draw() {
      if (!running) return;
      if (!reduce) {
        globe.rotation.y += 0.004;
        ring.rotation.z += 0.003;
      }
      renderer.render(scene, camera);
      if (!reduce) frame = requestAnimationFrame(draw);
    }
    document.addEventListener("themechange", function () {
      var next = accentColor();
      globe.material.color.set(next);
      ring.material.color.set(next);
      renderer.render(scene, camera);
    });
    resize();
    draw();
    window.addEventListener("resize", resize);
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        var visible = entries[0].isIntersecting && !document.hidden;
        if (!visible && running) { running = false; cancelAnimationFrame(frame); }
        else if (visible && !running) { running = true; draw(); }
      });
      observer.observe(canvas);
    }
  }

  function revealFallback() {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  function animate() {
    window.gsap.registerPlugin(window.ScrollTrigger);
    if (window.ScrollToPlugin) window.gsap.registerPlugin(window.ScrollToPlugin);
    window.gsap.utils.toArray(".preview").forEach(function (card) {
      if (card.querySelector(".flip-stage")) return;
      if (card.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      var from = card.closest(".show-flip") ? 70 : -70;
      window.gsap.fromTo(card, { rotateY: from, transformPerspective: 1200 }, {
        rotateY: 0,
        duration: 0.9,
        ease: "power2.out",
        scrollTrigger: {
          trigger: card,
          start: "top 86%",
          once: true,
          fastScrollEnd: true
        }
      });
    });
    window.gsap.utils.toArray(".flip-stage").forEach(function (stage) {
      window.gsap.fromTo(stage, { rotateY: -86, transformPerspective: 1100 }, {
        rotateY: 0,
        duration: 1.05,
        ease: "power2.out",
        scrollTrigger: {
          trigger: stage,
          start: "top 88%",
          once: true,
          fastScrollEnd: true
        }
      });
    });
  }
})();
