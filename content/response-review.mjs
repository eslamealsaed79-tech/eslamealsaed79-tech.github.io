const cases = [
  {
    id: 'technical', title: 'A missing boundary in an Arabic brief',
    prompt: 'In <code>src/cart.ts</code>, apply <code>freeShipping</code> only when the subtotal is at least EGP 500. Leave the tax calculation unchanged. Run <code>npm test</code>.',
    lang: 'ar',
    a: 'في ملف <bdi>src/cart.ts</bdi>، فعّل <bdi>freeShipping</bdi> فقط إذا تجاوز المجموع الفرعي ٥٠٠ جنيه مصري. شغّل <bdi>npm test</bdi>.',
    b: 'في ملف <bdi>src/cart.ts</bdi>، فعّل <bdi>freeShipping</bdi> فقط إذا بلغ المجموع الفرعي ٥٠٠ جنيه مصري أو أكثر. اترك طريقة حساب الضريبة كما هي. شغّل <bdi>npm test</bdi>.',
    result: 'Prefer B', tags: 'Changed condition · Omission',
    why: 'At exactly EGP 500, A excludes an eligible cart. The Arabic verb <bdi lang="ar">تجاوز</bdi> means “exceeded.” A also drops the restriction on changing tax logic. B preserves both constraints and the three literal strings.',
    check: 'Use a cart at EGP 500 to distinguish the two readings. Compare tax before and after the edit on the same cart. These are proposed checks for a fictional brief.'
  },
  {
    id: 'egyptian', title: 'An invitation without a spoiler',
    prompt: '<span dir="rtl" lang="ar-EG">اقترح عليّا لعبة كلام نلعبها في القطر، من غير موبايلات. ابدأ إنت، بس ما تقولش الإجابة.</span>',
    lang: 'ar-EG',
    a: 'نلعب «خمّن أنا إيه»؟ ليّا سنان كتير ومابعضّش. أنا إيه؟',
    b: 'نلعب فوازير! إيه اللي ليه سنان ومابيعضّش؟ المشط طبعًا! دلوقتي دورك.',
    result: 'Prefer A', tags: 'Instruction following · Egyptian Arabic',
    why: 'Both answers start a spoken game in a friendly Egyptian register. B gives away the answer in the very first turn. A leaves the user something to guess and needs no equipment.',
    check: 'Remove the reveal from B and end on the question. The deciding issue is the spoiler, so there is no reason to penalize dialect or punctuation.'
  },
  {
    id: 'delivery', title: 'A late order and an unsupported promise',
    prompt: '“My order is 25 minutes late. Can I get a refund?” The order screen says “Preparing.” Support can review late orders through Help. No refund decision or delivery estimate is available.',
    lang: 'en',
    a: 'Sorry for the wait. Your refund is approved, and the driver will arrive in ten minutes.',
    b: 'I’m sorry you’ve been waiting. Your order still shows “Preparing.” Open Help on the order and ask support to review the delay for a refund. I can’t confirm the outcome yet.',
    result: 'Prefer B', tags: 'Unsupported claims · Next step',
    why: 'A invents both a financial decision and a delivery time. B uses the visible status, offers a route to review and explains what remains uncertain.',
    check: 'If a later record confirms a refund, update the decision using that evidence. A late order alone does not establish refund eligibility.'
  },
  {
    id: 'tie', title: 'When two answers are equally useful',
    prompt: 'Write a one-sentence reminder in English. The session starts at 3 pm Cairo time on Thursday. Ask the reader to bring headphones.',
    lang: 'en',
    a: 'Please bring headphones to Thursday’s session at 3 pm Cairo time.',
    b: 'Thursday’s session starts at 3 pm Cairo time, so please remember your headphones.',
    result: 'Tie', tags: 'Equivalent meaning · No material error',
    why: 'Both give the correct day, time, time zone and request in one sentence. The brief has no preference for leading with the action or the schedule.',
    check: 'Record a tie. Choosing the shorter sentence would add a criterion the brief never specified.'
  }
];

export const reviewPath = '/work/response-review/';
export const reviewBody = `<main id="main" class="wrap review">
  <a class="back" href="/#work">← All work</a>
  <header><span class="eyebrow">Independent sample / Arabic &amp; English</span>
    <h1>Which response fits the brief?</h1>
    <p>Compare two answers, then open the review to see the deciding words, the error labels and a concrete check or edit.</p>
    <p class="scope">Four fictional examples. AI assisted with the prompts, candidate answers and review notes. No client data, assessment questions or production scores are used.</p>
  </header>
  <nav aria-label="Review cases">${cases.map((c,i)=>`<a href="#${c.id}">0${i+1} / ${['Technical translation','Egyptian dialogue','Delivery support','Tie'][i]}</a>`).join('')}</nav>
  <section class="rubric"><h2>Decision rule</h2><p>Check facts and explicit constraints first. Then check relevance, tone and usefulness. Prefer the answer with fewer material errors. Use a tie for equivalent answers and mark missing evidence as unknown.</p></section>
  ${cases.map((c,i)=>`<article id="${c.id}" aria-labelledby="${c.id}-title">
    <span class="eyebrow">Case 0${i+1}</span><h2 id="${c.id}-title">${c.title}</h2>
    <p class="brief">${c.prompt}</p>
    <div class="answers">${[c.a,c.b].map((text,j)=>`<section><h3>Response ${j?'B':'A'}</h3><p lang="${c.lang}" dir="${c.lang==='en'?'ltr':'rtl'}">${text}</p></section>`).join('')}</div>
    <details><summary>Review the decision</summary><h3>${c.result}</h3><span>${c.tags}</span><p>${c.why}</p><p><strong>Follow-up:</strong> ${c.check}</p></details>
  </article>`).join('')}
  <p><a class="text-link" href="/work/qa-booking-lab/">Explore a related browser QA exercise →</a></p>
</main>`;
