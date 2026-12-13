const REPORTS_KEY = "civicpulseReports";

export function getReports() {
  try {
    const value = JSON.parse(localStorage.getItem(REPORTS_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function getUserReports(userId) {
  if (!userId) return [];
  return getReports()
    .filter((report) => report.userId === userId)
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
}

export function saveReport(report) {
  const reports = getReports();
  const next = [report, ...reports];
  try {
    localStorage.setItem(REPORTS_KEY, JSON.stringify(next));
    return report;
  } catch {
    throw new Error("Browser storage is full. Try using a smaller image.");
  }
}

export function removeReport(reportId, userId) {
  const reports = getReports();
  const next = reports.filter(
    (report) => !(report.id === reportId && report.userId === userId)
  );
  localStorage.setItem(REPORTS_KEY, JSON.stringify(next));
  return next.filter((report) => report.userId === userId);
}
