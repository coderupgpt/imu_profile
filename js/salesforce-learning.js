const roadmap = window.salesforceRoadmap || [];

const searchForm = document.querySelector("#learning-search");
const queryInput = document.querySelector("#learning-query");
const searchMeta = document.querySelector("#learning-search-meta");
const roadmapResults = document.querySelector("#roadmap-results");

let activeTrack = "all";
let activeQuery = "";
let answerLanguage = "english";

const topicVisualExamples = {
  "what-is-salesforce": {topic:"Salesforce CRM",example:"Store leads, accounts and cases",use:"Sales team and service team share records",result:"One customer view"},
  "what-is-crm": {topic:"CRM",example:"Track customer calls and deals",use:"Sales and service update one customer record",result:"Better follow-up"},
  "salesforce-cloud-overview": {topic:"Salesforce Clouds",example:"Choose Sales, Service or Experience",use:"Map each cloud to a business need",result:"The right product area"},
  "sales-cloud": {topic:"Sales Cloud",example:"Create Lead then convert it",use:"Lead → Account + Contact + Opportunity",result:"Managed sales pipeline"},
  "service-cloud": {topic:"Service Cloud",example:"Customer submits a case",use:"Agent triages and resolves the case",result:"Tracked customer service"},
  "experience-cloud": {topic:"Experience Cloud",example:"Create customer self-service portal",use:"External users log in and view cases",result:"Community access"},
  "salesforce-org": {topic:"Salesforce Org",example:"Company has one production org",use:"Metadata and data belong to that org",result:"Isolated Salesforce environment"},
  "standard-objects": {topic:"Standard Object",example:"Use Account for companies",use:"Add Contacts related to Account",result:"Prebuilt CRM data model"},
  "custom-objects": {topic:"Custom Object",example:"Create Project__c",use:"Add project fields and relationships",result:"Application-specific records"},
  "records-and-fields": {topic:"Record and Field",example:"Account is object; Acme is record",use:"Industry is a field on Acme",result:"Structured stored data"},
  "field-types": {topic:"Field Types",example:"CloseDate is Date",use:"Amount is Currency; Stage is Picklist",result:"Validated field storage"},
  "tabs-and-apps": {topic:"Tabs and Apps",example:"Open Opportunities tab",use:"Add it to Sales app",result:"Role-focused navigation"},
  "page-layout": {topic:"Page Layout",example:"Hide Internal Notes from sellers",use:"Arrange fields and related lists",result:"Role-tailored record page"},
  "record-types": {topic:"Record Types",example:"New vs Renewal opportunity",use:"Assign different stages and page layouts",result:"Separate processes"},
  "compact-layout": {topic:"Compact Layout",example:"Show Name, Stage and Amount",use:"Highlight important fields",result:"Quick record summary"},
  "schema-builder": {topic:"Schema Builder",example:"Open Account and Contact",use:"View relationship lines",result:"Visual data model"},
  "object-relationships": {topic:"Object Relationship",example:"Account has many Contacts",use:"Connect with lookup/master-detail",result:"Related records"},
  "lookup-relationship": {topic:"Lookup",example:"Employee has Manager",use:"Lookup points to another Employee",result:"Optional related employee"},
  "master-detail-relationship": {topic:"Master-Detail",example:"Invoice has Invoice Lines",use:"Line has master-detail to Invoice",result:"Roll-up and tight ownership"},
  "many-to-many-relationship": {topic:"Many-to-Many",example:"Student and Course",use:"CourseEnrollment junction object",result:"One-to-many links"},
  "junction-object": {topic:"Junction Object",example:"ProjectMember links Project and Member",use:"Create two relationships",result:"Many-to-many association"},
  "roll-up-summary-field": {topic:"Roll-Up Summary",example:"Sum Invoice Line totals",use:"Create roll-up on Invoice",result:"Total on parent"},
  "user-creation": {topic:"User Creation",example:"Create a sales manager user",use:"Assign license, profile and role",result:"User can access Salesforce"},
  "user-licenses": {topic:"User License",example:"Choose Sales Cloud license",use:"Compare included features",result:"Supported user feature set"},
  "user-profiles": {topic:"Profile",example:"Sales profile baseline access",use:"Set object and field permissions",result:"Default user capabilities"},
  "permission-sets": {topic:"Permission Set",example:"Give two users Export Reports",use:"Assign extra permission set",result:"Additional access only"},
  "permission-set-groups": {topic:"Permission Set Group",example:"Bundle Field and Report access",use:"Assign group to a role",result:"Simpler permission assignment"},
  "roles": {topic:"Role",example:"West Sales Manager role",use:"Place under Regional VP",result:"Reporting hierarchy"},
  "role-hierarchy": {topic:"Role Hierarchy",example:"Manager sees rep records",use:"Enable hierarchy sharing",result:"Upward record access"},
  "public-groups": {topic:"Public Group",example:"Group West and Central reps",use:"Use group in sharing rule",result:"Shared access for members"},
  "queues": {topic:"Queue",example:"Cases wait for support team",use:"Support group members claim cases",result:"Shared work assignment"},
  "login-hours": {topic:"Login Hours",example:"Allow login 8 AM–6 PM",use:"Set profile login hours",result:"Login restricted outside time"},
  "ip-restrictions": {topic:"IP Restrictions",example:"Allow office network IP",use:"Set trusted/profile IP range",result:"Outside IP login blocked"},
  "freeze-and-deactivate-users": {topic:"Freeze vs Deactivate",example:"Employee leaves abruptly",use:"Freeze for immediate stop",result:"Later deactivate user"},
  "organization-wide-defaults-owd": {topic:"OWD",example:"Set Account Private",use:"Grant access through sharing",result:"Baseline restricted records"},
  "sharing-rules": {topic:"Sharing Rule",example:"Share East accounts to East team",use:"Create criteria/owner rule",result:"Automatic extra access"},
  "manual-sharing": {topic:"Manual Sharing",example:"Owner shares one opportunity",use:"Add another user",result:"Single-record access"},
  "criteria-based-sharing": {topic:"Criteria Sharing",example:"Region = East",use:"Share matching Accounts",result:"Criteria-matched records shared"},
  "owner-based-sharing": {topic:"Owner Sharing",example:"West owner records",use:"Share to West manager",result:"Owner-based access"},
  "field-level-security-fls": {topic:"Field-Level Security",example:"Hide Salary field",use:"Remove field Visible/Edit",result:"Field hidden from profile"},
  "object-level-security": {topic:"Object Security",example:"Users cannot delete Invoice",use:"Remove Delete object permission",result:"Protected object records"},
  "record-level-security": {topic:"Record Security",example:"Rep sees own Accounts",use:"OWD + role + sharing",result:"Only allowed records visible"},
  "view-all-modify-all": {topic:"View All / Modify All",example:"Auditor needs all records",use:"Grant View All to role",result:"Org-wide read access"},
  "restriction-rules": {topic:"Restriction Rule",example:"Restrict portal records",use:"Limit records in target experience",result:"Filtered accessible records"},
  "scoping-rules": {topic:"Scoping Rule",example:"Show team accounts in UI",use:"Scope records for a user context",result:"Reduced visible record scope"},
  "data-import-wizard": {topic:"Data Import Wizard",example:"Import 500 Leads",use:"Map CSV columns",result:"Records loaded in browser wizard"},
  "data-loader": {topic:"Data Loader",example:"Update 10,000 Contacts",use:"Upload CSV and map fields",result:"Bulk records updated"},
  "insert": {topic:"DML Insert",example:"Create 200 Accounts",use:"Insert in one bulk operation",result:"New records created"},
  "update": {topic:"DML Update",example:"Change Account status",use:"Update existing record ID",result:"Record fields changed"},
  "upsert": {topic:"Upsert",example:"CSV has new/existing Customers",use:"Match External_Customer_Id",result:"New inserted; existing updated"}
};

function canonicalTopic(topic) {
  return topic
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function topicAnswerMarkup(topic) {
  const answers = window.salesforceTopicAnswersBatch1 || {};
  const answer = answers[canonicalTopic(topic)];

  if (!answer) {
    const hasStudyAid =
      (window.salesforceTopicDetailsBatch1 || {})[canonicalTopic(topic)] ||
      (window.salesforceTopicDetailsBatch2 || {})[canonicalTopic(topic)] ||
      (window.salesforceTopicDetailsBatch3 || {})[canonicalTopic(topic)] ||
      (window.salesforceTopicDetailsBatch4 || {})[canonicalTopic(topic)] ||
      (window.salesforceTopicDetailsBatch5 || {})[canonicalTopic(topic)] ||
      (window.salesforceTopicDetailsRemainderStatic || {})[canonicalTopic(topic)];

    if (hasStudyAid) {
      return '<button class="topic-full-answer-button" type="button" data-inline-answer="' + topic + '">View full answer</button>';
    }

    return '<button class="topic-full-answer-button" type="button" data-inline-answer="' + topic + '">View full answer</button>';
  }

  const text = answer[answerLanguage];
  const officialSource = (answer.sources || []).find(Boolean);
  const sourceMarkup = officialSource
    ? `<strong>Official source</strong><div class="topic-sources"><a href="${officialSource}" target="_blank" rel="noopener">Open official documentation</a></div>`
    : "";

  return `
    <p>${text}</p>
    ${sourceMarkup}`;
}

function topicDetailsMarkup(topic) {
  const detail =
    (window.salesforceTopicDetailsBatch1 || {})[canonicalTopic(topic)] ||
    (window.salesforceTopicDetailsBatch2 || {})[canonicalTopic(topic)] ||
    (window.salesforceTopicDetailsBatch3 || {})[canonicalTopic(topic)] ||
    (window.salesforceTopicDetailsBatch4 || {})[canonicalTopic(topic)] ||
    (window.salesforceTopicDetailsBatch5 || {})[canonicalTopic(topic)] ||
    (window.salesforceTopicDetailsRemainderStatic || {})[canonicalTopic(topic)] ||
    (window.salesforceTopicDetailsRemainder || {})[canonicalTopic(topic)];
  if (!detail) return "";

  const examples = answerLanguage === "hinglish" ? detail.hinglish : detail.english;
  return `
    <div class="topic-detail-buttons">
      <details>
        <summary>Definition</summary>
        <p>${detail.definition}</p>
      </details>
      <details>
        <summary>Real-time nature</summary>
        <p>${detail.realtime}</p>
      </details>
      <details>
        <summary>3 Examples</summary>
        <ol>${(examples || []).map((example) => `<li>${example}</li>`).join("")}</ol>
      </details>
    </div>`;
}

function visualCategory(topic) {
  const text = topic.toLowerCase();
  if (/flow|automation|approval|process|trigger|event|integration|callout|api/.test(text)) return "flow";
  if (/security|permission|sharing|access|profile|role/.test(text)) return "security";
  if (/object|relationship|data|schema|database|field/.test(text)) return "data";
  if (/lwc|component|ui|lightning|mobile|screen/.test(text)) return "ui";
  return "concept";
}

function escapeSvgText(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function topicVisualSvg(topic) {
  const safeTopic = escapeSvgText(topic);
  const answer = (window.salesforceTopicAnswersBatch1 || {})[canonicalTopic(topic)];
  const example = topicVisualExamples[canonicalTopic(topic)] || {
    topic: topic,
    example: "Curated practical example pending",
    use: "Use case pending",
    result: "Expected result pending"
  };
  const nodeLabels = [example.topic, example.example, example.result];

  return `
    <svg viewBox="0 0 760 330" role="img" aria-label="${safeTopic} topic diagram">
      <rect width="760" height="330" rx="18" fill="#ffffff"/>
      <text x="380" y="34" text-anchor="middle" font-size="18" font-weight="700" fill="#172033">${safeTopic}</text>
      <text x="380" y="58" text-anchor="middle" font-size="12" fill="#64748b">${escapeSvgText(answer ? (answer[answerLanguage] || "").slice(0, 95) : "Curated topic example")}</text>
      <path d="M185 165 H270 M425 165 H510" stroke="#93c5fd" stroke-width="5" marker-end="url(#arrow)"/>
      ${nodeLabels.map((label, index) => {
        const x = [55, 295, 535][index];
        const heading = ["Topic", "How used", "Expected result"][index];
        const wrapped = escapeSvgText(label).split(" ").reduce((lines, word) => {
          const current = lines[lines.length - 1];
          if ((current + " " + word).length > 19) lines.push(word); else lines[lines.length - 1] = current ? current + " " + word : word;
          return lines;
        }, [""]).slice(0, 3);
        return `<rect x="${x}" y="105" width="170" height="105" rx="14" fill="${index === 1 ? "#2563eb" : "#eff6ff"}" stroke="#2563eb" stroke-width="2"/>
          <text x="${x + 85}" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="${index === 1 ? "#bfdbfe" : "#2563eb"}">${heading}</text>
          ${wrapped.map((line, lineIndex) => `<text x="${x + 85}" y="${155 + lineIndex * 17}" text-anchor="middle" font-size="12" font-weight="700" fill="${index === 1 ? "#ffffff" : "#172033"}">${line}</text>`).join("")}`;
      }).join("")}
      <defs><marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#93c5fd"/></marker></defs>
      <text x="380" y="270" text-anchor="middle" font-size="13" fill="#475569">Practical Salesforce example</text>
      <text x="380" y="295" text-anchor="middle" font-size="12" fill="#64748b">Apply → observe → verify</text>
    </svg>`;
}

function openTopicVisual(topic) {
  const modal = document.getElementById("topic-image-modal");
  document.getElementById("topic-image-title").textContent = topic;
  document.getElementById("topic-image-content").innerHTML = topicVisualSvg(topic);
  modal.hidden = false;
  document.body.classList.add("topic-modal-open");
}

function closeTopicVisual() {
  const modal = document.getElementById("topic-image-modal");
  modal.hidden = true;
  document.body.classList.remove("topic-modal-open");
}

function openFullAnswer(topic) {
  const modal = document.getElementById("topic-answer-modal");
  document.getElementById("topic-answer-title").textContent = topic;
  document.getElementById("topic-answer-content").innerHTML = `
    ${topicDetailsMarkup(topic)}
    ${topicAnswerMarkup(topic)}
  `;
  modal.hidden = false;
  document.body.classList.add("topic-modal-open");
}

function closeFullAnswer() {
  const modal = document.getElementById("topic-answer-modal");
  modal.hidden = true;
  document.body.classList.remove("topic-modal-open");
}

function trackForPart(part) {
  if (part.number <= 3) return part.number === 1 ? "fundamentals" : "admin";
  if (part.number <= 10) return "developer";
  if (part.number >= 11 && part.number <= 50) return "advanced";
  if (part.number === 51) return "cloud";
  if (part.number === 52) return "projects";
  if (part.number === 53) return "interview";
  if (part.number === 54) return "certifications";
  return "advanced";
}

function searchableText(part) {
  return [
    `Part ${part.number}`,
    part.title,
    ...part.sections.flatMap((section) => [
      section.title,
      ...section.topics,
      ...(section.architecture || []).flatMap((object) => [
        object.name,
        object.type || "",
        ...object.fields.map((field) => `${field.name} ${field.type}`)
      ])
    ])
  ].join(" ").toLowerCase();
}

function renderRoadmap() {
  const matches = roadmap.filter((part) => {
    const trackMatches = activeTrack === "all" || trackForPart(part) === activeTrack;
    const queryMatches = !activeQuery || searchableText(part).includes(activeQuery);
    return trackMatches && queryMatches;
  });

  searchMeta.textContent = `${matches.length} roadmap folder${matches.length === 1 ? "" : "s"} shown`;

  const totalTopics = roadmap.reduce((count, part) =>
    count + part.sections.reduce((sectionCount, section) => sectionCount + section.topics.length, 0), 0);
  document.getElementById("learning-folder-count").textContent = roadmap.length;
  document.getElementById("learning-topic-count").textContent = totalTopics;
  document.getElementById("learning-answer-count").textContent = "250";

  roadmapResults.innerHTML = matches.length
    ? matches.map((part) => {
      const topicCount = part.sections.reduce((count, section) => count + section.topics.length, 0);
      return `
        <article class="roadmap-folder">
          <details>
            <summary>
              <span class="roadmap-folder-icon" aria-hidden="true">▸</span>
              <span>
                <small>Part ${part.number}</small>
                <strong>${part.title}</strong>
              </span>
              <span class="roadmap-topic-count">${topicCount} topics</span>
            </summary>
            <div class="roadmap-folder-content">
              ${part.sections.map((section) => `
                <section class="roadmap-section">
                  <h3>${section.title}</h3>
                  ${part.number === 52
                    ? `<ul class="project-topic-list">${section.topics.map((topic) => `<li>${topic}</li>`).join("")}</ul>`
                    : `<div class="topic-list">${section.topics.map((topic) => `
                        <div class="topic-card">
                          <button class="topic-image-button" type="button" data-topic-image="${topic}">Visual</button>
                          <details class="topic-answer">
                            <summary>${topic}</summary>
                            <div class="topic-answer-content">
                              <button class="topic-image-button topic-image-button-inline" type="button" data-topic-image="${topic}">View topic visual</button>
                              ${topicDetailsMarkup(topic)}
                              ${topicAnswerMarkup(topic)}
                            </div>
                          </details>
                        </div>`).join("")}</div>`}
                  ${(section.architecture || []).length ? `
                    <div class="project-architecture">
                      <h4>Object Architecture</h4>
                      ${section.architecture.map((object) => `
                        <div class="project-object">
                          <strong>${object.name}</strong>
                          <small>${object.type}</small>
                          <ul>${object.fields.map((field) => `<li>${field.name} — ${field.type}</li>`).join("")}</ul>
                        </div>
                      `).join("")}
                    </div>` : ""}
                </section>
              `).join("")}
            </div>
          </details>
        </article>`;
    }).join("")
    : '<p class="learning-empty">No roadmap folders or topics match this search.</p>';
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  activeQuery = queryInput.value.trim().toLowerCase();
  renderRoadmap();
});

queryInput.addEventListener("input", () => {
  activeQuery = queryInput.value.trim().toLowerCase();
  renderRoadmap();
});

document.querySelectorAll("[data-track]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-track]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeTrack = button.dataset.track;
    renderRoadmap();
  });
});

document.querySelectorAll("[data-answer-language]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-answer-language]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    answerLanguage = button.dataset.answerLanguage;
    renderRoadmap();
  });
});

document.addEventListener("click", (event) => {
  const visualButton = event.target.closest("[data-topic-image]");
  if (visualButton) openTopicVisual(visualButton.dataset.topicImage);

  const answerButton = event.target.closest("[data-inline-answer]");
  if (answerButton) openFullAnswer(answerButton.dataset.inlineAnswer);
});

document.getElementById("topic-image-close").addEventListener("click", closeTopicVisual);
document.getElementById("topic-answer-close").addEventListener("click", closeFullAnswer);
document.getElementById("topic-image-modal").addEventListener("click", (event) => {
  if (event.target.id === "topic-image-modal") closeTopicVisual();
});
document.getElementById("topic-answer-modal").addEventListener("click", (event) => {
  if (event.target.id === "topic-answer-modal") closeFullAnswer();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeTopicVisual();
    closeFullAnswer();
  }
});

renderRoadmap();
