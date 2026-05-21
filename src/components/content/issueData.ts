/**
 * @license
 * Copyright (c) 2014, 2025, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */

export type IssueStatus =
  | "Open"
  | "In Progress"
  | "Blocked"
  | "Ready for QA"
  | "In Review";

export type IssueRecord = {
  id: string;
  key: string;
  summary: string;
  status: IssueStatus;
  labels: string[];
};

/**
 * Placeholder dataset used until the Jira integration is wired up.
 * Replace this array with data returned from the REST API once credentials are available.
 */
export const ACCESSIBILITY_ISSUES: IssueRecord[] = [
  {
    id: "26073887",
    key: "JET-78674",
    summary: "Menu button retains focus after navigation",
    status: "In Progress",
    labels: ["acc", "acc:p3"]
  },
  {
    id: "26057564",
    key: "JET-78641",
    summary: "Overflow tab removable without affordance",
    status: "Blocked",
    labels: ["acc", "acc:p3"]
  },
  {
    id: "26056667",
    key: "JET-78627",
    summary: "Icon only tab bar missing tooltip on focus",
    status: "Open",
    labels: ["acc", "acc:p3"]
  },
  {
    id: "26056614",
    key: "JET-78619",
    summary: "Truncated link tab bar tooltip missing",
    status: "In Progress",
    labels: ["acc", "acc:p3"]
  },
  {
    id: "26031023",
    key: "JET-78527",
    summary: "JAWS reads popup description twice",
    status: "Ready for QA",
    labels: ["acc", "acc:p3"]
  },
  {
    id: "26022412",
    key: "JET-78520",
    summary: "VoiceOver does not indicate selectable rows",
    status: "In Review",
    labels: ["acc", "acc:p3"]
  },
  {
    id: "26022086",
    key: "JET-78519",
    summary: "VoiceOver focus repeats results messaging",
    status: "Open",
    labels: ["acc", "acc:p3"]
  },
  {
    id: "26029331",
    key: "JET-78526",
    summary: "Message banner summary repeated twice",
    status: "Open",
    labels: ["acc", "acc:p3"]
  },
  {
    id: "25973426",
    key: "JET-78459",
    summary: "Combobox VoiceOver experience on iPad",
    status: "Blocked",
    labels: ["acc", "acc:p3", "iPad"]
  },
  {
    id: "26047946",
    key: "JET-78550",
    summary: "Text tag outline overlaps label",
    status: "Ready for QA",
    labels: ["acc", "acc:p3"]
  },
  {
    id: "25986554",
    key: "JET-78498",
    summary: "Conveyor belt loses focus at high zoom",
    status: "In Progress",
    labels: ["acc", "acc:p3"]
  },
  {
    id: "26054119",
    key: "JET-78569",
    summary: "Dialog header missing accessible name",
    status: "In Review",
    labels: ["acc", "acc:p3"]
  }
];

export type IssueStatusCount = {
  status: IssueStatus;
  count: number;
};

export function getAccessibilityIssueStatusCounts(
  issues: IssueRecord[] = ACCESSIBILITY_ISSUES
): IssueStatusCount[] {
  const counts = new Map<IssueStatus, number>();

  issues
    .filter(({ labels }) => labels.includes("acc"))
    .forEach(({ status }) => {
      counts.set(status, (counts.get(status) ?? 0) + 1);
    });

  return Array.from(counts.entries()).map(([status, count]) => ({
    status,
    count
  }));
}
