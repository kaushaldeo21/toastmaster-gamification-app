import { members, roles } from "./toastmastersData";

export const SPEAKER_ROLE_ID = "speaker";
export const SPEECH_EVALUATOR_ROLE_ID = "speech-evaluator";

export type LeaderboardItem = {
  memberId: string;
  memberName: string;
  totalPoints: number;
};

export type Submission = {
  id: string;
  week: string;
  meetingDate: string;
  monthKey: string;
  submittedAt: string;
  roleAssignments: RoleAssignment[];
};

export type RoleAssignment = {
  roleId: string;
  memberId: string;
};

const STORAGE_KEY = "toastmasters-weekly-submissions";

export function loadSubmissions(): Submission[] {
  if (!canUseLocalStorage()) {
    return [];
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(isSubmission);
  } catch (error) {
    console.error("Unable to load Toastmasters submissions", error);
    return [];
  }
}

export function saveSubmissions(submissions: Submission[]): void {
  if (!canUseLocalStorage()) {
    return;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
}

function isSubmission(value: unknown): value is Submission {
  if (!value || typeof value !== "object") {
    return false;
  }
  const candidate = value as Submission;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.week === "string" &&
    typeof candidate.meetingDate === "string" &&
    typeof candidate.monthKey === "string" &&
    typeof candidate.submittedAt === "string" &&
    Array.isArray(candidate.roleAssignments) &&
    candidate.roleAssignments.every(isRoleAssignment)
  );
}

function isRoleAssignment(value: unknown): value is RoleAssignment {
  if (!value || typeof value !== "object") {
    return false;
  }
  const candidate = value as RoleAssignment;
  return (
    typeof candidate.roleId === "string" && typeof candidate.memberId === "string"
  );
}

function getRolePoints(roleId: string): number {
  const role = roles.find((entry) => entry.id === roleId);
  return role?.points ?? 0;
}

function getMemberName(memberId: string): string {
  return members.find((member) => member.id === memberId)?.name ?? memberId;
}

export function getMonthKeyFromDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${date.getFullYear()}-${month}`;
}

export function formatMonthKey(monthKey: string): string {
  const [yearStr, monthStr] = monthKey.split("-");
  const year = Number(yearStr);
  const monthIndex = Number(monthStr) - 1;
  if (Number.isNaN(year) || Number.isNaN(monthIndex)) {
    return monthKey;
  }
  const formatter = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric"
  });
  return formatter.format(new Date(year, monthIndex, 1));
}

export function computeLeaderboard(
  submissions: Submission[],
  monthFilter?: string
): LeaderboardItem[] {
  const totals = new Map<string, LeaderboardItem>();

  submissions.forEach((submission) => {
    if (monthFilter && submission.monthKey !== monthFilter) {
      return;
    }
    submission.roleAssignments.forEach(({ memberId, roleId }) => {
      const points = getRolePoints(roleId);
      if (!points) {
        return;
      }
      const existing = totals.get(memberId);
      if (existing) {
        existing.totalPoints += points;
      } else {
        totals.set(memberId, {
          memberId,
          memberName: getMemberName(memberId),
          totalPoints: points
        });
      }
    });
  });

  return Array.from(totals.values()).sort((a, b) => b.totalPoints - a.totalPoints);
}

export function upsertSubmission(
  submissions: Submission[],
  newSubmission: Submission
): Submission[] {
  const next = submissions.filter(
    (submission) =>
      submission.week !== newSubmission.week ||
      submission.monthKey !== newSubmission.monthKey
  );
  next.push(newSubmission);
  return next.sort(
    (a, b) => new Date(a.meetingDate).getTime() - new Date(b.meetingDate).getTime()
  );
}

function canUseLocalStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}
