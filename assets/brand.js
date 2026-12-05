(function () {
  "use strict";

  var iconNames = {
    home: "home", scissors: "scissors", image: "image", star: "star",
    pin: "pin", user: "user", bot: "sparkles", chat: "chat",
    food: "utensils", shirt: "shirt", shoe: "shoe", clock: "clock",
    coins: "coins", phone: "phone", map: "map", clipboard: "clipboard",
    bag: "bag", check: "check", camera: "camera", pencil: "pencil",
    help: "help", glass: "glass", package: "package", card: "card",
    sparkles: "sparkles"
  };
  var svgNS = "http://www.w3.org/2000/svg";
  var symbolMarkup = '<svg xmlns="' + svgNS + '" aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;overflow:hidden"><symbol id="icon-home" viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1z"/></symbol><symbol id="icon-scissors" viewBox="0 0 24 24"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8.1 8.1 12 12M14 6l6-3M8.1 15.9 14 10"/></symbol><symbol id="icon-image" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/></symbol><symbol id="icon-star" viewBox="0 0 24 24"><path d="m12 3 2.8 5.8 6.4.9-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.6-4.5 6.4-.9z"/></symbol><symbol id="icon-pin" viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></symbol><symbol id="icon-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></symbol><symbol id="icon-sparkles" viewBox="0 0 24 24"><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7zM19 15l1 2.5 2.5 1-2.5 1L19 22l-1-2.5-2.5-1 2.5-1zM5 2l.8 2.2L8 5l-2.2.8L5 8l-.8-2.2L2 5l2.2-.8z"/></symbol><symbol id="icon-chat" viewBox="0 0 24 24"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3.5-.8L4 20l1.5-4A7.5 7.5 0 1 1 20 11.5Z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/></symbol><symbol id="icon-utensils" viewBox="0 0 24 24"><path d="M7 3v7M4.5 3v4a2.5 2.5 0 0 0 5 0V3M7 9.5V21M16 3v18M16 3c3 2 4 5 4 8h-4"/></symbol><symbol id="icon-shirt" viewBox="0 0 24 24"><path d="m8 4 4 2 4-2 5 3-2.5 4-2.5-1v11H8V10l-2.5 1L3 7z"/></symbol><symbol id="icon-shoe" viewBox="0 0 24 24"><path d="M3 15c3 0 5-2 6-5l3 2 2 2 6 1a2 2 0 0 1 1 4H4a2 2 0 0 1-1-4Z"/><path d="M12 13h3M14 11l2 2"/></symbol><symbol id="icon-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol><symbol id="icon-coins" viewBox="0 0 24 24"><ellipse cx="9" cy="6" rx="6" ry="3"/><path d="M3 6v5c0 1.7 2.7 3 6 3M3 11v5c0 1.7 2.7 3 6 3M15 10c3.3 0 6 1.3 6 3s-2.7 3-6 3-6-1.3-6-3 2.7-3 6-3ZM9 13v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></symbol><symbol id="icon-phone" viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 18h4"/></symbol><symbol id="icon-map" viewBox="0 0 24 24"><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/></symbol><symbol id="icon-clipboard" viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5V3h6v1.5M9 10h6M9 14h6M9 18h3"/></symbol><symbol id="icon-bag" viewBox="0 0 24 24"><path d="M4 8h16l-1 13H5zM9 8a3 3 0 0 1 6 0"/></symbol><symbol id="icon-check" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/></symbol><symbol id="icon-camera" viewBox="0 0 24 24"><path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v10H2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="3.5"/></symbol><symbol id="icon-pencil" viewBox="0 0 24 24"><path d="m15 5 4 4M4 20l4-.8L20 7a2.8 2.8 0 0 0-4-4L4 15z"/></symbol><symbol id="icon-help" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.5 2.5 0 1 1 4.6 1.4c-.8 1.1-2.2 1.3-2.2 3.1M12 17h.01"/></symbol><symbol id="icon-glass" viewBox="0 0 24 24"><path d="M5 3h14l-2 8a5 5 0 0 1-10 0zM12 16v5M8 21h8M7 7h10"/></symbol><symbol id="icon-package" viewBox="0 0 24 24"><path d="m3 7 9-4 9 4v11l-9 4-9-4zM3 7l9 4 9-4M12 11v11M8 5l9 4"/></symbol><symbol id="icon-card" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/></symbol></svg>';
  var sprite = document.createElement("div");
  sprite.setAttribute("aria-hidden", "true");
  sprite.innerHTML = symbolMarkup;
  document.body.insertBefore(sprite, document.body.firstChild);

  var iconTokens = /\[\[icon:([a-z]+)\]\]/g;
  function iconNode(name) {
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "emoji-icon");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.8");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    var use = document.createElementNS(svgNS, "use");
    var symbol = iconNames[name] || "star";
    use.setAttribute("href", "#icon-" + symbol);
    use.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", "#icon-" + symbol);
    svg.appendChild(use);
    return svg;
  }
  function convertTextNode(node) {
    var value = node.nodeValue;
    if (!value || value.indexOf("[[icon:") === -1) return;
    iconTokens.lastIndex = 0;
    var fragment = document.createDocumentFragment();
    var last = 0;
    var match;
    while ((match = iconTokens.exec(value))) {
      if (match.index > last) fragment.appendChild(document.createTextNode(value.slice(last, match.index)));
      fragment.appendChild(iconNode(match[1]));
      last = iconTokens.lastIndex;
    }
    if (last < value.length) fragment.appendChild(document.createTextNode(value.slice(last)));
    node.parentNode.replaceChild(fragment, node);
  }
  function convertIcons(root) {
    if (root.nodeType === Node.TEXT_NODE) {
      convertTextNode(root);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE || /^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION)$/.test(root.tagName)) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) {
      if (!/^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION)$/.test(walker.currentNode.parentElement.tagName)) nodes.push(walker.currentNode);
    }
    nodes.forEach(convertTextNode);
  }
  convertIcons(document.body);
  new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      Array.prototype.forEach.call(mutation.addedNodes, convertIcons);
    });
  }).observe(document.body, { childList: true, subtree: true });

  var themeButton = document.createElement("button");
  themeButton.type = "button";
  themeButton.className = "theme-toggle";
  themeButton.setAttribute("aria-label", "Switch to dark theme");
  themeButton.setAttribute("title", "Switch to dark theme");
  var accountButton = document.getElementById("acct");
  accountButton.parentNode.insertBefore(themeButton, accountButton);
  var menuButton = document.getElementById("ddb");
  menuButton.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg> Menu';

  function setTheme(theme, save) {
    var dark = theme === "dark";
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    themeButton.innerHTML = dark
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5a8.6 8.6 0 1 0 12 12Z"/><path d="m17 3 .6 1.8 1.9.7-1.9.6L17 8l-.6-1.9-1.9-.6 1.9-.7z"/></svg>';
    var nextLabel = dark ? "Switch to light theme" : "Switch to dark theme";
    themeButton.setAttribute("aria-label", nextLabel);
    themeButton.setAttribute("title", nextLabel);
    if (save) {
      try { localStorage.setItem("mush-theme", dark ? "dark" : "light"); } catch (error) {}
    }
  }
  var savedTheme = "light";
  try { savedTheme = localStorage.getItem("mush-theme") || "light"; } catch (error) {}
  setTheme(savedTheme, false);
  themeButton.addEventListener("click", function () {
    setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
  });

  var logo = document.querySelector(".logo");
  logo.innerHTML = '<img src="assets/mush-logo.png" alt="MUSH — Monte Urban Sports Hub">';
  logo.setAttribute("aria-label", "MUSH — Monte Urban Sports Hub");
  var heading = document.querySelector("#top h1");
  heading.innerHTML = 'Cut. Eat. Dress. <em>Step Out.</em>';
  var description = document.querySelector("#top .sub");
  description.textContent = "Fresh cuts, hot meals, trendy clothes & quality shoes. One stop, one hub.";
  document.title = "MUSH — Monte Urban Sports Hub";

  var imageFiles = {
    barber: "assets/photos/barber.jpg",
    food: "assets/photos/food.jpg",
    clothes: "assets/photos/clothing.jpg",
    shoes: "assets/photos/shoes.jpg"
  };
  document.querySelectorAll(".card[data-c]").forEach(function (card) {
    var category = card.getAttribute("data-c");
    var frame = card.querySelector(".img");
    if (!imageFiles[category] || !frame) return;
    var photo = document.createElement("img");
    photo.src = imageFiles[category];
    photo.alt = card.querySelector("h3").textContent + " at MUSH";
    photo.loading = "lazy";
    photo.decoding = "async";
    frame.replaceChildren(photo);
  });
  document.querySelectorAll("#gg .img").forEach(function (frame) {
    var caption = frame.parentElement.querySelector("figcaption");
    var card = caption && Array.prototype.find.call(
      document.querySelectorAll(".card[data-c]"),
      function (service) { return service.querySelector("h3").textContent === caption.textContent; }
    );
    if (!card) return;
    var photo = document.createElement("img");
    photo.src = imageFiles[card.getAttribute("data-c")];
    photo.alt = caption.textContent + " at MUSH";
    photo.loading = "lazy";
    photo.decoding = "async";
    frame.replaceChildren(photo);
  });
  var gallery = document.getElementById("gallery");
  var credits = document.createElement("p");
  credits.className = "photo-credit";
  credits.innerHTML = 'Service photos: <a href="https://unsplash.com/license" target="_blank" rel="noopener">Unsplash License</a>. Catalog photos: <a href="https://www.pexels.com/license/" target="_blank" rel="noopener">Pexels License</a>.';
  gallery.querySelector(".wrap").appendChild(credits);

  var dialog = document.querySelector("#modal .dlg");
  var closeButton = document.getElementById("mx");
  var aside = document.createElement("aside");
  aside.className = "auth-aside";
  aside.innerHTML = '<div><div class="auth-brand"><img src="assets/mush-logo.png" alt="MUSH — Monte Urban Sports Hub"></div><p class="auth-kicker">Your everyday, upgraded</p><h2>Cut. Eat. Dress. Step Out.</h2><p>One good stop for a sharper cut, a better bite and a look that feels like you.</p></div><div class="auth-promise"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.5 5.5L20 11l-5.5 2.5L12 19l-2.5-5.5L4 11l5.5-2.5z"/></svg><span>A little MUSH membership goes a long way. Your profile and orders stay right here in this browser.</span></div>';
  var main = document.createElement("div");
  main.className = "auth-main";
  Array.prototype.slice.call(dialog.children).forEach(function (child) {
    if (child !== closeButton) main.appendChild(child);
  });
  dialog.appendChild(aside);
  dialog.appendChild(main);
  dialog.insertBefore(closeButton, dialog.firstChild);
  closeButton.setAttribute("aria-label", "Close sign in");

  var floatingBot = document.getElementById("botb");
  floatingBot.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v2m-7 6h14a2 2 0 0 1 2 2v5H3v-5a2 2 0 0 1 2-2ZM8 11V8a4 4 0 0 1 8 0v3M8 15h.01M16 15h.01M7 18v2m10-2v2"/></svg>';
  floatingBot.setAttribute("aria-label", "Ask the MUSH assistant");
})();
