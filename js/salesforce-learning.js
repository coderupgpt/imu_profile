const roadmap = window.salesforceRoadmap || [];

const searchForm = document.querySelector("#learning-search");
const queryInput = document.querySelector("#learning-query");
const searchMeta = document.querySelector("#learning-search-meta");
const roadmapResults = document.querySelector("#roadmap-results");

let activeTrack = "all";
let activeQuery = "";
let answerLanguage = "english";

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

    return "";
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
    (window.salesforceTopicDetailsInterview || {})[canonicalTopic(topic)] ||
    (window.salesforceTopicDetailsCurated || {})[canonicalTopic(topic)] ||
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
                          <details class="topic-answer">
                            <summary>${topic}</summary>
                            <div class="topic-answer-content">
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

renderRoadmap();
