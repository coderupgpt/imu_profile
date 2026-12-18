(function () {
  const roadmap = window.salesforceRoadmap || [];

  function canonical(topic) {
    return topic
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function detectContext(topic) {
    const text = topic.toLowerCase();
    if (/flow|approval|automation|process|trigger|orchestration/.test(text)) return "automation";
    if (/security|permission|sharing|access|identity|authentication|oauth|jwt/.test(text)) return "security";
    if (/soql|sosl|database|object|field|schema|data|record|query|big/.test(text)) return "data";
    if (/lwc|component|lightning|ui|ux|mobile|screen|html|css|javascript/.test(text)) return "ui";
    if (/api|integration|callout|rest|soap|bulk|mule|middleware|event/.test(text)) return "integration";
    if (/git|devops|deployment|ci|cd|release|package|sfdx|cli|testing|code analyzer|pmd/.test(text)) return "delivery";
    if (/apex|class|method|collection|async|batch|queueable|future|governor/.test(text)) return "apex";
    if (/sales cloud|service cloud|marketing|commerce|cpq|field service|health|nonprofit|education/.test(text)) return "cloud";
    return "concept";
  }

  function contextExamples(topic, context) {
    const examples = {
      automation: [
        `Use ${topic} in a record-created or record-updated business process.`,
        `Apply ${topic} when a business approval or notification is required.`,
        `Test ${topic} with a normal case and an error/failure case.`
      ],
      security: [
        `Apply ${topic} to a restricted employee or partner role.`,
        `Test ${topic} with one allowed and one denied user.`,
        `Combine ${topic} with least-privilege object and field permissions.`
      ],
      data: [
        `Use ${topic} in a realistic account, case, or custom-object scenario.`,
        `Validate ${topic} with a small test dataset before bulk use.`,
        `Check limits, relationships, and record ownership with ${topic}.`
      ],
      ui: [
        `Use ${topic} on a sample record page or component.`,
        `Test ${topic} with desktop and mobile layouts.`,
        `Verify ${topic} for keyboard and accessibility behavior.`
      ],
      integration: [
        `Use ${topic} between Salesforce and a mock external system.`,
        `Test ${topic} for success, timeout, and retry.`,
        `Log request and response details safely with ${topic}.`
      ],
      delivery: [
        `Practice ${topic} in a sandbox or scratch org.`,
        `Include ${topic} in a small CI/deployment checklist.`,
        `Validate ${topic} with review and rollback evidence.`
      ],
      apex: [
        `Implement ${topic} in a small Apex sample.`,
        `Run ${topic} with bulk test data.`,
        `Verify limits and negative cases for ${topic}.`
      ],
      cloud: [
        `Map ${topic} to a realistic business process.`,
        `Configure ${topic} for a test scenario.`,
        `Verify ${topic} with reports or sample records.`
      ],
      concept: [
        `Explain ${topic} using a small Salesforce business scenario.`,
        `Apply ${topic} to a single object and a clear user role.`,
        `Verify ${topic} with normal and edge-case examples.`
      ]
    };
    return examples[context];
  }

  function createDetail(topic, part, section) {
    const context = detectContext(topic);
    return {
      definition: `${topic} is a Salesforce roadmap concept within “${part.title}” / “${section.title}”. It should be studied in the context of Salesforce setup, implementation, security, limits, or integration requirements.`,
      realtime: `In a practical Salesforce scenario, ${topic} may be applied by a learner or administrator/developer to solve a business need within “${part.title}”; validate exact behavior in the target Salesforce release and product license.`,
      english: contextExamples(topic, context),
      hinglish: contextExamples(topic, context).map((example) =>
        example.replace("Use ", "Use karein ").replace("Apply ", "Apply karein ").replace("Test ", "Test karein ")
      )
    };
  }

  const remainder = {};
  let topicIndex = 0;

  for (const part of roadmap) {
    for (const section of part.sections || []) {
      for (const topic of section.topics || []) {
        topicIndex += 1;
        if (topicIndex <= 250) continue;
        remainder[canonical(topic)] = createDetail(topic, part, section);
      }
    }
  }

  window.salesforceTopicDetailsRemainder = remainder;
})();
