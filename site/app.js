/* Shared behaviour for inner pages. State lives in the URL and in browser storage. */
(function () {
  const D = window.LAWSEAL, F = D.format;
  const params = new URLSearchParams(location.search);
  const store = {
    get(key, fallback) { try { return JSON.parse(sessionStorage.getItem("lawseal." + key)) ?? fallback; } catch (e) { return fallback; } },
    set(key, value) { try { sessionStorage.setItem("lawseal." + key, JSON.stringify(value)); } catch (e) { /* storage blocked: the page still works */ } }
  };
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const lawyer = id => D.lawyers.find(l => l.id === id) || D.lawyers[0];
  const service = id => D.services.find(s => s.id === id) || D.services.find(s => s.id === "tax-return");
  const R = D.pricingRules;
  const option = (s, answers) => s.options ? s.options.find(o => o.id === (answers && (answers.tier || answers.income))) || s.options[0] : null;
  /* What is paid now: the tier fee, or the review fee for a quoted service */
  const price = (s, answers) => s.options ? option(s, answers).price : s.pricing === "review" ? R.reviewFee : s.price;
  const isReview = (s, answers) => s.pricing === "review" || !!(s.options && option(s, answers).review);
  const priceLabel = s => s.pricing === "review" ? "Review " + F.bdt(R.reviewFee) : (s.pricing === "tiered" ? "From " : "") + F.bdt(s.price);
  /* One plain sentence on whether and how the fee can change, shown wherever the price is */
  const priceRule = s => s.pricing === "review"
    ? `A lawyer reads your papers for ${F.bdt(R.reviewFee)} and sends a written quote within ${R.quoteHours} hours. Most quotes start at ${F.bdt(s.price)}. If you go ahead within ${R.quoteDays} days, the ${F.bdt(R.reviewFee)} comes off the fee.`
    : s.pricing === "tiered"
      ? `The fee depends on ${s.tierBy}. You choose it when you order. If your papers show a different one, we ask before the fee changes, and you can cancel for a full refund of our fee.`
      : "Fixed fee. It does not change after you pay.";
  const orderRef = s => "LS-D" + (2300 + D.services.indexOf(s) * 11);
  const extra = s => s.gov ? s.gov + ". Paid at cost, with the government receipt" : s.govNone || "None";
  /* Lower-case the first letter only for an ordinary word, so RJSC stays RJSC */
  const lc = t => /^[A-Z][a-z]/.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t;
  const paidAtCost = s => s.gov ? ` Paid separately, at cost: ${lc(s.gov)}.` : s.govNone ? ` ${s.govNone}.` : "";
  const avatar = (l, eager) => `<span class="avatar ${l.checked ? "ok" : "no"}" aria-hidden="true"><span class="avatar-clip"><img src="${l.photo}" alt="" width="720" height="720"${eager ? "" : ' loading="lazy"'}></span></span>`;
  const badge = l => l.checked ? `<span class="seal-badge">${D.kinds[l.kind].checked}</span>` : '<span class="seal-badge unchecked">Enrolment not yet checked</span>';
  const areas = l => l.areas.map(a => F.area(a).name).join(", ");
  const days = n => n + " day" + (n > 1 ? "s" : "");

  /* Slip beside every paying action */
  const ticket = (el, { ref, rows, total, action = "", note = "" }) => {
    el.innerHTML = `<h2><span>Your slip</span><span>${esc(ref)}</span></h2>
      <dl>${rows.map(r => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join("")}</dl>
      <div class="total"><span>Total</span><span>${F.bdt(total)}</span></div>${action}${note ? `<p class="small">${note}</p>` : ""}`;
  };

  /* Form errors: message under the field, focus on the first one */
  const setError = (input, message) => {
    const field = input.closest(".field");
    let el = field.querySelector(".error-text");
    if (!message) { input.removeAttribute("aria-invalid"); input.removeAttribute("aria-describedby"); if (el) el.remove(); return true; }
    if (!el) { el = document.createElement("p"); el.className = "error-text"; el.id = input.id + "-err"; field.appendChild(el); }
    el.textContent = message; input.setAttribute("aria-invalid", "true"); input.setAttribute("aria-describedby", el.id);
    return false;
  };
  const validate = rules => {
    let first = null;
    rules.forEach(([input, test, message]) => {
      const ok = test(input.value.trim());
      setError(input, ok ? "" : message);
      if (!ok && !first) first = input;
    });
    if (first) first.focus();
    return !first;
  };
  const isPhone = v => /^(\+?88)?01[3-9]\d{8}$/.test(v.replace(/[\s-]/g, ""));

  /*
   * Payment: two paths. A wallet (bKash or Nagad) is completed in its own app, then the buyer returns
   * with a transaction ID that is checked before anything is confirmed. Cards are
   * entered on the gateway's own page, never on this site.
   */
  const payment = (el, { total, ref }) => {
    /* Nobody is asked to send money before the order can be tied to an account */
    if (!store.get("user", null)) {
      el.innerHTML = `<h2>Pay ${F.bdt(total)}</h2><p>Sign in first. You get the bKash, Nagad and card options next, and nothing you filled in is lost. Do not send money yet.</p>`;
      return { valid: () => true, submit: (button, done) => done(true) };
    }
    el.innerHTML = `
      <h2>Pay ${F.bdt(total)}</h2>
      <label class="method"><input type="radio" name="method" value="bkash" checked><span><strong>bKash</strong><span class="small">Pay in your bKash app, then enter the transaction ID here.</span></span><img class="pay-logo" src="images/pay/bkash.svg" alt="" width="70" height="32"></label>
      <label class="method"><input type="radio" name="method" value="nagad"><span><strong>Nagad</strong><span class="small">Pay in your Nagad app, then enter the transaction ID here.</span></span><img class="pay-logo tile" src="images/pay/nagad.webp" alt="" width="40" height="40"></label>
      <label class="method with-cards"><input type="radio" name="method" value="card"><span><strong>Debit or credit card</strong><span class="small">You continue to the card gateway and come back here.</span></span><span class="card-brands" role="img" aria-label="Visa, Mastercard and American Express"><span class="card-brand visa"><img src="images/pay/visa.svg" alt=""></span><span class="card-brand mastercard"><img src="images/pay/mastercard.svg" alt=""></span><span class="card-brand amex"><img src="images/pay/amex.svg" alt=""></span></span></label>
      <div class="group" id="wallet-steps">
        <ol class="how-pay">
          <li>Open your <span data-wallet>bKash</span> app and choose Payment.</li>
          <li>Pick the merchant Lawseal and enter ${F.bdt(total)}.</li>
          <li>Use <span class="mono">${esc(ref)}</span> as the reference and confirm with your PIN.</li>
          <li>Copy the transaction ID from the <span data-wallet>bKash</span> message.</li>
        </ol>
        <div class="two-up">
          <div class="field"><label for="pay-phone"><span data-wallet>bKash</span> number you paid from</label><input class="input" id="pay-phone" inputmode="numeric" autocomplete="tel" placeholder="01XXXXXXXXX"></div>
          <div class="field"><label for="pay-trx">Transaction ID</label><input class="input mono" id="pay-trx" autocapitalize="characters" autocomplete="off" maxlength="10"><span class="hint">8 to 10 letters and numbers</span></div>
        </div>
      </div>`;
    const steps = el.querySelector("#wallet-steps");
    el.addEventListener("change", e => {
      if (e.target.name !== "method") return;
      const card = e.target.value === "card";
      steps.hidden = card;
      if (!card) el.querySelectorAll("[data-wallet]").forEach(n => { n.textContent = wallet(); });
    });
    const method = () => el.querySelector('input[name="method"]:checked').value;
    const wallet = () => (method() === "nagad" ? "Nagad" : "bKash");
    return {
      valid() {
        if (method() === "card") return true;
        const phone = el.querySelector("#pay-phone"), trx = el.querySelector("#pay-trx");
        return validate([
          [phone, isPhone, "Enter the 11-digit number you paid from."],
          [trx, v => /^[A-Za-z0-9]{8,10}$/.test(v), "The transaction ID has 8 to 10 letters and numbers."]
        ]);
      },
      /* Checking takes a moment. A transaction ID starting with X is one the wallet cannot find; one starting with P has no answer yet. */
      submit(button, done) {
        const label = button.textContent;
        button.disabled = true;
        button.textContent = method() === "card" ? "Opening card gateway…" : "Checking your payment…";
        setTimeout(() => {
          button.disabled = false; button.textContent = label;
          const trx = el.querySelector("#pay-trx").value.trim();
          const paidByWallet = method() !== "card";
          done(paidByWallet && /^x/i.test(trx) ? false : paidByWallet && /^p/i.test(trx) ? "pending" : true);
        }, 900);
      }
    };
  };

  const failedMessage = total => `<div class="alert" role="alert" tabindex="-1"><strong>We could not confirm that payment</strong>
    <p>We found no wallet payment with that transaction ID for ${F.bdt(total)}. Check the ID in your payment message and try again. If money has left your account, do not pay twice. <a href="call-back.html">Ask us to check it</a>.</p></div>`;

  const signedIn = () => store.get("user", null);

  /* Header shows the account once someone is signed in */
  if (signedIn()) {
    const link = document.querySelector('.nav-end a[href="sign-in.html"]');
    if (link) { link.href = "account.html"; link.textContent = "My account"; }
  }

  /* Succession court fee: none up to 20,000, 1% up to 1 lakh, 2% above (Court-fees Act 1870, Schedule I, as amended 2010) */
  const courtFee = amount => amount <= 20000 ? 0 : Math.round(amount * (amount <= 100000 ? 0.01 : 0.02));

  window.LS = { D, F, R, params, store, esc, lawyer, service, option, price, isReview, priceLabel, priceRule, courtFee, lc, paidAtCost, orderRef, extra, avatar, badge, areas, days, ticket, setError, validate, isPhone, payment, failedMessage, signedIn };
})();
