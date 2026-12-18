(function () {
  const roadmap = window.salesforceRoadmap || [];
  const topics = roadmap.flatMap((part) =>
    (part.sections || []).flatMap((section) => section.topics || [])
  );

  const ranges = [
    { start: 1, end: 250, label: "Curated batches", status: "Curated detail data available" },
    { start: 251, end: 500, label: "Remainder 251-500", status: "Scalable study aid; not exact docs-mapped" },
    { start: 501, end: 1000, label: "Remainder 501-1000", status: "Scalable study aid; not exact docs-mapped" },
    { start: 1001, end: 1500, label: "Remainder 1001-1500", status: "Scalable study aid; not exact docs-mapped" },
    { start: 1501, end: 1577, label: "Remainder 1501-1577", status: "Scalable study aid; not exact docs-mapped" }
  ].map((range) => ({
    ...range,
    availableTopics: Math.max(0, Math.min(range.end, topics.length) - range.start + 1)
  }));

  window.salesforceTopicRangeStatus = {
    totalTopics: topics.length,
    ranges
  };
})();
