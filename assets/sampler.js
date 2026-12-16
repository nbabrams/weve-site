/* WE'VE — weve.us: "A taste of the app" question sampler.
   Questions are written in the Release 2 voice (docs/prompt-generation in the app repo).
   Edit the lists below to change what visitors see; each depth can hold any number. */
(function () {
  "use strict";

  var QUESTIONS = {
    light: [
      "Tell us the smallest thing that made today better.",
      "Who made you laugh this week, and how?",
      "Confess: how dramatic did you get this week over something tiny?",
      "You get a free Saturday, zero obligations. How does it go?",
      "How did you reward yourself for surviving this week?",
      "Be honest: what’s your go-to move when you’re dodging a phone call?",
      "Name a tiny luxury you’d fight anyone for.",
      "Where did you feel most like yourself today?",
      "Roast your own morning routine. Go.",
      "Picture your fridge. What’s the most embarrassing thing in there?",
      "How’s your week been, in one honest sentence?",
      "Which song has been living in your head today?"
    ],
    deeper: [
      "Where have you been running on fumes lately?",
      "What are you carrying this week that nobody’s asked about?",
      "Who did you think about today and not tell?",
      "Finish this: “This week I really needed someone to…”",
      "Tell us something you’re proud of that you haven’t told anyone.",
      "How do you know you’re overdoing it, before anyone else does?",
      "What’s been quietly getting easier?",
      "Where’s today’s stress sitting in your body right now?",
      "You’re allowed to cancel one thing this week. Which one?",
      "Who do you turn into when you’re tired?",
      "Be honest: what are you avoiding by staying busy?",
      "How are you actually doing, minus the highlight reel?"
    ],
    deepest: [
      "If you stopped holding it all together today, what would fall first?",
      "What are you not saying out loud yet?",
      "Where are you lonely right now, even with people around?",
      "How are you, really, in the place you don’t show people?",
      "When did you last let someone see you struggle?",
      "Tell us about a hope you’re almost afraid to jinx.",
      "Who do you need to forgive, even if it’s you?",
      "What are you grieving that nobody would guess?",
      "Put a hand where today feels heaviest. What’s sitting there?",
      "Who would you be if you didn’t have to keep everyone okay?",
      "When do you feel most at home in your own life?",
      "Finish this: “If I’m honest, this season is teaching me…”"
    ]
  };
  var SHARE_URL = "https://www.weve.us";

  var root = document.getElementById("questions");
  if (!root) return;
  var qEl = root.querySelector("[data-question]");
  var countEl = root.querySelector("[data-count]");
  var totalEl = root.querySelector("[data-total]");
  var depthBtns = Array.prototype.slice.call(root.querySelectorAll(".depth button"));
  var nextBtn = root.querySelector("[data-next]");
  var shareBtn = root.querySelector("[data-share]");
  var shareLabel = root.querySelector("[data-share-label]");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var depth = "light";
  var index = { light: 0, deeper: 0, deepest: 0 };
  var swapTimer = null;

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function render(animate) {
    var list = QUESTIONS[depth];
    var apply = function () {
      qEl.textContent = list[index[depth]];
      countEl.textContent = pad(index[depth] + 1);
      totalEl.textContent = pad(list.length);
      qEl.classList.remove("is-out");
    };
    clearTimeout(swapTimer);
    if (!animate || reduce) { apply(); return; }
    qEl.classList.add("is-out");
    swapTimer = setTimeout(apply, 280);
  }

  function setDepth(d) {
    if (d === depth || !QUESTIONS[d]) return;
    depth = d;
    root.setAttribute("data-depth", d);
    depthBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-depth") === d)); });
    render(true);
  }

  depthBtns.forEach(function (b) {
    b.addEventListener("click", function () { setDepth(b.getAttribute("data-depth")); });
  });

  nextBtn.addEventListener("click", function () {
    index[depth] = (index[depth] + 1) % QUESTIONS[depth].length;
    render(true);
  });

  // Share: the phone's share sheet on touch devices, otherwise copy to the clipboard.
  var labelTimer = null;
  function flash(text) {
    clearTimeout(labelTimer);
    shareLabel.textContent = text;
    labelTimer = setTimeout(function () { shareLabel.textContent = "Ask a friend"; }, 2000);
  }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { flash("Copied"); }, function () { flash("Couldn’t copy"); });
    }
    var ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "absolute"; ta.style.left = "-9999px";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); flash("Copied"); } catch (e) { flash("Couldn’t copy"); }
    document.body.removeChild(ta);
  }
  shareBtn.addEventListener("click", function () {
    var q = QUESTIONS[depth][index[depth]];
    var text = q + "\n\n(A question from WE’VE: " + SHARE_URL + ")";
    var touch = window.matchMedia("(pointer: coarse)").matches;
    if (touch && navigator.share) {
      navigator.share({ text: text }).catch(function () {});
    } else {
      copy(text);
    }
  });

  render(false);
})();
