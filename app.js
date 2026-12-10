const VISITS = {
  visit1: {
    id: "visit1",
    title: "Summit Ridge Family Practice (Office Visit)",
    dateOfService: "10/02/2026",
    patient: "Jordan Taylor",
    insurer: "Northstar Health Plan",
    planName: "Gold PPO (20% coinsurance)",
    coinsurancePct: 20,
    providerAccount: "SR-771604",
    claimNumber: "NS-CL-583104",
    statementDate: "10/20/2026",
    processedDate: "10/16/2026",
    dueDate: "11/19/2026",
    statusKind: "ok",
    statusLabel: "Matched: Ready to pay",
    hasMismatch: false,
    defaultLineId: "v1_ecg",
    totals: {
      billed: 920,
      discount: 520,
      allowed: 400,
      planPaid: 240,
      planPaidPosted: 240,
      deductible: 100,
      coinsurance: 60,
      eobOwed: 160,
      billOwed: 160
    },
    deductibleNote: "Applied to the ECG line, which finishes the remaining annual deductible.",
    coinsuranceNote: "20% of the allowed amount after deductible ($30 + $16 + $10 + $4).",
    lines: [
      {
        id: "v1_visit",
        billOrder: 1,
        eobOrder: 2,
        billDesc: "Established patient visit",
        eobDesc: "Office/outpatient visit, established patient",
        code: "CPT 99214",
        glossaryKey: "cpt99214",
        biller: "Summit Ridge Family Practice",
        billed: 340,
        discount: 190,
        allowed: 150,
        planPaid: 120,
        deductible: 0,
        coinsurance: 30,
        eobShare: 30,
        billShare: 30,
        status: "matched",
        statusText: "Matched",
        triageType: "clean",
        contactOffice: "Summit Ridge Family Practice Billing",
        contactPhone: "608-555-0146",
        appealWindow: "60 days from statement date"
      },
      {
        id: "v1_cmp",
        billOrder: 2,
        eobOrder: 4,
        billDesc: "Comprehensive metabolic panel",
        eobDesc: "Comprehensive chemistry panel",
        code: "CPT 80053",
        glossaryKey: "cpt80053",
        biller: "Summit Ridge Family Practice",
        billed: 260,
        discount: 180,
        allowed: 80,
        planPaid: 64,
        deductible: 0,
        coinsurance: 16,
        eobShare: 16,
        billShare: 16,
        status: "matched",
        statusText: "Matched",
        triageType: "clean",
        contactOffice: "Summit Ridge Family Practice Billing",
        contactPhone: "608-555-0146",
        appealWindow: "60 days from statement date"
      },
      {
        id: "v1_ecg",
        billOrder: 3,
        eobOrder: 1,
        billDesc: "ECG tracing",
        eobDesc: "Electrocardiogram, routine 12-lead, with interpretation and report",
        code: "CPT 93000",
        glossaryKey: "cpt93000",
        biller: "Summit Ridge Family Practice",
        billed: 275,
        discount: 125,
        allowed: 150,
        planPaid: 40,
        deductible: 100,
        coinsurance: 10,
        eobShare: 110,
        billShare: 110,
        status: "matched",
        statusText: "Matched",
        triageType: "clean",
        contactOffice: "Summit Ridge Family Practice Billing",
        contactPhone: "608-555-0146",
        appealWindow: "60 days from statement date"
      },
      {
        id: "v1_blood",
        billOrder: 4,
        eobOrder: 3,
        billDesc: "Blood draw / specimen collection",
        eobDesc: "Venous blood specimen collection",
        code: "CPT 36415",
        glossaryKey: "cpt36415",
        biller: "Summit Ridge Family Practice",
        billed: 45,
        discount: 25,
        allowed: 20,
        planPaid: 16,
        deductible: 0,
        coinsurance: 4,
        eobShare: 4,
        billShare: 4,
        status: "matched",
        statusText: "Matched",
        triageType: "clean",
        contactOffice: "Summit Ridge Family Practice Billing",
        contactPhone: "608-555-0146",
        appealWindow: "60 days from statement date"
      }
    ]
  },

  visit2: {
    id: "visit2",
    title: "Midtown General Hospital (Outpatient Knee Surgery)",
    dateOfService: "08/14/2026",
    patient: "Jordan Taylor",
    insurer: "Northstar Health Plan",
    planName: "Bronze Plan (40% coinsurance)",
    coinsurancePct: 40,
    providerAccount: "MG-884210 / MA-4410",
    claimNumber: "NS-CL-482109",
    statementDate: "09/05/2026",
    processedDate: "08/29/2026",
    dueDate: "10/05/2026",
    statusKind: "alert",
    statusLabel: "Mismatch on 1 line (+$270)",
    hasMismatch: true,
    defaultLineId: "v2_anes_doc",
    totals: {
      billed: 2600,
      discount: 1300,
      allowed: 1300,
      planPaid: 720,
      planPaidPosted: 450,
      deductible: 100,
      coinsurance: 480,
      eobOwed: 580,
      billOwed: 850
    },
    deductibleNote: "Applied to the hospital facility fee, which finishes the remaining annual deductible.",
    coinsuranceNote: "40% of the allowed amounts after deductible ($200 + $100 + $180).",
    lines: [
      {
        id: "v2_hosp",
        billOrder: 1,
        eobOrder: 2,
        billDesc: "Outpatient surgery facility fee",
        eobDesc: "Ambulatory surgical facility services, knee arthroscopy",
        code: "CPT 29881-SG",
        glossaryKey: "cpt29881",
        biller: "Midtown General Hospital",
        billed: 1200,
        discount: 600,
        allowed: 600,
        planPaid: 300,
        deductible: 100,
        coinsurance: 200,
        eobShare: 300,
        billShare: 300,
        status: "matched",
        statusText: "Matched",
        triageType: "clean",
        contactOffice: "Midtown General Hospital Billing",
        contactPhone: "901-555-0120",
        appealWindow: "60 days from statement date (by Nov 4, 2026)"
      },
      {
        id: "v2_anes_fac",
        billOrder: 2,
        eobOrder: 3,
        billDesc: "Anesthesia services (hospital supplies)",
        eobDesc: "Anesthesia facility supplies, monitoring, and recovery",
        code: "Rev Code 0370",
        glossaryKey: "rev0370",
        biller: "Midtown General Hospital",
        billed: 500,
        discount: 250,
        allowed: 250,
        planPaid: 150,
        deductible: 0,
        coinsurance: 100,
        eobShare: 100,
        billShare: 100,
        status: "split",
        statusText: "Split charge",
        splitNote: "Midtown General bills for the operating room anesthesia equipment, medications, and monitoring supplies (Rev Code 0370), while Midtown Anesthesia Associates bills separately for the anesthesiologist (CPT 01400). Seeing both lines on the same date is standard facility/physician split billing rather than a duplicate charge.",
        triageType: "split",
        contactOffice: "Midtown General Hospital Billing",
        contactPhone: "901-555-0120",
        appealWindow: "60 days from statement date (by Nov 4, 2026)"
      },
      {
        id: "v2_anes_doc",
        billOrder: 3,
        eobOrder: 1,
        billDesc: "Anesthesia physician services (Midtown Anesthesia Assoc.)",
        eobDesc: "Anesthesia for open or arthroscopic knee procedure",
        code: "CPT 01400",
        glossaryKey: "cpt01400",
        biller: "Midtown Anesthesia Associates",
        billed: 900,
        discount: 450,
        allowed: 450,
        planPaid: 270,
        deductible: 0,
        coinsurance: 180,
        eobShare: 180,
        billShare: 450,
        status: "mismatch",
        statusText: "Mismatch (+$270)",
        triageType: "mismatch",
        contactOffice: "Midtown Anesthesia Associates Billing",
        contactNote: "Call the anesthesia group directly instead of Midtown General Hospital.",
        contactPhone: "901-555-0194",
        appealWindow: "60 days from statement date (by Nov 4, 2026)"
      }
    ]
  }
};

let currentVisitId = "visit1";
let selectedLineId = VISITS.visit1.defaultLineId;
let costFilter = null;
let triageLineId = null;
let triageState = { q1: "yes", q2: "yes" };

function fmt(n) {
  return "$" + Number(n).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function fmtWhole(n) {
  return "$" + Number(n).toLocaleString("en-US");
}

function getTermInfo(key) {
  const v = VISITS[currentVisitId];
  const t = v.totals;
  const pct = v.coinsurancePct;
  const insurerPct = 100 - pct;

  const terms = {
    billed: {
      title: "Billed Amount (Amount Submitted)",
      text: "The provider's standard charge before your health plan's contracted network discount is applied. In-network patients rarely pay this figure.",
      context: `For this visit, total billed charges were ${fmt(t.billed)} before the ${fmt(t.discount)} network discount.`
    },
    adjustment: {
      title: "Contractual Adjustment / Network Discount",
      text: "The portion written off because the provider is in-network with your plan. Provider bills usually call this an insurance contractual adjustment, while EOBs call it a network discount. You do not owe this amount.",
      context: `On this claim, ${fmt(t.discount)} was written off, bringing ${fmt(t.billed)} down to ${fmt(t.allowed)}.`
    },
    allowed: {
      title: "Plan-Allowed Amount",
      text: "The negotiated in-network rate your insurer recognizes for each service. Both your share and the insurer's payment are calculated from this amount.",
      context: `${fmtWhole(t.billed)} billed minus ${fmtWhole(t.discount)} network discount equals ${fmtWhole(t.allowed)} allowed.`
    },
    planPaid: {
      title: "Plan Paid (Insurance Payment)",
      text: "The amount your insurance plan paid directly to the medical provider after subtracting your deductible and coinsurance.",
      context: `Northstar Health Plan paid ${fmt(t.planPaid)} of the ${fmt(t.allowed)} allowed amount on this claim.`
    },
    deductible: {
      title: "Deductible Applied",
      text: "The fixed dollar amount you pay out of pocket each year before your plan starts splitting costs through coinsurance.",
      context: v.deductibleNote
    },
    coinsurance: {
      title: `Coinsurance (${pct}%)`,
      text: `Your percentage share of the plan-allowed amount once your deductible is met. Under this visit's ${v.planName}, insurance pays ${insurerPct}% and you pay ${pct}%.`,
      context: v.coinsuranceNote
    },
    memberResp: {
      title: "Member Responsibility (Your Share)",
      text: "The total amount the in-network provider can charge you for the processed claim. It equals your Deductible Applied plus your Coinsurance.",
      context: `On this claim: ${fmtWhole(t.deductible)} deductible + ${fmtWhole(t.coinsurance)} coinsurance = ${fmtWhole(t.eobOwed)}.`
    },
    waterfall: {
      title: "Reading the Cost Chart",
      text: "Move left to right: start with total billed charges, subtract the in-network discount to get the plan-allowed rate, then subtract what insurance paid. The final green bar is what you owe.",
      context: "The gray discount bar is written off by contract and is not part of what you owe."
    },
    cpt99214: {
      title: "Office/Outpatient Visit (CPT 99214)",
      text: "A standard 30 to 39 minute follow-up visit with a doctor for an established patient.",
      context: "Listed as 'Established patient visit' on the provider bill."
    },
    cpt80053: {
      title: "Comprehensive Metabolic Panel (CPT 80053)",
      text: "A routine blood panel checking 14 markers including glucose, electrolytes, kidney function, and liver function.",
      context: "Listed as 'Comprehensive metabolic panel' on the bill and 'Comprehensive chemistry panel' on the EOB."
    },
    cpt93000: {
      title: "Electrocardiogram / ECG (CPT 93000)",
      text: "A short test using chest leads to record electrical heart activity, including the doctor's written reading.",
      context: "Listed as 'ECG tracing' (3rd on the bill) and as the 1st line on the EOB."
    },
    cpt36415: {
      title: "Venous Blood Specimen Collection (CPT 36415)",
      text: "The basic fee for drawing a blood sample from a vein for lab testing.",
      context: "Listed as 'Blood draw / specimen collection' on the provider bill."
    },
    cpt29881: {
      title: "Outpatient Surgery Facility Fee (CPT 29881-SG)",
      text: "Covers the hospital's operating room, nursing staff, surgical equipment, and recovery area for outpatient knee arthroscopy.",
      context: "The -SG modifier identifies this as the hospital facility charge."
    },
    rev0370: {
      title: "Hospital Anesthesia Supplies (Rev Code 0370)",
      text: "Covers the hospital-owned anesthesia machine, breathing supplies, medications, and monitoring equipment used during surgery. It does not cover the anesthesiologist's fee.",
      context: "Hospitals bill supplies under Rev Code 0370 while the physician group bills the doctor under CPT 01400."
    },
    cpt01400: {
      title: "Anesthesia Physician Services (CPT 01400)",
      text: "Covers the anesthesiologist's professional medical service administering and monitoring anesthesia during the knee procedure.",
      context: "Billed by Midtown Anesthesia Associates. The $450 bill conflicts with the $180 EOB share by $270."
    }
  };

  return terms[key] || null;
}

function loadVisit(visitId) {
  currentVisitId = visitId;
  selectedLineId = VISITS[visitId].defaultLineId;
  costFilter = null;
  closePopover();

  document.getElementById("tabVisit1").classList.toggle("active", visitId === "visit1");
  document.getElementById("tabVisit2").classList.toggle("active", visitId === "visit2");

  refreshPage();
}

function refreshPage() {
  drawHeader();
  drawAlertBanner();
  drawWaterfall();
  drawShare();
  drawTables();
  drawDetails();
}

function drawHeader() {
  const v = VISITS[currentVisitId];
  const t = v.totals;
  const badgeCls = v.statusKind === "ok" ? "badge-ok" : "badge-alert";
  const panelCls = v.hasMismatch ? "balance-panel has-issue" : "balance-panel";

  let rightHtml = "";
  if (v.hasMismatch) {
    rightHtml = `
      <div>
        <div class="balance-kicker">EOB Verified Total</div>
        <div class="balance-value" style="color:var(--green);">${fmt(t.eobOwed)}</div>
        <div class="balance-note">Provider bills request <strong style="color:var(--red);">${fmt(t.billOwed)}</strong> (+${fmt(t.billOwed - t.eobOwed)} difference)</div>
      </div>
      <button class="btn btn-alert" onclick="openTriage('v2_anes_doc')">Review mismatch</button>
    `;
  } else {
    rightHtml = `
      <div>
        <div class="balance-kicker">Verified Balance Due</div>
        <div class="balance-value">${fmt(t.eobOwed)}</div>
        <div class="balance-note">Bill matches EOB. Due by <strong>${v.dueDate}</strong>.</div>
      </div>
      <button class="btn btn-outline" onclick="openTriage('${selectedLineId}')">Check selected line</button>
    `;
  }

  document.getElementById("visitHeader").innerHTML = `
    <div>
      <div class="visit-title-row">
        <h1 class="visit-title">${v.title}</h1>
        <span class="badge ${badgeCls}">${v.statusLabel}</span>
      </div>
      <div class="meta-row">
        <span>Patient: <strong>${v.patient}</strong></span>
        <span>Service date: <strong>${v.dateOfService}</strong></span>
        <span>Plan: <strong>${v.insurer}, ${v.planName}</strong></span>
        <span>Claim: <strong>${v.claimNumber}</strong></span>
      </div>
    </div>
    <div class="${panelCls}">${rightHtml}</div>
  `;
}

function drawAlertBanner() {
  const v = VISITS[currentVisitId];
  const wrap = document.getElementById("alertBanner");
  if (!v.hasMismatch) {
    wrap.innerHTML = "";
    return;
  }

  wrap.innerHTML = `
    <div class="alert-strip">
      <div>
        <h2>Hold payment on Anesthesia Physician Services (+$270.00 difference)</h2>
        <p>Midtown Anesthesia Associates billed <strong>$450.00</strong>, which equals the allowed amount before Northstar's <strong>$270.00</strong> insurance payment is applied. Your finalized EOB shows <strong>$180.00</strong> due for that line. The two Midtown General Hospital lines ($300 and $100) match the EOB.</p>
      </div>
      <button class="btn btn-alert" onclick="openTriage('v2_anes_doc')">Open error triage</button>
    </div>
  `;
}

function drawWaterfall() {
  const v = VISITS[currentVisitId];
  const t = v.totals;

  document.getElementById("claimBadge").textContent = "Claim " + v.claimNumber;
  document.getElementById("waterfallSub").textContent = v.hasMismatch
    ? "Shows finalized Northstar EOB totals before resolving the $270 provider billing mismatch."
    : "Step-by-step progression from original billed charges to your final balance.";

  const maxPx = 158;
  const hAllowed = Math.round((t.allowed / t.billed) * maxPx);
  const hDiscount = maxPx - hAllowed;
  const hOwed = Math.round((t.eobOwed / t.billed) * maxPx);
  const hPaid = hAllowed - hOwed;

  const cols = [
    {
      val: fmtWhole(t.billed),
      valColor: "var(--text)",
      barCls: "wf-billed",
      height: maxPx,
      offset: 0,
      label: "Billed",
      sub: "Original charge"
    },
    {
      val: "&minus;" + fmtWhole(t.discount),
      valColor: "#4b5563",
      barCls: "wf-discount",
      height: hDiscount,
      offset: hAllowed,
      label: "Discount",
      sub: "Written off"
    },
    {
      val: fmtWhole(t.allowed),
      valColor: "var(--blue)",
      barCls: "wf-allowed",
      height: hAllowed,
      offset: 0,
      label: "Allowed",
      sub: "Network rate"
    },
    {
      val: "&minus;" + fmtWhole(t.planPaid),
      valColor: "var(--blue)",
      barCls: "wf-paid",
      height: hPaid,
      offset: hOwed,
      label: "Plan Paid",
      sub: "Insurer share"
    },
    {
      val: fmtWhole(t.eobOwed),
      valColor: "var(--green)",
      barCls: "wf-owed",
      height: hOwed,
      offset: 0,
      label: "Your Share",
      sub: fmtWhole(t.deductible) + " + " + fmtWhole(t.coinsurance)
    }
  ];

  let barsHtml = "";
  for (const col of cols) {
    barsHtml += `
      <div class="wf-col">
        <div class="wf-plot">
          <div class="wf-val" style="color:${col.valColor};">${col.val}</div>
          <div class="wf-bar ${col.barCls}" style="height:${col.height}px; margin-bottom:${col.offset}px;"></div>
        </div>
        <div class="wf-label">${col.label}</div>
        <div class="wf-sub">${col.sub}</div>
      </div>
    `;
  }
  document.getElementById("waterfallBars").innerHTML = barsHtml;

  document.getElementById("equationBar").innerHTML = `
    <span class="eq-pill">${fmtWhole(t.billed)} Billed</span>
    <span>&minus;</span>
    <span class="eq-pill">${fmtWhole(t.discount)} Discount</span>
    <span>=</span>
    <span class="eq-pill">${fmtWhole(t.allowed)} Allowed</span>
    <span style="color:#9ca3af;">|</span>
    <span class="eq-pill">${fmtWhole(t.allowed)} Allowed</span>
    <span>&minus;</span>
    <span class="eq-pill">${fmtWhole(t.planPaid)} Plan Paid</span>
    <span>=</span>
    <span class="eq-pill eq-final">${fmtWhole(t.eobOwed)} Your Share</span>
  `;
}

function drawShare() {
  const v = VISITS[currentVisitId];
  const t = v.totals;
  const dedPct = Math.round((t.deductible / t.eobOwed) * 100);
  const coinsPct = 100 - dedPct;

  document.getElementById("shareTitle").innerHTML = `
    Breakdown of your ${fmt(t.eobOwed)} share
    <button class="info-btn" onclick="showTerm(event, 'memberResp')" title="Explain member responsibility">i</button>
  `;

  document.getElementById("shareBody").innerHTML = `
    <div class="share-top">
      <span style="font-size:13px; font-weight:600; color:#4b5563;">EOB Member Responsibility</span>
      <span class="share-amount">${fmt(t.eobOwed)}</span>
    </div>

    <div class="share-bar">
      <div class="share-seg-ded" style="width:${dedPct}%;">${dedPct >= 16 ? dedPct + "% Ded." : ""}</div>
      <div class="share-seg-coins" style="width:${coinsPct}%;">${coinsPct}% Coins.</div>
    </div>

    <div class="share-list">
      <div class="share-item ${costFilter === 'deductible' ? 'active' : ''}" onclick="toggleCostFilter('deductible')">
        <div class="share-item-head">
          <div class="share-item-title">
            <span class="swatch" style="background:var(--green);"></span>
            Deductible applied
            <button class="info-btn" onclick="event.stopPropagation(); showTerm(event, 'deductible')" title="Explain deductible">i</button>
          </div>
          <div class="share-item-val">${fmt(t.deductible)}</div>
        </div>
        <div class="share-item-desc">${v.deductibleNote}</div>
      </div>

      <div class="share-item ${costFilter === 'coinsurance' ? 'active' : ''}" onclick="toggleCostFilter('coinsurance')">
        <div class="share-item-head">
          <div class="share-item-title">
            <span class="swatch" style="background:var(--blue);"></span>
            Coinsurance (${v.coinsurancePct}%)
            <button class="info-btn" onclick="event.stopPropagation(); showTerm(event, 'coinsurance')" title="Explain coinsurance">i</button>
          </div>
          <div class="share-item-val">${fmt(t.coinsurance)}</div>
        </div>
        <div class="share-item-desc">${v.coinsuranceNote}</div>
      </div>
    </div>

    <div class="share-footnote">
      Your ${fmt(t.eobOwed)} balance is <strong>${fmt(t.deductible)} deductible + ${fmt(t.coinsurance)} coinsurance</strong>, rather than a flat discount off the original ${fmt(t.billed)} charge.
      ${costFilter ? `<button class="text-btn" style="margin-left:6px;" onclick="toggleCostFilter(null)">Clear highlight</button>` : ""}
    </div>
  `;
}

function toggleCostFilter(kind) {
  costFilter = costFilter === kind ? null : kind;
  drawShare();
  drawTables();
}

function drawTables() {
  const v = VISITS[currentVisitId];
  const t = v.totals;
  const sortAligned = document.getElementById("sortToggle").checked;

  document.getElementById("billTitle").textContent = currentVisitId === "visit1"
    ? "Summit Ridge Family Practice (Patient Statement)"
    : "Provider Statements (Hospital & Anesthesia Group)";
  document.getElementById("billMeta").textContent = `Account ${v.providerAccount} | Statement date: ${v.statementDate}`;
  document.getElementById("billDue").textContent = `Due ${v.dueDate}`;
  document.getElementById("billStatusCol").textContent = v.hasMismatch ? "Bill / Status" : "Status";

  document.getElementById("eobTitle").textContent = `${v.insurer} (Explanation of Benefits)`;
  document.getElementById("eobMeta").textContent = `Claim ${v.claimNumber} | Processed: ${v.processedDate} | ${sortAligned ? "Sorted to match bill" : "Original EOB order"}`;

  const billLines = [...v.lines].sort((a, b) => a.billOrder - b.billOrder);
  let billHtml = "";

  for (const line of billLines) {
    const sel = line.id === selectedLineId;
    const mismatch = line.status === "mismatch";
    let badge = `<span class="badge badge-ok">${line.statusText}</span>`;
    if (line.status === "split") badge = `<span class="badge badge-info">${line.statusText}</span>`;
    if (mismatch) badge = `<span class="badge badge-alert">${line.statusText}</span>`;

    const orderLabel = (!sortAligned && line.billOrder !== line.eobOrder)
      ? `Bill #${line.billOrder} matches EOB #${line.eobOrder}`
      : `Line #${line.billOrder}`;

    let extraLink = "";
    if (mismatch) {
      extraLink = `<button class="text-btn alert" onclick="event.stopPropagation(); openTriage('${line.id}')">Review mismatch</button>`;
    } else if (line.status === "split") {
      extraLink = `<button class="text-btn" onclick="event.stopPropagation(); openTriage('${line.id}')">Why two anesthesia lines?</button>`;
    }

    billHtml += `
      <tr class="${sel ? 'is-selected' : ''} ${mismatch ? 'is-mismatch' : ''}" onclick="selectLine('${line.id}')">
        <td>
          <span class="line-title">${line.billDesc}</span>
          <button class="info-btn" onclick="event.stopPropagation(); showTerm(event, '${line.glossaryKey}')" title="Explain service">i</button>
          <div class="line-sub">
            <span>${orderLabel}</span>
            ${v.hasMismatch ? `<span>| ${line.biller}</span>` : ""}
          </div>
          <div class="line-links">
            <button class="text-btn" onclick="event.stopPropagation(); selectLine('${line.id}', true)">See breakdown</button>
            ${extraLink}
          </div>
        </td>
        <td class="num" style="font-weight:600;">${fmt(line.billed)}</td>
        <td class="num">
          ${v.hasMismatch ? `<div style="font-weight:700; color:${mismatch ? 'var(--red)' : 'var(--text)'}; margin-bottom:4px;">${fmt(line.billShare)}</div>` : ""}
          ${badge}
        </td>
      </tr>
    `;
  }
  document.getElementById("billRows").innerHTML = billHtml;

  const missingRow = v.hasMismatch
    ? `<div class="foot-row" style="font-size:12px; color:var(--red);"><span>Unposted insurance payment (Anesthesia group)</span><span>$270.00 missing</span></div>`
    : "";

  document.getElementById("billFoot").innerHTML = `
    <div class="foot-row">
      <span>Total billed charges</span>
      <strong>${fmt(t.billed)}</strong>
    </div>
    <div class="foot-row">
      <span>Insurance contractual adjustment <button class="info-btn" onclick="showTerm(event, 'adjustment')" title="Explain adjustment">i</button></span>
      <span>&minus;${fmt(t.discount)}</span>
    </div>
    <div class="foot-row">
      <span>Insurance payments posted on statements</span>
      <span>&minus;${fmt(t.planPaidPosted)}</span>
    </div>
    ${missingRow}
    <div class="foot-row foot-total">
      <span>Total requested on provider statements</span>
      <span style="color:${v.hasMismatch ? 'var(--red)' : 'var(--green)'};">${fmt(t.billOwed)}</span>
    </div>
  `;

  const eobLines = [...v.lines].sort((a, b) => sortAligned ? (a.billOrder - b.billOrder) : (a.eobOrder - b.eobOrder));
  let eobHtml = "";

  for (const line of eobLines) {
    const sel = line.id === selectedLineId;
    const mismatch = line.status === "mismatch";
    const costMatch = (costFilter === "deductible" && line.deductible > 0) ||
                      (costFilter === "coinsurance" && line.coinsurance > 0);

    eobHtml += `
      <tr class="${sel ? 'is-selected' : ''} ${mismatch ? 'is-mismatch' : ''} ${costMatch && !sel ? 'is-cost-match' : ''}" onclick="selectLine('${line.id}')">
        <td>
          <span class="line-title">${line.eobDesc}</span>
          <button class="info-btn" onclick="event.stopPropagation(); showTerm(event, '${line.glossaryKey}')" title="Explain code">i</button>
          <div class="line-sub">
            <span><strong>${line.code}</strong></span>
            <span>| EOB #${line.eobOrder}</span>
            ${sel ? `<span class="badge badge-info" style="padding:1px 6px; font-size:11px;">Linked to Bill #${line.billOrder}</span>` : ""}
          </div>
        </td>
        <td class="num">${fmtWhole(line.billed)}</td>
        <td class="num">${fmtWhole(line.allowed)}</td>
        <td class="num">${fmtWhole(line.planPaid)}</td>
        <td class="num" style="${line.deductible > 0 ? 'font-weight:700; color:var(--green);' : 'color:var(--muted);'}">${fmtWhole(line.deductible)}</td>
        <td class="num" style="${line.coinsurance > 0 ? 'font-weight:600; color:var(--blue);' : 'color:var(--muted);'}">${fmtWhole(line.coinsurance)}</td>
        <td class="num" style="font-weight:700;">${fmtWhole(line.eobShare)}</td>
      </tr>
    `;
  }
  document.getElementById("eobRows").innerHTML = eobHtml;

  document.getElementById("eobFoot").innerHTML = `
    <div class="foot-row">
      <span>Totals (Submitted / Allowed / Plan Paid)</span>
      <strong>${fmtWhole(t.billed)} / ${fmtWhole(t.allowed)} / ${fmtWhole(t.planPaid)}</strong>
    </div>
    <div class="foot-row">
      <span>Network discount (not owed by patient) <button class="info-btn" onclick="showTerm(event, 'adjustment')" title="Explain discount">i</button></span>
      <strong>&minus;${fmtWhole(t.discount)}</strong>
    </div>
    <div class="foot-row foot-total">
      <span>EOB Member Responsibility (${fmtWhole(t.deductible)} deductible + ${fmtWhole(t.coinsurance)} coinsurance)</span>
      <span style="color:var(--green);">${fmt(t.eobOwed)}</span>
    </div>
  `;
}

function selectLine(lineId, scrollDown = false) {
  selectedLineId = lineId;
  drawHeader();
  drawTables();
  drawDetails();

  if (scrollDown) {
    document.getElementById("serviceDetails").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function drawDetails() {
  const v = VISITS[currentVisitId];
  const line = v.lines.find((l) => l.id === selectedLineId) || v.lines[0];
  const info = getTermInfo(line.glossaryKey);
  const mismatch = line.status === "mismatch";
  const split = line.status === "split";
  const diff = line.billShare - line.eobShare;

  const patientPct = Math.round((line.eobShare / line.allowed) * 100);
  const planPct = 100 - patientPct;

  let actionBtn = `<button class="btn btn-outline" onclick="openTriage('${line.id}')">Check this charge</button>`;
  if (mismatch) {
    actionBtn = `<button class="btn btn-alert" onclick="openTriage('${line.id}')">Open error triage (+${fmt(diff)})</button>`;
  } else if (split) {
    actionBtn = `<button class="btn btn-primary" onclick="openTriage('${line.id}')">Verify split charge</button>`;
  }

  let statusPanelHtml = `
    <p style="font-size:13px; color:#4b5563; margin-bottom:10px;">Provider bill (${fmt(line.billShare)}) matches your finalized EOB (${fmt(line.eobShare)}).</p>
    <button class="btn btn-outline btn-sm" onclick="openTriage('${line.id}')">Question this charge</button>
  `;
  if (mismatch) {
    statusPanelHtml = `
      <p style="font-size:13px; color:#6b211c; margin-bottom:10px;">Hold payment on this ${fmt(line.billShare)} bill until Midtown Anesthesia Associates confirms whether Northstar's ${fmt(line.planPaid)} payment has posted.</p>
      <button class="btn btn-alert btn-sm" onclick="openTriage('${line.id}')">Open error triage</button>
    `;
  } else if (split) {
    statusPanelHtml = `
      <p style="font-size:13px; color:#4b5563; margin-bottom:10px;">Provider bill (${fmt(line.billShare)}) matches the EOB (${fmt(line.eobShare)}). Facility supply fees are normally billed separately from the anesthesiologist.</p>
      <button class="btn btn-outline btn-sm" onclick="openTriage('${line.id}')">Review split details</button>
    `;
  }

  document.getElementById("serviceDetails").innerHTML = `
    <div class="card-head">
      <div>
        <div class="card-title">How insurance processed this line: ${line.billDesc}</div>
        <div class="card-sub">${info ? info.text : ""}</div>
      </div>
      ${actionBtn}
    </div>

    <div class="link-strip">
      <span class="badge badge-neutral">Bill #${line.billOrder}</span>
      <strong>${line.billDesc}</strong>
      <span style="color:var(--blue); font-weight:700;">&harr;</span>
      <span class="badge badge-info">EOB #${line.eobOrder} (${line.code})</span>
      <strong>${line.eobDesc}</strong>
    </div>

    ${split ? `
      <div class="split-box">
        <h4>Separate facility and doctor charges</h4>
        <p>${line.splitNote}</p>
      </div>
    ` : ""}

    <div class="details-grid">
      <div class="steps">
        <div class="step-row">
          <div>
            Original billed amount
            <span class="step-hint">Charged by ${line.biller}</span>
          </div>
          <div class="step-num">${fmt(line.billed)}</div>
        </div>
        <div class="step-row">
          <div>
            Network discount (contractual adjustment)
            <span class="step-hint">In-network write-off, not billed to you</span>
          </div>
          <div class="step-num" style="color:#4b5563;">&minus;${fmt(line.discount)}</div>
        </div>
        <div class="step-row">
          <div>
            Plan-allowed amount
            <span class="step-hint">Negotiated rate used for cost-sharing</span>
          </div>
          <div class="step-num" style="color:var(--blue);">${fmt(line.allowed)}</div>
        </div>
        <div class="step-row">
          <div>
            Deductible applied
            <span class="step-hint">${line.deductible > 0 ? "Remaining annual deductible applied to this line" : "None applied to this line"}</span>
          </div>
          <div class="step-num">${fmt(line.deductible)}</div>
        </div>
        <div class="step-row">
          <div>
            Coinsurance (${v.coinsurancePct}%)
            <span class="step-hint">${v.coinsurancePct}% of the allowed amount after deductible (${fmt(line.allowed - line.deductible)})</span>
          </div>
          <div class="step-num">${fmt(line.coinsurance)}</div>
        </div>
        <div class="step-row step-ok">
          <div>
            EOB verified patient responsibility
            <span class="step-hint">${fmt(line.deductible)} deductible + ${fmt(line.coinsurance)} coinsurance</span>
          </div>
          <div class="step-num" style="color:var(--green);">${fmt(line.eobShare)}</div>
        </div>
        ${mismatch ? `
          <div class="step-row step-alert">
            <div>
              Provider bill currently requests
              <span class="step-hint" style="color:#7d251e;">Higher than EOB by ${fmt(diff)}. The ${fmt(line.planPaid)} plan payment does not appear posted.</span>
            </div>
            <div class="step-num">${fmt(line.billShare)}</div>
          </div>
        ` : ""}
      </div>

      <div>
        <div class="side-panel">
          <h4>Share of the ${fmt(line.allowed)} allowed rate</h4>
          <div class="split-labels">
            <span style="color:var(--green);">You pay: ${fmt(line.eobShare)} (${patientPct}%)</span>
            <span style="color:var(--blue);">Plan pays: ${fmt(line.planPaid)} (${planPct}%)</span>
          </div>
          <div class="split-track">
            <div style="width:${patientPct}%; background:var(--green);"></div>
            <div style="width:${planPct}%; background:#7eb0df;"></div>
          </div>
          <p style="font-size:12px; color:var(--muted); margin-top:8px;">
            ${fmt(line.eobShare)} (patient) + ${fmt(line.planPaid)} (${v.insurer}) = ${fmt(line.allowed)} allowed.
          </p>
        </div>

        <div class="side-panel">
          <h4>Line status</h4>
          ${statusPanelHtml}
        </div>
      </div>
    </div>
  `;
}

function showTerm(event, key) {
  event.stopPropagation();
  const item = getTermInfo(key);
  if (!item) return;

  const pop = document.getElementById("termPopover");
  document.getElementById("popTitle").textContent = item.title;
  document.getElementById("popText").textContent = item.text;
  document.getElementById("popContext").textContent = item.context;

  pop.classList.add("open");

  const rect = event.currentTarget.getBoundingClientRect();
  let left = rect.left - 8;
  let top = rect.bottom + 8;

  if (left + pop.offsetWidth > window.innerWidth - 12) {
    left = window.innerWidth - pop.offsetWidth - 12;
  }
  if (left < 12) left = 12;

  if (top + pop.offsetHeight > window.innerHeight - 12) {
    top = rect.top - pop.offsetHeight - 8;
  }
  if (top < 12) top = 12;

  pop.style.left = left + "px";
  pop.style.top = top + "px";
}

function closePopover() {
  document.getElementById("termPopover").classList.remove("open");
}

document.addEventListener("click", (e) => {
  const pop = document.getElementById("termPopover");
  if (pop.classList.contains("open") && !pop.contains(e.target)) {
    closePopover();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closePopover();
    closeTriage();
  }
});

function openTriage(lineId) {
  closePopover();
  const v = VISITS[currentVisitId];
  const line = v.lines.find((l) => l.id === lineId) || v.lines[0];
  triageLineId = line.id;

  if (line.triageType === "mismatch") {
    triageState = { q1: "yes", q2: "no" };
  } else {
    triageState = { q1: "yes", q2: "yes" };
  }

  document.getElementById("drawerSub").textContent = `${line.billDesc} (${line.code})`;
  drawTriage();
  document.getElementById("triageBackdrop").classList.add("open");
}

function closeTriage() {
  document.getElementById("triageBackdrop").classList.remove("open");
}

function handleBackdrop(e) {
  if (e.target.id === "triageBackdrop") {
    closeTriage();
  }
}

function updateTriage(key, val) {
  triageState[key] = val;
  drawTriage();
}

function drawTriage() {
  const v = VISITS[currentVisitId];
  const line = v.lines.find((l) => l.id === triageLineId);
  if (!line) return;

  const diff = line.billShare - line.eobShare;
  let q1, q2, vCls, vHead, vText, limitText, recText;

  if (line.triageType === "mismatch") {
    q1 = `1. Does your EOB show a lower patient share (${fmt(line.eobShare)}) than the provider bill (${fmt(line.billShare)})?`;
    q2 = `2. Does the provider bill show Northstar's ${fmt(line.planPaid)} insurance payment posted?`;

    if (triageState.q1 === "yes" && triageState.q2 === "no") {
      vCls = "v-alert";
      vHead = "Likely billing error (high confidence): unposted insurance payment";
      vText = `The statement asks for ${fmt(line.billShare)}, which matches the full allowed rate (${fmt(line.allowed)}) after the ${fmt(line.discount)} network discount. It is ${fmt(diff)} above your EOB share (${fmt(line.eobShare)}), which matches Northstar's ${fmt(line.planPaid)} plan payment.`;
      limitText = `This check compares your statement against the finalized EOB (${v.processedDate}), but it cannot see insurer payments currently in transit to the billing office. Ask whether Claim ${v.claimNumber} has posted before paying.`;
      recText = `Hold payment on this ${fmt(line.billShare)} charge and ask Midtown Anesthesia Associates to re-issue a ${fmt(line.eobShare)} statement after posting Northstar's payment.`;
    } else if (triageState.q1 === "yes" && triageState.q2 === "yes") {
      vCls = "v-warn";
      vHead = "Needs billing office review (moderate confidence)";
      vText = `If the ${fmt(line.planPaid)} insurance payment is already listed on your statement and the balance is still ${fmt(line.billShare)}, there may be a separate prior balance or a claim coding discrepancy.`;
      limitText = "ClearBill only checks the lines uploaded for this date of service and cannot see prior account balances.";
      recText = "Ask Midtown Anesthesia Associates for an itemized account ledger for date of service " + v.dateOfService + ".";
    } else {
      vCls = "v-warn";
      vHead = "Check statement dates (low confidence)";
      vText = `Your answers differ from the figures loaded for Claim ${v.claimNumber}. Check whether a newer statement or revised EOB has been issued.`;
      limitText = "Revised EOBs replace earlier statements. Confirm the most recent processed date before starting a dispute.";
      recText = "Check Northstar Health Plan Member Services to verify whether Claim " + v.claimNumber + " was updated.";
    }
  } else if (line.triageType === "split") {
    q1 = "1. Do the two anesthesia lines have different billing codes (Hospital Supplies Rev Code 0370 vs. Doctor CPT 01400)?";
    q2 = `2. Does this hospital supply bill (${fmt(line.billShare)}) match your EOB share (${fmt(line.eobShare)})?`;

    if (triageState.q1 === "yes" && triageState.q2 === "yes") {
      vCls = "v-info";
      vHead = "Likely legitimate split billing (not a duplicate)";
      vText = "Hospitals bill separately for operating room anesthesia supplies and equipment (Rev Code 0370), while the physician group bills for the anesthesiologist (CPT 01400). Because the codes are separate and the $100.00 amount matches your EOB, this line does not look like a duplicate.";
      limitText = "ClearBill checks code separation and EOB alignment, though it cannot verify individual supply quantities used during surgery. You can still ask hospital billing for an itemized supply list if needed.";
      recText = "No dispute is needed on this $100.00 hospital line. Focus follow-up on the separate $450.00 physician statement.";
    } else {
      vCls = "v-warn";
      vHead = "Possible duplicate or mismatch: confirm with hospital billing";
      vText = "If both statements list the same code or the dollar amount does not match your EOB, call hospital billing to check for overlap.";
      limitText = "Only the hospital billing department can confirm whether two facility lines were submitted for the same code.";
      recText = "Call Midtown General Hospital Billing and reference Rev Code 0370.";
    }
  } else {
    q1 = `1. Do you recognize receiving "${line.billDesc}" on ${v.dateOfService}?`;
    q2 = `2. Does the provider bill (${fmt(line.billShare)}) match your EOB share (${fmt(line.eobShare)})?`;

    if (triageState.q1 === "yes" && triageState.q2 === "yes") {
      vCls = "v-ok";
      vHead = "Verified match: no billing error detected";
      vText = `The provider statement and EOB both show ${fmt(line.eobShare)} (${fmt(line.deductible)} deductible plus ${fmt(line.coinsurance)} coinsurance). The ${fmt(line.discount)} network discount and ${fmt(line.planPaid)} plan payment line up.`;
      limitText = "ClearBill checks math consistency between your bill and EOB, but cannot verify clinical coding accuracy if you think a different visit level should have been billed.";
      recText = `No dispute needed. Safe to pay ${fmt(line.eobShare)} by ${v.dueDate}.`;
    } else if (triageState.q1 === "no") {
      vCls = "v-alert";
      vHead = "Unrecognized service: verify before paying";
      vText = `Even when the bill and EOB numbers match, do not pay for a service you did not receive. Request the visit notes and ask why ${line.code} was billed.`;
      limitText = "Billing labels sometimes sound unfamiliar (for example, 'Comprehensive chemistry panel' is a standard blood test). Check the (i) description before calling.";
      recText = `Call ${line.contactOffice} and ask for an itemized explanation of ${line.code}.`;
    } else {
      vCls = "v-warn";
      vHead = "Check for a newer statement or unposted payment";
      vText = `If your paper bill shows a different amount, compare its statement date against the EOB processed date (${v.processedDate}).`;
      limitText = "Statements sent before insurance finishes processing often show interim balances.";
      recText = `Check your provider portal or call ${line.contactOffice} to confirm the updated balance.`;
    }
  }

  document.getElementById("triageContent").innerHTML = `
    <div class="triage-block">
      <h3>1. Document evidence</h3>
      <div class="evidence-grid">
        <div class="evidence-card ${diff > 0 ? 'ev-alert' : ''}">
          <div class="ev-label">Provider bill asks for</div>
          <div class="ev-val">${fmt(line.billShare)}</div>
          <div class="ev-sub">${line.biller}<br/>Statement: ${v.statementDate}</div>
        </div>
        <div class="evidence-card ev-ok">
          <div class="ev-label">Insurer EOB share</div>
          <div class="ev-val" style="color:var(--green);">${fmt(line.eobShare)}</div>
          <div class="ev-sub">${v.insurer} (${v.claimNumber})<br/>Processed: ${v.processedDate}</div>
        </div>
      </div>
      <p style="margin-top:9px; font-size:12.5px; font-weight:600; color:${diff > 0 ? 'var(--red)' : 'var(--green)'};">
        ${diff > 0
          ? `Difference: provider bill is ${fmt(diff)} higher than the finalized EOB.`
          : "Difference: $0.00 (provider bill matches the finalized EOB)."}
      </p>
    </div>

    <div class="triage-block">
      <h3>2. Verification checks</h3>
      <div class="check-row">
        <p>${q1}</p>
        <div class="radio-row">
          <label class="radio-opt ${triageState.q1 === 'yes' ? 'selected' : ''}">
            <input type="radio" name="tq1" value="yes" ${triageState.q1 === 'yes' ? 'checked' : ''} onchange="updateTriage('q1','yes')" /> Yes
          </label>
          <label class="radio-opt ${triageState.q1 === 'no' ? 'selected' : ''}">
            <input type="radio" name="tq1" value="no" ${triageState.q1 === 'no' ? 'checked' : ''} onchange="updateTriage('q1','no')" /> No
          </label>
        </div>
      </div>
      <div class="check-row">
        <p>${q2}</p>
        <div class="radio-row">
          <label class="radio-opt ${triageState.q2 === 'yes' ? 'selected' : ''}">
            <input type="radio" name="tq2" value="yes" ${triageState.q2 === 'yes' ? 'checked' : ''} onchange="updateTriage('q2','yes')" /> Yes
          </label>
          <label class="radio-opt ${triageState.q2 === 'no' ? 'selected' : ''}">
            <input type="radio" name="tq2" value="no" ${triageState.q2 === 'no' ? 'checked' : ''} onchange="updateTriage('q2','no')" /> No
          </label>
        </div>
      </div>
    </div>

    <div class="verdict ${vCls}">
      <div class="verdict-head">${vHead}</div>
      <p class="verdict-text">${vText}</p>
      <div class="limit-note"><strong>What this check covers:</strong> ${limitText}</div>
    </div>

    <div class="next-box">
      <div style="font-weight:700;">Recommended next step</div>
      <div style="color:#4b5563; margin-bottom:4px;">${recText}</div>
      <div class="next-row">
        <span class="next-k">Contact office</span>
        <span class="next-v">${line.contactOffice}</span>
      </div>
      ${line.contactNote ? `
        <div class="next-row">
          <span class="next-k">Note</span>
          <span class="next-v" style="color:var(--red);">${line.contactNote}</span>
        </div>
      ` : ""}
      <div class="next-row">
        <span class="next-k">Phone</span>
        <span class="next-v">${line.contactPhone}</span>
      </div>
      <div class="next-row">
        <span class="next-k">Reference</span>
        <span class="next-v">Claim ${v.claimNumber} (${line.code})</span>
      </div>
      <div class="next-row">
        <span class="next-k">Appeal window</span>
        <span class="next-v">${line.appealWindow}</span>
      </div>
      <div class="next-row">
        <span class="next-k">Due date note</span>
        <span class="next-v" style="font-weight:500;">${diff > 0 ? "Ask for a billing hold while the EOB payment posts" : "Standard due date: " + v.dueDate}</span>
      </div>
      <button class="btn btn-primary" style="margin-top:6px; width:100%;" onclick="copySummary('${line.id}')">
        Copy call summary
      </button>
    </div>
  `;
}

function copySummary(lineId) {
  const v = VISITS[currentVisitId];
  const line = v.lines.find((l) => l.id === lineId);
  const text = [
    "ClearBill Call Summary",
    `Patient: ${v.patient} | Date of service: ${v.dateOfService}`,
    `Service: ${line.billDesc} (${line.code})`,
    `Claim: ${v.claimNumber} (${v.insurer}, processed ${v.processedDate})`,
    `Provider bill: ${fmt(line.billShare)} | EOB member responsibility: ${fmt(line.eobShare)}`,
    `Office: ${line.contactOffice} (${line.contactPhone})`,
    `Request: Please confirm whether the ${fmt(line.discount)} network discount and ${fmt(line.planPaid)} insurance payment have posted and issue an updated statement if needed.`
  ].join("\n");

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast("Call summary copied to clipboard."));
  } else {
    showToast("Reference: Claim " + v.claimNumber + ", EOB share " + fmt(line.eobShare));
  }
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2600);
}

const params = new URLSearchParams(window.location.search);
const initialVisit = params.get("visit");
if (initialVisit && VISITS[initialVisit]) {
  loadVisit(initialVisit);
} else {
  refreshPage();
}
