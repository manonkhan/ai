// =========================================================
// 1. 30 BANGLADESHI CLIENT REVIEWS (3-Row Rolling Marquee)
// =========================================================
(function () {
  const BD_REVIEWS = [
    // Row 1 (10 reviews)
    { name: "Tanvir Ahmed", loc: "Mirpur, Dhaka", text: "manon vai sera!! chatgpt plus 5 min e peyechi, ekdom official." },
    { name: "Nusrat Jahan", loc: "Dhanmondi, Dhaka", text: "Best AI in BD! Got my Adobe Creative Cloud activated on my personal gmail without any hassle." },
    { name: "রাকিবুল ইসলাম", loc: "চট্টগ্রাম", text: "ভাই একদম অরিজিনাল সাবস্ক্রিপশন, কোন শেয়ার্ড না। ধন্যবাদ মনন ভাই!" },
    { name: "Siam Hossain", loc: "Uttara, Dhaka", text: "ai models in bd er jonno best jaiga. bkash diye payment korlam r sathe sathe claude pro active hoye gelo, ekdom official and trusted." },
    { name: "Farhan Sadik", loc: "Sylhet", text: "recived my cursor pro subscribtion fast. 9% fee is super fair." },
    { name: "তাসনিম তাবাসসুম", loc: "রাজশাহী", text: "Gemini Advanced নিলাম বিকাশে পেমেন্ট করে। মনন ভাই খুব হেল্পফুল।" },
    { name: "Mehedi Hasan", loc: "Khulna", text: "manon vai best, kono card chhara official grok niye nilam." },
    { name: "Ariful Islam", loc: "Cumilla", text: "100% trusted vai. I was worried first because many pages sell fake shared accounts, but SpineCreatives gave me official seat on my own mail. Highly recomended!" },
    { name: "সাকিব আল মাহমুদ", loc: "গাজীপুর", text: "সেরা সার্ভিস ভাই! Midjourney আর ElevenLabs দুটাই এখান থেকে নিয়েছি।" },
    { name: "Rifat Chowdhury", loc: "Banani, Dhaka", text: "best ai in bd no doubt. transparent dollar rate + 9% only." },

    // Row 2 (10 reviews)
    { name: "Nadia Rahman", loc: "Bashundhara, Dhaka", text: "Got Canva Pro & ChatGPT Plus for my agency. Super smooth WhatsApp support!" },
    { name: "ফাহিম ফয়সাল", loc: "নারায়ণগঞ্জ", text: "অফিসিয়াল প্রোডাক্ট, নিজের জিমেইলে একদম নিশ্চিন্তে ব্যবহার করছি।" },
    { name: "Jahidul Islam", loc: "Bogura", text: "manon vai sera manush, night 12 tay o reply diye amar perplexity pro active kore dise." },
    { name: "Tarek Aziz", loc: "Barishal", text: "best place for ai models in bd. nagad diye easy pay kora jay." },
    { name: "মালিহা চৌধুরী", loc: "সিলেট", text: "অনেক দিন ধরে খুঁজছিলাম ভালো একটা ট্রাস্টেড পেজ। মনন ভাইয়ের সার্ভিস ১০/১০।" },
    { name: "Ashikur Rahman", loc: "Rangpur", text: "subscribtion active hoise 10 min er moddhe. totally legit and official." },
    { name: "Imran Khan", loc: "Mohammadpur, Dhaka", text: "I use Claude Max and Cursor Pro every day for freelance coding. Buying through Manon vai saves me from dual currency card headache. Always official!" },
    { name: "নাজমুল হক", loc: "ময়মনসিংহ", text: "রকেট দিয়ে পেমেন্ট করেছি, একদম ঝামেলা ছাড়া Runway পেয়ে গেছি।" },
    { name: "Sadia Afrin", loc: "Wari, Dhaka", text: "best ai in bd! amar university research er jonno Elicit r Consensus nilam." },
    { name: "Kamrul Hasan", loc: "Savar, Dhaka", text: "manon vai best. real time dollar rate dekhe order kora jay etai valo lagse." },

    // Row 3 (10 reviews)
    { name: "Mahmudul Hasan", loc: "Cox's Bazar", text: "official adobe firefly & photoshop niyechi. kono problem nai." },
    { name: "তানজিলা আক্তার", loc: "কুমিল্লা", text: "মনন ভাই সেরা! আমাদের কন্টেন্ট টিমের জন্য ৫টা টুলস নিয়েছি।" },
    { name: "Shuvo Roy", loc: "Jashore", text: "ai models in bd khujte khujte ei site pelam. spiny bot tao cute!" },
    { name: "Zubayer Ahmed", loc: "Motijheel, Dhaka", text: "Transparent pricing is why I trust SpineCreatives. Official price plus 9% fee is clearly shown before ordering on WhatsApp. Great initiative in Bangladesh." },
    { name: "আরিফুজ্জামান", loc: "খুলনা", text: "Sunno Pro আর CapCut Pro নিয়েছি। একদম অফিশিয়াল আর ফাস্ট ডেলিভারি।" },
    { name: "Nabil Ahmed", loc: "Badda, Dhaka", text: "recived github copilot pro in 5 mins. manon vai sera!!" },
    { name: "Farzana Yasmin", loc: "Chattogram", text: "best ai in bd for creators. HeyGen r ElevenLabs niye youtube video banacchi." },
    { name: "মোঃ সোহেল রানা", loc: "বগুড়া", text: "ডলার কার্ড না থাকায় খুব সমস্যায় ছিলাম, এখন বিকাশেই সব এআই টুলস নিতে পারি।" },
    { name: "Habibullah", loc: "Feni", text: "trusted & official subscribtion. already renewed 3rd month!" },
    { name: "Raihan Kabir", loc: "Gulshan, Dhaka", text: "SpineCreatives is literally the backbone for Bangladeshi creators now. Fast, honest, and 100% official." }
  ];

  const marqueeContainer = document.getElementById("reviewsMarquee");
  if (marqueeContainer) {
    const rows = [BD_REVIEWS.slice(0, 10), BD_REVIEWS.slice(10, 20), BD_REVIEWS.slice(20, 30)];
    const durations = ["68s", "78s", "62s"];

    marqueeContainer.innerHTML = rows
      .map((rowItems, idx) => {
        const cardsHtml = rowItems
          .map(
            (r) => `
          <div class="review-card">
            <div>
              <div class="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <p class="review-text">"${r.text}"</p>
            </div>
            <div class="review-meta">
              <strong>${r.name}</strong>
              <span>${r.loc}</span>
            </div>
          </div>
        `
          )
          .join("");

        return `
          <div class="marquee-row">
            <div class="marquee-track" id="marqueeTrack${idx}" style="--duration: ${durations[idx]};">
              ${cardsHtml}${cardsHtml}
            </div>
          </div>
        `;
      })
      .join("");
  }

  // Write Your Review Interaction
  const toggleReviewBtn = document.getElementById("toggleReviewFormBtn");
  const writeReviewForm = document.getElementById("writeReviewForm");
  const reviewThanks = document.getElementById("reviewThanks");

  if (toggleReviewBtn && writeReviewForm) {
    toggleReviewBtn.addEventListener("click", () => {
      writeReviewForm.classList.toggle("hidden");
      reviewThanks.classList.add("hidden");
    });

    writeReviewForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("revName").value.trim();
      const loc = document.getElementById("revLoc").value.trim();
      const text = document.getElementById("revText").value.trim();
      if (!name || !loc || !text) return;

      const cardHtml = `
        <div class="review-card">
          <div>
            <div class="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
            <p class="review-text">"${text}"</p>
          </div>
          <div class="review-meta">
            <strong>${name}</strong>
            <span>${loc}</span>
          </div>
        </div>
      `;

      const track0 = document.getElementById("marqueeTrack0");
      if (track0) {
        track0.insertAdjacentHTML("afterbegin", cardHtml);
      }

      writeReviewForm.reset();
      writeReviewForm.classList.add("hidden");
      reviewThanks.classList.remove("hidden");
    });
  }
})();

// =========================================================
// 2. SPINY (SPINE BOT) — Cute Flying Pet, Nav, Calc & Game
// =========================================================
(function () {
  const panel = document.getElementById("spinyPanel");
  const toggleBtn = document.getElementById("spinyToggleBtn");
  const closeBtn = document.getElementById("spinyCloseBtn");
  const petBubble = document.getElementById("spinyPetBubble");
  const messagesEl = document.getElementById("spinyMessages");
  const chatForm = document.getElementById("spinyChatForm");
  const chatInput = document.getElementById("spinyInput");
  const quickActions = document.getElementById("spinyQuickActions");

  const tabs = document.querySelectorAll(".spiny-tab");
  const tabChat = document.getElementById("spinyTabChat");
  const tabCalc = document.getElementById("spinyTabCalc");
  const tabGame = document.getElementById("spinyTabGame");

  const calcProductSelect = document.getElementById("spinyCalcProduct");
  const calcUsdInput = document.getElementById("spinyCalcUsd");
  const calcQtyInput = document.getElementById("spinyCalcQty");
  const calcResultEl = document.getElementById("spinyCalcResult");
  const calcOrderBtn = document.getElementById("spinyCalcOrderBtn");

  const rpsButtons = document.querySelectorAll(".spiny-rps-btns button");
  const gameStatusEl = document.getElementById("spinyGameStatus");
  const gameScoreEl = document.getElementById("spinyGameScore");

  if (!panel || !toggleBtn) return;

  let greeted = false;
  let score = { win: 0, draw: 0, bot: 0 };

  function addMessage(text, sender = "bot") {
    const div = document.createElement("div");
    div.className = `spiny-msg ${sender}`;
    div.textContent = text;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function switchTab(tabName) {
    tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === tabName));
    tabChat.classList.toggle("hidden", tabName !== "chat");
    tabCalc.classList.toggle("hidden", tabName !== "calc");
    tabGame.classList.toggle("hidden", tabName !== "game");
    if (tabName === "calc") updateCalculator();
  }

  function openPanel() {
    panel.classList.remove("hidden");
    if (petBubble) petBubble.classList.add("hidden");
    if (!greeted) {
      greeted = true;
      addMessage(
        "Assalamualaikum boss! 👋 I'm Spiny, your cute flying AI pet. I can help you navigate, calculate total cost (+9%), chat, or play a mini-game!"
      );
    }
  }

  function closePanel() {
    panel.classList.add("hidden");
    if (petBubble) petBubble.classList.remove("hidden");
  }

  toggleBtn.addEventListener("click", () => {
    if (panel.classList.contains("hidden")) openPanel();
    else closePanel();
  });

  closeBtn.addEventListener("click", closePanel);

  tabs.forEach((t) => {
    t.addEventListener("click", () => switchTab(t.dataset.tab));
  });

  // Cycle cute floating pet bubble messages when closed
  const petPhrases = [
    "Assalamualaikum boss! 👋",
    "Need AI cost calc? 🧮",
    "Play a game with me! 🎮",
    "Ask Spiny anything! ✨"
  ];
  let phraseIdx = 0;
  setInterval(() => {
    if (panel.classList.contains("hidden") && petBubble) {
      phraseIdx = (phraseIdx + 1) % petPhrases.length;
      petBubble.textContent = petPhrases[phraseIdx];
    }
  }, 4500);

  // Built-in Cost Calculator
  function populateCalcProducts() {
    if (!calcProductSelect || !window.AI_PRODUCTS) return;
    calcProductSelect.innerHTML =
      `<option value="custom">Custom USD Amount</option>` +
      window.AI_PRODUCTS.map(
        (p) => `<option value="${p.id}">${p.name} ($${p.usd})</option>`
      ).join("");
    calcProductSelect.value = "1"; // Default ChatGPT Plus
  }

  function updateCalculator() {
    const usd = Math.max(0, parseFloat(calcUsdInput.value) || 0);
    const qty = Math.max(1, parseInt(calcQtyInput.value, 10) || 1);
    const baseTotal = usd * qty;
    const fee = baseTotal * 0.09;
    const totalUsd = baseTotal + fee;

    // Read live currency from app.js globals if available
    const curCode = typeof activeCurrency !== "undefined" ? activeCurrency : "BDT";
    const curCfg =
      typeof STORE_CONFIG !== "undefined" && STORE_CONFIG.currencies[curCode]
        ? STORE_CONFIG.currencies[curCode]
        : { symbol: "৳", rate: 122, decimals: 0 };

    const totalLocal = totalUsd * curCfg.rate;
    const formattedLocal =
      typeof formatMoney === "function"
        ? formatMoney(totalLocal, curCode)
        : `${curCfg.symbol}${Math.round(totalLocal).toLocaleString()}`;

    calcResultEl.innerHTML = `
      <div>Official Base (${qty}x): <strong>$${baseTotal.toFixed(2)}</strong></div>
      <div>Service Fee (9%): <strong>+$${fee.toFixed(2)}</strong></div>
      <div>Total in USD: <strong>$${totalUsd.toFixed(2)}</strong></div>
      <div style="margin-top:4px; font-size:14px; color:#ef412d;">
        Total Payable (${curCode}): <strong>${formattedLocal}</strong>
      </div>
    `;
  }

  if (calcProductSelect) {
    populateCalcProducts();
    calcProductSelect.addEventListener("change", () => {
      const val = calcProductSelect.value;
      if (val !== "custom" && window.AI_PRODUCTS) {
        const prod = window.AI_PRODUCTS.find((p) => p.id === Number(val));
        if (prod) calcUsdInput.value = prod.usd;
      }
      updateCalculator();
    });
    calcUsdInput.addEventListener("input", () => {
      calcProductSelect.value = "custom";
      updateCalculator();
    });
    calcQtyInput.addEventListener("input", updateCalculator);
    updateCalculator();
  }

  if (calcOrderBtn) {
    calcOrderBtn.addEventListener("click", () => {
      const selText = calcProductSelect.options[calcProductSelect.selectedIndex].text;
      const usd = parseFloat(calcUsdInput.value) || 0;
      const qty = parseInt(calcQtyInput.value, 10) || 1;
      const totalUsd = usd * qty * 1.09;
      const msg = `Assalamualaikum Manon vai! I calculated on Spiny Bot:\n*Item:* ${selText}\n*Qty/Months:* ${qty}\n*Total (+9%):* $${totalUsd.toFixed(2)} USD\nPlease help me activate this.`;
      window.open(`https://wa.me/8801741955718?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    });
  }

  // Quick Action Buttons
  quickActions.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const action = btn.dataset.action;

    if (action === "nav-catalog") {
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
      addMessage("Zooming to the 100 Official AI Tools catalog! 🚀");
    } else if (action === "nav-how") {
      document.getElementById("how-it-works").scrollIntoView({ behavior: "smooth" });
      addMessage("Scrolled to How It Works! 3 simple steps to get started.");
    } else if (action === "nav-reviews") {
      document.getElementById("reviews").scrollIntoView({ behavior: "smooth" });
      addMessage("Check out our 30+ 5-star Bangladeshi client reviews! ⭐");
    } else if (action === "about") {
      addMessage(
        "I'm Spiny, your flying AI pet! Built by Manon Khan (SpineCreatives) to help Bangladeshis get 100% official AI subscriptions at Official Price + 9% via bKash, Nagad, or Card."
      );
    } else if (action === "open-calc") {
      switchTab("calc");
    }
  });

  // Chat Command & Conversation Handler
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = chatInput.value.trim();
    if (!raw) return;
    addMessage(raw, "user");
    chatInput.value = "";

    const q = raw.toLowerCase();

    if (q.includes("salam") || q.includes("assalam") || q.includes("hi") || q.includes("hello")) {
      addMessage("Walaikumassalam boss! 😊 How can Spiny help you today? You can ask me to find an AI tool, calculate costs, or play a game!");
      return;
    }

    if (q.includes("who are you") || q.includes("about you") || q.includes("spiny") || q.includes("manon")) {
      addMessage("I'm Spiny, your cute flying AI pet! I work for Manon Khan at SpineCreatives—helping creators in Bangladesh boost their power with 100% official AI tools.");
      return;
    }

    if (q.includes("game") || q.includes("play") || q.includes("fun")) {
      addMessage("Yay! Let's play Rock-Paper-Scissors! Switching to Mini Game tab 🎮");
      setTimeout(() => switchTab("game"), 500);
      return;
    }

    if (q.includes("calc") || q.includes("price") || q.includes("cost") || q.includes("fee")) {
      const numMatch = q.match(/\d+(\.\d+)?/);
      if (numMatch && calcUsdInput) {
        calcProductSelect.value = "custom";
        calcUsdInput.value = numMatch[0];
        updateCalculator();
      }
      addMessage("Opening the Total Cost Calculator (+9% fee + live rate) for you! 🧮");
      setTimeout(() => switchTab("calc"), 400);
      return;
    }

    if (q.includes("review")) {
      document.getElementById("reviews").scrollIntoView({ behavior: "smooth" });
      addMessage("Scrolling to our Bangladeshi client reviews! ★★★★★");
      return;
    }

    // Search catalog from chat
    const searchKeyword = q.replace(/^(find|search|show|open|buy)\s+/i, "").trim();
    const searchBox = document.getElementById("searchInput");
    if (searchBox && searchKeyword.length >= 2) {
      searchBox.value = searchKeyword;
      searchBox.dispatchEvent(new Event("input"));
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
      addMessage(`Filtered the catalog for "${searchKeyword}" and scrolled there! ✨`);
      return;
    }

    addMessage("Got it boss! Try 'find claude', 'calc 20', 'play game', or use the quick buttons below.");
  });

  // Mini Game: Rock-Paper-Scissors
  rpsButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const userMove = btn.dataset.rps;
      const moves = ["Rock", "Paper", "Scissors"];
      const botMove = moves[Math.floor(Math.random() * 3)];

      let outcome = "";
      if (userMove === botMove) {
        score.draw++;
        outcome = `Draw! Spiny also picked ${botMove}. 🤝`;
      } else if (
        (userMove === "Rock" && botMove === "Scissors") ||
        (userMove === "Paper" && botMove === "Rock") ||
        (userMove === "Scissors" && botMove === "Paper")
      ) {
        score.win++;
        outcome = `You win boss! ${userMove} beats ${botMove}! 🎉`;
      } else {
        score.bot++;
        outcome = `Spiny wins! ${botMove} beats ${userMove}! 🤖✨`;
      }

      gameStatusEl.textContent = outcome;
      gameScoreEl.textContent = `Wins: ${score.win} • Draws: ${score.draw} • Spiny: ${score.bot}`;
    });
  });
})();
