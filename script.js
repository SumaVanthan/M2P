const questions = [
  {
    id: "money",
    title: "Where does the money actually sit?",
    summary: "The bank holds the real money. Employee balances are ledger entries, not separate bank accounts.",
    singleLine: "Money is pooled at Cornerstone in the Program General Account, then mirrored as controlled balances inside M2P's ledger.",
    bullets: [
      "The corporate funds the program from its current account.",
      "Cornerstone holds the Program General Account and owns the float.",
      "M2P tracks corporate and employee balances inside the card management system.",
      "Employees do not get separate bank accounts."
    ],
    cards: [
      ["Real account", "Program General Account at Cornerstone Bank"],
      ["Virtual balances", "Corporate pool, optional sub-pools, and employee wallets"],
      ["Why users care", "It keeps fund custody with the bank while still enabling instant allocation"]
    ]
  },
  {
    id: "spend",
    title: "How does an employee actually spend?",
    summary: "Budget is loaded into the employee wallet, the card is used, and the switch checks policy before approving.",
    singleLine: "A transaction only goes through if the wallet has available balance and the spend matches the allowed rules.",
    bullets: [
      "Corporate admin allocates money into employee wallets.",
      "Employee uses the card on POS, online, or card-linked UPI.",
      "M2P's switch evaluates balance, category, channel, and limits in real time.",
      "Approved transactions place a hold first, then settle later against the bank-held float."
    ],
    cards: [
      ["Speed target", "Decision in under 300 milliseconds"],
      ["Channel logic", "POS, e-commerce, and UPI can share the same rules"],
      ["Overspend prevention", "Holds reduce available balance immediately"]
    ]
  },
  {
    id: "misuse",
    title: "What stops misuse or policy breaches?",
    summary: "Fixed bank rules, admin-set limits, and automatic system checks all work together before approval.",
    singleLine: "The control model is layered: some rules are fixed by the program, some are set by the corporate, and some are always enforced by the system.",
    bullets: [
      "Bank and M2P can block categories such as cash withdrawal or liquor.",
      "Corporate admins can set spend limits and allowed channels.",
      "The system always checks available balance and active holds.",
      "Velocity controls limit repeated or suspicious usage patterns."
    ],
    cards: [
      ["Hard guardrails", "Program-wide MCC and channel restrictions"],
      ["Flexible guardrails", "Per-card spend limits and channel toggles"],
      ["Always-on checks", "Balance, status, and transaction velocity"]
    ]
  },
  {
    id: "atm",
    title: "Why is ATM not in the pilot?",
    summary: "Because it adds compliance delay to the whole program for one edge-case need.",
    singleLine: "Deferring ATM keeps the pilot on schedule and avoids making all three pilot clients wait for a heavier regulatory review.",
    bullets: [
      "ATM cash-out changes the regulatory posture and review effort.",
      "That delay can push launch from roughly 12 weeks to much longer.",
      "The pilot still has practical cash alternatives for field teams.",
      "The brief recommends starting RBI engagement for ATM in parallel for Phase 2."
    ],
    cards: [
      ["Recommended choice", "Defer ATM to Phase 2"],
      ["Pilot benefit", "Keep the launch path clean and on time"],
      ["Fallback options", "PoS cash-back and team lead cash float"]
    ]
  }
];

const moneyMap = [
  {
    label: "1. Funding source",
    title: "Corporate current account",
    copy: "The corporate starts here. This is outside the prepaid structure."
  },
  {
    label: "2. Bank-held money",
    title: "Program General Account",
    copy: "Cornerstone holds the pooled float here."
  },
  {
    label: "3. Virtual budget",
    title: "Corporate pool ledger",
    copy: "M2P mirrors the corporate's funded balance inside the system."
  },
  {
    label: "4. Optional split",
    title: "Sub-pools",
    copy: "Teams or cost centres can receive their own allocations."
  },
  {
    label: "5. Spendable balance",
    title: "Employee wallet",
    copy: "This is what the card actually spends against."
  }
];

const flowSteps = [
  {
    id: "load",
    title: "Load",
    summary: "Corporate sends money into the bank-held program account.",
    explanation: "This is the main bank movement. Once Cornerstone confirms the credit, M2P updates the corporate ledger balance so the budget is visible for allocation.",
    details: [
      ["Movement type", "Bank transfer"],
      ["Owner", "Corporate and Cornerstone"],
      ["User takeaway", "Real money enters the program here"]
    ]
  },
  {
    id: "allocate",
    title: "Allocate",
    summary: "Admin pushes budget from the pool into wallets.",
    explanation: "This is not another bank transfer. It is a ledger move inside the system, which is why the balance becomes available immediately.",
    details: [
      ["Movement type", "Internal ledger movement"],
      ["Owner", "Corporate admin"],
      ["User takeaway", "Money becomes spendable without waiting for settlement"]
    ]
  },
  {
    id: "authorize",
    title: "Authorize",
    summary: "The switch decides whether the transaction is allowed.",
    explanation: "Card status, available balance, merchant type, channel, and limits are checked in sequence. If the transaction passes, a hold is placed on the employee wallet.",
    details: [
      ["Movement type", "Real-time decision"],
      ["Owner", "M2P control engine"],
      ["User takeaway", "Policy is enforced before money leaves the system"]
    ]
  },
  {
    id: "settle",
    title: "Settle",
    summary: "Networks settle against the issuer-side float.",
    explanation: "Later, the card network settles with Cornerstone. M2P reconciles the settlement files with the internal ledger so the program remains balanced.",
    details: [
      ["Movement type", "Network settlement"],
      ["Owner", "Cornerstone with M2P reconciliation"],
      ["User takeaway", "Settlement hits the bank float, not a separate employee bank account"]
    ]
  },
  {
    id: "recall",
    title: "Recall",
    summary: "Unused available balance can be swept back.",
    explanation: "At month-end or by policy, available balance can move from employee wallets back to the pool and then to the corporate current account. Pending holds must stay excluded.",
    details: [
      ["Movement type", "Ledger sweep plus return transfer"],
      ["Owner", "Corporate admin and program ops"],
      ["User takeaway", "Only available balance should be recalled"]
    ]
  }
];

const roles = [
  {
    id: "bank",
    title: "Cornerstone Bank",
    summary: "The bank is the issuer and float owner.",
    description: "Cornerstone holds the license, the pooled money, and the network settlement responsibility. That keeps regulatory ownership with the bank rather than the processor.",
    cards: [
      ["Owns", "Program General Account and issuer settlement"],
      ["Controls", "Program policy perimeter and bank-level restrictions"],
      ["Why it matters", "The deposits metric stays with the bank"]
    ]
  },
  {
    id: "m2p",
    title: "M2P Fintech",
    summary: "M2P runs the operational engine.",
    description: "M2P provides the CMS, switch, controls, reporting surfaces, and corporate admin portal. It makes the bank-issued program usable day to day.",
    cards: [
      ["Owns", "Switch, CMS, controls, and dashboards"],
      ["Controls", "Real-time authorization logic and ledger state"],
      ["Why it matters", "It turns policy into a working product"]
    ]
  },
  {
    id: "corporate",
    title: "Corporate Client",
    summary: "The corporate funds and configures the spend.",
    description: "The client prefunds the program, allocates budget, and sets limits for employees inside the allowed guardrails.",
    cards: [
      ["Owns", "The spending budget"],
      ["Controls", "Limits, allocation, and permitted channels within bounds"],
      ["Why it matters", "The corporate can control expense usage without managing cards manually"]
    ]
  },
  {
    id: "employee",
    title: "Employee",
    summary: "The employee only sees the spendable balance.",
    description: "Employees receive a physical and virtual card linked to one full-KYC wallet. They spend against the balance assigned to them, not against a bank account of their own.",
    cards: [
      ["Owns", "The right to use the assigned wallet balance"],
      ["Controls", "Very little; policy is largely central"],
      ["Why it matters", "The user experience stays simple while controls remain strict"]
    ]
  }
];

const guardrails = [
  {
    css: "bank",
    title: "Fixed by the bank and program",
    copy: "These rules create the outer fence. The corporate cannot loosen them.",
    bullets: [
      "Program-wide MCC blocks",
      "Channel permissions at the BIN level",
      "ATM can stay off by default",
      "High-risk categories can be permanently blocked"
    ]
  },
  {
    css: "admin",
    title: "Set by the corporate admin",
    copy: "These are the day-to-day policy choices a client can make inside the approved perimeter.",
    bullets: [
      "Per-transaction limits",
      "Daily, weekly, and monthly caps",
      "Which channels are enabled for a card",
      "How budget is allocated to people or teams"
    ]
  },
  {
    css: "system",
    title: "Always enforced by the system",
    copy: "These checks happen automatically on every authorization attempt.",
    bullets: [
      "Available balance after active holds",
      "Card status check",
      "Velocity controls",
      "Immediate approve or decline response"
    ]
  }
];

const safeguards = [
  {
    id: "credentials",
    title: "Registration is controlled",
    summary: "Employees should not freely self-link cards into any UPI app they choose.",
    description: "The answer in the brief is to keep card registration inside a controlled bank or admin-led flow. That reduces casual misuse and keeps credential exposure tighter.",
    cards: [
      ["Plain answer", "Linking the card is not meant to be a free-for-all"],
      ["Control effect", "Registration is gated by controlled credential flow"],
      ["User value", "Better fraud posture from day one"]
    ]
  },
  {
    id: "whitelist",
    title: "UPI routing is whitelisted",
    summary: "Only approved app surfaces or VPAs should be allowed for card-linked UPI.",
    description: "The recommended pattern is to allow card-linked UPI only through the bank-branded or approved co-branded experience and reject everything else.",
    cards: [
      ["Plain answer", "Not every app route is accepted"],
      ["Control effect", "The network path is narrowed to approved handles"],
      ["User value", "Lower chance of uncontrolled consumer-app usage"]
    ]
  },
  {
    id: "parity",
    title: "UPI still follows card rules",
    summary: "UPI is not a bypass around expense policy.",
    description: "Even if a UPI payment is initiated, the same spend engine still checks balance, merchant rules, channel permissions, and transaction limits.",
    cards: [
      ["Plain answer", "A UPI payment still has to obey the same policy envelope"],
      ["Control effect", "Shared checks across card and UPI"],
      ["User value", "One consistent control model instead of separate loopholes"]
    ]
  }
];

const decisionOrder = [
  "Card status",
  "Available balance",
  "Merchant category",
  "Channel permission",
  "Velocity and spend limits"
];

const declines = [
  { code: "51", title: "Insufficient funds", copy: "The wallet does not have enough available balance." },
  { code: "57", title: "MCC not allowed", copy: "The merchant category is outside policy." },
  { code: "62", title: "Restricted channel", copy: "The card or channel is not enabled for this usage." },
  { code: "61", title: "Spend limit hit", copy: "The configured limit has already been reached." }
];

const risks = [
  {
    id: "recall",
    title: "Month-end recall can over-sweep",
    summary: "If pending authorizations are ignored, the bank float can be left short.",
    description: "The dangerous version of recall is sweeping the full ledger balance while late transactions are still sitting as pending authorizations. When settlement arrives later, the money backing those approvals is gone.",
    cards: [
      ["What breaks", "The Program General Account can face a shortfall"],
      ["Business impact", "Manual top-up chase and possible employee declines next month"],
      ["What fixes it", "Sweep only available balance and keep a real-time hold ledger"]
    ]
  },
  {
    id: "mcc",
    title: "MCC data can be imperfect",
    summary: "A client may expect a block that the network classification does not support cleanly.",
    description: "Some merchants appear under broad or inconsistent categories. That means a transaction can pass the MCC rule even when the client thinks the merchant should have been blocked.",
    cards: [
      ["What breaks", "Policy confidence and audit comfort"],
      ["Business impact", "Restricted spend can slip through"],
      ["What fixes it", "Add merchant-level blacklists and review top merchants regularly"]
    ]
  },
  {
    id: "dispute",
    title: "Card-linked UPI can create duplicate disputes",
    summary: "The same transaction can enter both UPI dispute handling and card chargeback handling.",
    description: "Without deduplication, one card-linked UPI transaction can be opened in two dispute systems and accidentally credited twice.",
    cards: [
      ["What breaks", "Dispute handling integrity"],
      ["Business impact", "Float leakage and regulatory exposure"],
      ["What fixes it", "Lock one dispute path when the other is opened"]
    ]
  }
];

const options = [
  {
    title: "Include ATM in the pilot",
    summary: "Adds compliance drag to everyone for one edge-case requirement."
  },
  {
    title: "Defer ATM to Phase 2",
    summary: "Keep launch on schedule and prepare the regulatory path in parallel.",
    recommended: true
  },
  {
    title: "Exclude ATM permanently",
    summary: "Simpler now, but weaker for long-term field-ops use cases."
  }
];

const workarounds = [
  {
    title: "PoS cash-back on full-KYC cards",
    copy: "Use regulated PoS cash-back as a pilot-safe substitute for ATM cash access."
  },
  {
    title: "Team lead petty-cash float",
    copy: "Load selected team leads with a slightly larger balance so controlled cash can be distributed operationally."
  }
];

const questionNav = document.querySelector("#question-nav");
const questionPanel = document.querySelector("#question-panel");
const moneyMapContainer = document.querySelector("#money-map");
const flowNav = document.querySelector("#flow-nav");
const flowPanel = document.querySelector("#flow-panel");
const roleSwitcher = document.querySelector("#role-switcher");
const rolePanel = document.querySelector("#role-panel");
const guardrailGrid = document.querySelector("#guardrail-grid");
const safeguardSelector = document.querySelector("#safeguard-selector");
const safeguardPanel = document.querySelector("#safeguard-panel");
const decisionLine = document.querySelector("#decision-line");
const declineGrid = document.querySelector("#decline-grid");
const riskSwitcher = document.querySelector("#risk-switcher");
const riskPanel = document.querySelector("#risk-panel");
const optionGrid = document.querySelector("#option-grid");
const recommendationCopy = document.querySelector("#recommendation-copy");
const workaroundList = document.querySelector("#workaround-list");
const jumpToDecision = document.querySelector("#jump-to-decision");
let revealObserver;

function setActive(container, selector, activeId) {
  container.querySelectorAll(selector).forEach((element) => {
    element.classList.toggle("is-active", element.dataset.id === activeId);
  });
}

function renderPanel(target, eyebrow, item) {
  target.innerHTML = `
    <p class="eyebrow">${eyebrow}</p>
    <h3 class="panel-title">${item.title}</h3>
    <p class="panel-summary">${item.summary || item.description}</p>
    <div class="single-line">
      <strong>In one sentence</strong>
      <div>${item.singleLine || item.description}</div>
    </div>
    ${item.bullets ? `<ul class="bullet-list">${item.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}</ul>` : ""}
    <div class="info-grid">
      ${item.cards
        .map(
          ([label, value]) => `
            <article>
              <strong>${label}</strong>
              <div>${value}</div>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

function initRevealAnimations() {
  const targets = document.querySelectorAll(
    ".section, .map-node, .surface-card, .answer-panel, .story-panel, .guardrail-card, .decision-order-card, .recommendation-card, .question-chip, .step-item, .role-pill, .safeguard-pill, .risk-pill, .option-card"
  );

  if (revealObserver) {
    revealObserver.disconnect();
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  targets.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.transitionDelay = `${Math.min((index % 6) * 60, 240)}ms`;
    if (prefersReducedMotion) {
      element.classList.add("is-visible");
    }
  });

  if (prefersReducedMotion) {
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -30px 0px" }
  );

  targets.forEach((element) => revealObserver.observe(element));
}

function renderQuestions() {
  questionNav.innerHTML = questions
    .map(
      (item) => `
        <button type="button" class="question-chip" data-id="${item.id}">
          <strong>${item.title}</strong>
          <span>${item.summary}</span>
        </button>
      `
    )
    .join("");

  const showQuestion = (id) => {
    const item = questions.find((question) => question.id === id);
    setActive(questionNav, ".question-chip", id);
    renderPanel(questionPanel, "Quick answer", item);
  };

  questionNav.addEventListener("click", (event) => {
    const button = event.target.closest("[data-id]");
    if (!button) {
      return;
    }
    showQuestion(button.dataset.id);
  });

  showQuestion(questions[0].id);
}

function renderMoneyMap() {
  moneyMapContainer.innerHTML = moneyMap
    .map(
      (item) => `
        <article class="map-node">
          <div class="map-label">${item.label}</div>
          <h3>${item.title}</h3>
          <p>${item.copy}</p>
        </article>
      `
    )
    .join("");
}

function renderFlow() {
  flowNav.innerHTML = flowSteps
    .map(
      (item) => `
        <button type="button" class="step-item" data-id="${item.id}">
          <strong>${item.title}</strong>
          <span>${item.summary}</span>
        </button>
      `
    )
    .join("");

  const showFlow = (id) => {
    const item = flowSteps.find((step) => step.id === id);
    setActive(flowNav, ".step-item", id);
    flowPanel.innerHTML = `
      <p class="eyebrow">Journey step</p>
      <h3 class="panel-title">${item.title}</h3>
      <p class="panel-summary">${item.summary}</p>
      <div class="single-line">
        <strong>Why this step matters</strong>
        <div>${item.explanation}</div>
      </div>
      <div class="info-grid">
        ${item.details
          .map(
            ([label, value]) => `
              <article>
                <strong>${label}</strong>
                <div>${value}</div>
              </article>
            `
          )
          .join("")}
      </div>
    `;
  };

  flowNav.addEventListener("click", (event) => {
    const button = event.target.closest("[data-id]");
    if (!button) {
      return;
    }
    showFlow(button.dataset.id);
  });

  showFlow(flowSteps[0].id);
}

function renderRoles() {
  roleSwitcher.innerHTML = roles
    .map(
      (item) => `
        <button type="button" class="role-pill" data-id="${item.id}">
          <strong>${item.title}</strong>
          <span>${item.summary}</span>
        </button>
      `
    )
    .join("");

  const showRole = (id) => {
    const item = roles.find((role) => role.id === id);
    setActive(roleSwitcher, ".role-pill", id);
    rolePanel.innerHTML = `
      <p class="eyebrow">Stakeholder view</p>
      <h3 class="panel-title">${item.title}</h3>
      <p class="panel-summary">${item.summary}</p>
      <div class="single-line">
        <strong>What this role really does</strong>
        <div>${item.description}</div>
      </div>
      <div class="info-grid">
        ${item.cards
          .map(
            ([label, value]) => `
              <article>
                <strong>${label}</strong>
                <div>${value}</div>
              </article>
            `
          )
          .join("")}
      </div>
    `;
  };

  roleSwitcher.addEventListener("click", (event) => {
    const button = event.target.closest("[data-id]");
    if (!button) {
      return;
    }
    showRole(button.dataset.id);
  });

  showRole(roles[0].id);
}

function renderGuardrails() {
  guardrailGrid.innerHTML = guardrails
    .map(
      (item) => `
        <article class="guardrail-card">
          <span class="pill ${item.css}">${item.title}</span>
          <p>${item.copy}</p>
          <ul>
            ${item.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
          </ul>
        </article>
      `
    )
    .join("");

  safeguardSelector.innerHTML = safeguards
    .map(
      (item) => `
        <button type="button" class="safeguard-pill" data-id="${item.id}">
          <strong>${item.title}</strong>
          <span>${item.summary}</span>
        </button>
      `
    )
    .join("");

  const showSafeguard = (id) => {
    const item = safeguards.find((safeguard) => safeguard.id === id);
    setActive(safeguardSelector, ".safeguard-pill", id);
    safeguardPanel.innerHTML = `
      <p class="eyebrow">Fraud answer</p>
      <h3 class="panel-title">${item.title}</h3>
      <p class="panel-summary">${item.summary}</p>
      <div class="single-line">
        <strong>What the user should hear</strong>
        <div>${item.description}</div>
      </div>
      <div class="info-grid">
        ${item.cards
          .map(
            ([label, value]) => `
              <article>
                <strong>${label}</strong>
                <div>${value}</div>
              </article>
            `
          )
          .join("")}
      </div>
    `;
  };

  safeguardSelector.addEventListener("click", (event) => {
    const button = event.target.closest("[data-id]");
    if (!button) {
      return;
    }
    showSafeguard(button.dataset.id);
  });

  decisionLine.innerHTML = decisionOrder
    .map((item, index) => `<div class="decision-token">${index + 1}. ${item}</div>`)
    .join("");

  declineGrid.innerHTML = declines
    .map(
      (item) => `
        <article class="decline-card">
          <strong>${item.code} - ${item.title}</strong>
          <div>${item.copy}</div>
        </article>
      `
    )
    .join("");

  showSafeguard(safeguards[0].id);
}

function renderRisksAndDecision() {
  riskSwitcher.innerHTML = risks
    .map(
      (item) => `
        <button type="button" class="risk-pill" data-id="${item.id}">
          <strong>${item.title}</strong>
          <span>${item.summary}</span>
        </button>
      `
    )
    .join("");

  const showRisk = (id) => {
    const item = risks.find((risk) => risk.id === id);
    setActive(riskSwitcher, ".risk-pill", id);
    riskPanel.innerHTML = `
      <p class="eyebrow">Launch risk</p>
      <h3 class="panel-title">${item.title}</h3>
      <p class="panel-summary">${item.summary}</p>
      <div class="single-line">
        <strong>Why this matters now</strong>
        <div>${item.description}</div>
      </div>
      <div class="info-grid">
        ${item.cards
          .map(
            ([label, value]) => `
              <article>
                <strong>${label}</strong>
                <div>${value}</div>
              </article>
            `
          )
          .join("")}
      </div>
    `;
  };

  riskSwitcher.addEventListener("click", (event) => {
    const button = event.target.closest("[data-id]");
    if (!button) {
      return;
    }
    showRisk(button.dataset.id);
  });

  optionGrid.innerHTML = options
    .map(
      (item) => `
        <article class="option-card ${item.recommended ? "recommended is-active" : ""}">
          <strong>${item.title}</strong>
          <span>${item.summary}</span>
        </article>
      `
    )
    .join("");

  recommendationCopy.textContent =
    "Defer ATM from the pilot. It keeps the first launch focused on the core expense-management value, avoids delaying every pilot client for one edge case, and still leaves a clear Phase 2 path if compliance work starts early.";

  workaroundList.innerHTML = workarounds
    .map(
      (item) => `
        <article class="workaround-card">
          <h4>${item.title}</h4>
          <p>${item.copy}</p>
        </article>
      `
    )
    .join("");

  showRisk(risks[0].id);
}

jumpToDecision.addEventListener("click", () => {
  document.querySelector("#decision-room").scrollIntoView({ behavior: "smooth", block: "start" });
});

renderQuestions();
renderMoneyMap();
renderFlow();
renderRoles();
renderGuardrails();
renderRisksAndDecision();
initRevealAnimations();
