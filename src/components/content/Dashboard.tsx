/**
 * @license
 * Copyright (c) 2014, 2025, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
import { h } from "preact";
import type { JSX } from "preact";
import { useEffect, useMemo, useState } from "preact/hooks";
import type { ToastmasterRole } from "./toastmastersData";
import { members, roles } from "./toastmastersData";
import {
  SPEAKER_ROLE_ID,
  SPEECH_EVALUATOR_ROLE_ID,
  computeLeaderboard,
  formatMonthKey,
  getMonthKeyFromDate,
  loadSubmissions,
  saveSubmissions,
  upsertSubmission
} from "./toastmastersUtils";
import type { RoleAssignment, Submission } from "./toastmastersUtils";

type RoleSelectionMap = Record<string, string>;

type FormStatus = {
  type: "success" | "error";
  message: string;
};

type SpeakerPairFormRow = {
  key: string;
  speakerId: string;
  evaluatorId: string;
};

const weekOptions = ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"];
const DYNAMIC_ROLE_IDS = new Set([SPEAKER_ROLE_ID, SPEECH_EVALUATOR_ROLE_ID]);
let speakerPairRowCounter = 0;
const MIN_SPEAKER_ROWS = 2;

export function Dashboard() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [hasHydrated, setHasHydrated] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState<string>("");
  const [formMeetingDate, setFormMeetingDate] = useState<string>(() =>
    formatDateForInput(new Date())
  );
  const [formWeek, setFormWeek] = useState<string>(() =>
    getWeekLabelForDate(formatDateForInput(new Date()))
  );
  const [weekAuto, setWeekAuto] = useState(true);

  const baseRoles = useMemo(
    () => roles.filter((role) => !role.hidden && !DYNAMIC_ROLE_IDS.has(role.id)),
    []
  );

  const [roleSelections, setRoleSelections] = useState<RoleSelectionMap>(() =>
    createEmptyRoleSelections(baseRoles)
  );
const [speakerPairs, setSpeakerPairs] = useState<SpeakerPairFormRow[]>(() =>
    createInitialSpeakerPairs()
  );
  const [editingSubmissionId, setEditingSubmissionId] = useState<string | null>(
    null
  );
  const [formStatus, setFormStatus] = useState<FormStatus | null>(null);

  const roleLookup = useMemo(() => new Map(roles.map((role) => [role.id, role])), []);
  const memberLookup = useMemo(
    () => new Map(members.map((member) => [member.id, member.name])),
    []
  );

  useEffect(() => {
    const stored = loadSubmissions();
    setSubmissions(stored);
    setHasHydrated(true);
    if (stored.length) {
      const latest = getLatestMonthKey(stored);
      setSelectedMonth(latest ?? getMonthKeyFromDate(new Date()));
    } else {
      setSelectedMonth(getMonthKeyFromDate(new Date()));
    }
  }, []);

  useEffect(() => {
    if (!hasHydrated) {
      return;
    }
    saveSubmissions(submissions);
  }, [hasHydrated, submissions]);

  const monthOptions = useMemo(() => {
    const keys = new Set<string>();
    submissions.forEach((submission) => {
      keys.add(submission.monthKey);
    });
    const sorted = Array.from(keys).sort((a, b) => a.localeCompare(b));
    if (!sorted.length) {
      sorted.push(getMonthKeyFromDate(new Date()));
    }
    return sorted;
  }, [submissions]);

  useEffect(() => {
    setSelectedMonth((current) => {
      if (current && monthOptions.includes(current)) {
        return current;
      }
      return monthOptions[monthOptions.length - 1] ?? current;
    });
  }, [monthOptions]);

  const monthlyLeaderboard = useMemo(() => {
    if (!selectedMonth) {
      return [];
    }
    const leaderboard = computeLeaderboard(submissions, selectedMonth);
    const leaderboardByMember = new Map(
      leaderboard.map((entry) => [entry.memberId, entry])
    );
    return members
      .map((member) => {
        const entry = leaderboardByMember.get(member.id);
        return {
          memberId: member.id,
          memberName: member.name,
          totalPoints: entry?.totalPoints ?? 0
        };
      })
      .sort((a, b) => {
        if (b.totalPoints === a.totalPoints) {
          return a.memberName.localeCompare(b.memberName);
        }
        return b.totalPoints - a.totalPoints;
      });
  }, [members, selectedMonth, submissions]);

  const monthlyWinner = useMemo(() => {
    return monthlyLeaderboard.find((entry) => entry.totalPoints > 0) ?? null;
  }, [monthlyLeaderboard]);

  const monthSubmissions = useMemo(() => {
    if (!selectedMonth) {
      return [];
    }
    return submissions
      .filter((submission) => submission.monthKey === selectedMonth)
      .slice()
      .sort((a, b) =>
        new Date(a.meetingDate).getTime() - new Date(b.meetingDate).getTime()
      );
  }, [selectedMonth, submissions]);

  const historicalWinners = useMemo(() => {
    const monthKeys = new Set(submissions.map((submission) => submission.monthKey));
    return Array.from(monthKeys)
      .sort((a, b) => a.localeCompare(b))
      .map((monthKey) => {
        const leaderboard = computeLeaderboard(submissions, monthKey);
        const winner = leaderboard[0] ?? null;
        return {
          monthKey,
          winner,
          leaderboard
        };
      });
  }, [submissions]);

  const handleMeetingDateChange = (
    event: JSX.TargetedEvent<HTMLInputElement, Event>
  ) => {
    const value = event.currentTarget.value;
    setFormMeetingDate(value);
    if (weekAuto) {
      setFormWeek(getWeekLabelForDate(value));
    }
  };

  const handleWeekChange = (
    event: JSX.TargetedEvent<HTMLSelectElement, Event>
  ) => {
    setWeekAuto(false);
    setFormWeek(event.currentTarget.value);
  };

  const handleRoleChange = (
    roleId: string,
    event: JSX.TargetedEvent<HTMLSelectElement, Event>
  ) => {
    const value = event.currentTarget.value;
    setRoleSelections((previous) => ({ ...previous, [roleId]: value }));
  };

  const handleSpeakerPairChange = (
    rowKey: string,
    field: "speakerId" | "evaluatorId",
    event: JSX.TargetedEvent<HTMLSelectElement, Event>
  ) => {
    const value = event.currentTarget.value;
    setSpeakerPairs((previous) =>
      previous.map((row) =>
        row.key === rowKey ? { ...row, [field]: value } : row
      )
    );
  };

  const handleAddSpeakerPair = () => {
    setSpeakerPairs((previous) => [...previous, createSpeakerPairRow()]);
  };

  const handleRemoveSpeakerPair = (rowKey: string) => {
    setSpeakerPairs((previous) => {
      if (previous.length <= MIN_SPEAKER_ROWS) {
        return previous;
      }
      return previous.filter((row) => row.key !== rowKey);
    });
  };

  const handleMonthChange = (
    event: JSX.TargetedEvent<HTMLSelectElement, Event>
  ) => {
    setSelectedMonth(event.currentTarget.value);
  };

  const handleResetForm = () => {
    setEditingSubmissionId(null);
    setRoleSelections(createEmptyRoleSelections(baseRoles));
    setSpeakerPairs(createInitialSpeakerPairs());
    setWeekAuto(true);
    setFormStatus(null);
  };

  const handleLoadSubmission = (submission: Submission) => {
    setEditingSubmissionId(submission.id);
    setFormMeetingDate(formatDateForInput(new Date(submission.meetingDate)));
    setFormWeek(submission.week);
    setWeekAuto(false);
    setSelectedMonth(submission.monthKey);

    const selections = createEmptyRoleSelections(baseRoles);
    submission.roleAssignments.forEach(({ roleId, memberId }) => {
      if (Object.prototype.hasOwnProperty.call(selections, roleId)) {
        selections[roleId] = memberId;
      }
    });
    setRoleSelections(selections);
    setSpeakerPairs(
      buildSpeakerPairsFromAssignments(submission.roleAssignments)
    );
    setFormStatus({
      type: "success",
      message: `Loaded ${submission.week} for ${formatMonthKey(
        submission.monthKey
      )}. Update the assignments and save to overwrite.`
    });
  };

  const handleSubmit = (event: Event) => {
    event.preventDefault();
    setFormStatus(null);

    if (!formMeetingDate) {
      setFormStatus({
        type: "error",
        message: "Select the meeting date before saving the week."
      });
      return;
    }

    const meetingDate = new Date(`${formMeetingDate}T00:00:00`);
    if (Number.isNaN(meetingDate.getTime())) {
      setFormStatus({
        type: "error",
        message: "The meeting date is not valid."
      });
      return;
    }

    const baseAssignments = baseRoles
      .map((role) => {
        const memberId = roleSelections[role.id];
        return memberId ? { roleId: role.id, memberId } : null;
      })
      .filter((assignment): assignment is RoleAssignment => assignment !== null);

    const speechAssignments = speakerPairs.flatMap((row) => {
      const assignments: RoleAssignment[] = [];
      if (row.speakerId) {
        assignments.push({ roleId: SPEAKER_ROLE_ID, memberId: row.speakerId });
      }
      if (row.evaluatorId) {
        assignments.push({
          roleId: SPEECH_EVALUATOR_ROLE_ID,
          memberId: row.evaluatorId
        });
      }
      return assignments;
    });

    const combinedAssignments = [...baseAssignments, ...speechAssignments];

    if (!combinedAssignments.length) {
      setFormStatus({
        type: "error",
        message: "Assign at least one role before submitting."
      });
      return;
    }

    const monthKey = getMonthKeyFromDate(meetingDate);
    const submissionId =
      editingSubmissionId ?? createSubmissionId(monthKey, formWeek);

    const submission: Submission = {
      id: submissionId,
      week: formWeek,
      meetingDate: meetingDate.toISOString(),
      monthKey,
      submittedAt: new Date().toISOString(),
      roleAssignments: combinedAssignments
    };

    const next = upsertSubmission(submissions, submission);
    setSubmissions(next);
    setSelectedMonth(monthKey);
    setEditingSubmissionId(null);
    setRoleSelections(createEmptyRoleSelections(baseRoles));
    setSpeakerPairs(createInitialSpeakerPairs());
    setWeekAuto(true);
    setFormStatus({
      type: "success",
      message: "Weekly roles saved. The leaderboard has been refreshed."
    });
  };

  return (
    <div class="oj-web-applayout-max-width oj-web-applayout-content">
      <div class="oj-sm-padding-6x-horizontal oj-sm-padding-4x-vertical oj-sm-display-flex oj-sm-flex-direction-column oj-sm-gap-4x">
        <header class="oj-sm-display-flex oj-sm-flex-direction-column oj-sm-gap-2x">
          <p class="oj-typography-body-sm oj-text-color-secondary">
            Toastmasters • Monthly Recognition Tracker
          </p>
          <h1 class="oj-typography-heading-sm oj-sm-margin-0">
            Toastmaster of the Month Dashboard
          </h1>
          <p class="oj-typography-body-sm oj-sm-margin-0">
            Capture the weekly crew, award points for every role, and instantly see who leads the month.
          </p>
        </header>

        {formStatus && (
          <div class={`tm-alert tm-alert-${formStatus.type}`} role="status">
            {formStatus.message}
          </div>
        )}

        <section class="oj-panel oj-sm-padding-4x oj-sm-display-flex oj-sm-flex-direction-column oj-sm-gap-4x">
          <div class="oj-sm-display-flex oj-sm-flex-direction-column oj-sm-gap-1x">
            <h6 class="oj-typography-heading-2xs oj-sm-margin-0">
              Weekly Role Submission
            </h6>
            <p class="oj-typography-body-sm oj-text-color-secondary oj-sm-margin-0">
              Fill in who took each role for the weekly meeting. Saving replaces any prior entry for the same month and week.
            </p>
          </div>

          <form class="tm-form" onSubmit={handleSubmit}>
            <div class="tm-form-grid">
              <label class="tm-field">
                <span class="tm-field-label">Meeting date</span>
                <input
                  class="tm-input"
                  type="date"
                  value={formMeetingDate}
                  onInput={handleMeetingDateChange}
                  required
                />
              </label>

              <label class="tm-field">
                <span class="tm-field-label">Week label</span>
                <select
                  class="tm-input"
                  value={formWeek}
                  onChange={handleWeekChange}
                >
                  {weekOptions.map((option) => (
                    <option value={option}>{option}</option>
                  ))}
                </select>
              </label>

              {editingSubmissionId && (
                <div class="tm-editing-pill">Editing existing entry</div>
              )}
            </div>

            <div class="tm-speaker-section">
              <div class="tm-speaker-header">
                <h3 class="tm-speaker-title">Speakers and Evaluators</h3>
                <p class="tm-speaker-help">
                  Log each prepared speech and its evaluator for the meeting. Start with two rows and add more as needed.
                </p>
              </div>

              {speakerPairs.map((row, index) => (
                <div class="tm-speaker-row">
                  <label class="tm-field">
                    <span class="tm-field-label">Speaker {index + 1}</span>
                    <select
                      class="tm-input"
                      value={row.speakerId}
                      onChange={(event) =>
                        handleSpeakerPairChange(row.key, "speakerId", event)
                      }
                    >
                      <option value="">Select speaker</option>
                      {members.map((member) => (
                        <option value={member.id}>{member.name}</option>
                      ))}
                    </select>
                  </label>

                  <label class="tm-field">
                    <span class="tm-field-label">Evaluator {index + 1}</span>
                    <select
                      class="tm-input"
                      value={row.evaluatorId}
                      onChange={(event) =>
                        handleSpeakerPairChange(row.key, "evaluatorId", event)
                      }
                    >
                      <option value="">Select evaluator</option>
                      {members.map((member) => (
                        <option value={member.id}>{member.name}</option>
                      ))}
                    </select>
                  </label>

                  {speakerPairs.length > MIN_SPEAKER_ROWS && (
                    <button
                      type="button"
                      class="tm-link-button tm-remove-speaker"
                      onClick={() => handleRemoveSpeakerPair(row.key)}
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}

              <button
                type="button"
                class="tm-button tm-button-secondary tm-add-speaker"
                onClick={handleAddSpeakerPair}
              >
                Add speaker & evaluator
              </button>
            </div>

            <div class="tm-role-grid">
              {baseRoles.map((role) => (
                <label class="tm-field tm-field-role">
                  <span class="tm-field-label">
                    {role.label}
                    <span class="tm-field-points">{role.points} pts</span>
                  </span>
                  <select
                    class="tm-input"
                    value={roleSelections[role.id]}
                    onChange={(event) => handleRoleChange(role.id, event)}
                  >
                    <option value="">Select member</option>
                    {members.map((member) => (
                      <option value={member.id}>{member.name}</option>
                    ))}
                  </select>
                </label>
              ))}
            </div>

            <div class="tm-button-row">
              {editingSubmissionId && (
                <button
                  type="button"
                  class="tm-button tm-button-secondary"
                  onClick={handleResetForm}
                >
                  Cancel edit
                </button>
              )}
              <button type="submit" class="tm-button tm-button-primary">
                Save week
              </button>
            </div>
          </form>
        </section>

        <section class="oj-panel oj-sm-padding-4x oj-sm-display-flex oj-sm-flex-direction-column oj-sm-gap-4x">
          <div class="oj-sm-display-flex oj-sm-flex-wrap-wrap oj-sm-gap-2x oj-sm-align-items-center">
            <h2 class="oj-typography-heading-2xs oj-sm-margin-0">
              Monthly Leaderboard
            </h2>
            <select
              class="tm-input tm-month-select"
              value={selectedMonth}
              onChange={handleMonthChange}
            >
              {monthOptions.map((option) => (
                <option value={option}>{formatMonthKey(option)}</option>
              ))}
            </select>
            <span class="tm-month-label">{formatMonthKey(selectedMonth)}</span>
          </div>

          {monthlyWinner ? (
            <div class="tm-winner-card">
              <div class="tm-winner-heading">Toastmaster of the Month</div>
              <div class="tm-winner-name">{monthlyWinner.memberName}</div>
              <div class="tm-winner-points">
                {monthlyWinner.totalPoints} points
              </div>
            </div>
          ) : (
            <div class="tm-empty-state">
              Add weekly role submissions to see who leads this month.
            </div>
          )}

          <table class="tm-table" aria-label="Monthly leaderboard">
            <thead>
              <tr>
                <th scope="col">Rank</th>
                <th scope="col">Member</th>
                <th scope="col">Points</th>
              </tr>
            </thead>
            <tbody>
              {monthlyLeaderboard.map((entry, index) => (
                <tr>
                  <td>{index + 1}</td>
                  <td>{entry.memberName}</td>
                  <td>{entry.totalPoints}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section class="oj-panel oj-sm-padding-4x oj-sm-display-flex oj-sm-flex-direction-column oj-sm-gap-4x">
          <div class="oj-sm-display-flex oj-sm-flex-direction-column oj-sm-gap-1x">
            <h2 class="oj-typography-heading-2xs oj-sm-margin-0">
              Submission History
            </h2>
            <p class="oj-typography-body-sm oj-text-color-secondary oj-sm-margin-0">
              Review the meetings captured for {formatMonthKey(selectedMonth)}. Load a week to make corrections.
            </p>
          </div>

          {monthSubmissions.length ? (
            <table class="tm-table" aria-label="Weekly submissions">
              <thead>
                <tr>
                  <th scope="col">Week</th>
                  <th scope="col">Meeting date</th>
                  <th scope="col">Roles captured</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {monthSubmissions.map((submission) => (
                  <tr>
                    <td>{submission.week}</td>
                    <td>{formatMeetingDate(submission.meetingDate)}</td>
                    <td class="tm-role-summary">
                      {formatSubmissionSummary(
                        submission.roleAssignments,
                        memberLookup,
                        roleLookup
                      )}
                    </td>
                    <td>
                      <button
                        type="button"
                        class="tm-link-button"
                        onClick={() => handleLoadSubmission(submission)}
                      >
                        Edit week
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div class="tm-empty-state">
              No weeks recorded for this month yet.
            </div>
          )}
        </section>

        <section class="oj-panel oj-sm-padding-4x oj-sm-display-flex oj-sm-flex-direction-column oj-sm-gap-4x">
          <div class="oj-sm-display-flex oj-sm-flex-direction-column oj-sm-gap-1x">
            <h2 class="oj-typography-heading-2xs oj-sm-margin-0">
              Historical Toastmasters of the Month
            </h2>
            <p class="oj-typography-body-sm oj-text-color-secondary oj-sm-margin-0">
              Snapshot of prior months and their leading members.
            </p>
          </div>

          {historicalWinners.length ? (
            <table class="tm-table" aria-label="Historical winners">
              <thead>
                <tr>
                  <th scope="col">Month</th>
                  <th scope="col">Toastmaster of the Month</th>
                  <th scope="col">Points</th>
                </tr>
              </thead>
              <tbody>
                {historicalWinners.map(({ monthKey, winner }) => (
                  <tr>
                    <td>{formatMonthKey(monthKey)}</td>
                    <td>{winner ? winner.memberName : "No data"}</td>
                    <td>{winner ? winner.totalPoints : 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div class="tm-empty-state">
              Once you log meetings, monthly winners will appear here automatically.
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function createEmptyRoleSelections(roleList: readonly ToastmasterRole[]): RoleSelectionMap {
  const selections: RoleSelectionMap = {};
  roleList.forEach((role) => {
    selections[role.id] = "";
  });
  return selections;
}

function createSpeakerPairRow(
  speakerId = "",
  evaluatorId = ""
): SpeakerPairFormRow {
  speakerPairRowCounter += 1;
  return {
    key: `speaker-pair-${speakerPairRowCounter}`,
    speakerId,
    evaluatorId
  };
}

function createInitialSpeakerPairs(): SpeakerPairFormRow[] {
  return Array.from({ length: MIN_SPEAKER_ROWS }, () => createSpeakerPairRow());
}

function buildSpeakerPairsFromAssignments(
  assignments: RoleAssignment[]
): SpeakerPairFormRow[] {
  const speakers = assignments.filter((assignment) => assignment.roleId === SPEAKER_ROLE_ID);
  const evaluators = assignments.filter(
    (assignment) => assignment.roleId === SPEECH_EVALUATOR_ROLE_ID
  );
  const count = Math.max(
    MIN_SPEAKER_ROWS,
    Math.max(speakers.length, evaluators.length)
  );
  const rows: SpeakerPairFormRow[] = [];
  for (let index = 0; index < count; index += 1) {
    rows.push(
      createSpeakerPairRow(
        speakers[index]?.memberId ?? "",
        evaluators[index]?.memberId ?? ""
      )
    );
  }
  return rows;
}

function createSubmissionId(monthKey: string, week: string): string {
  return `${monthKey}-${week.toLowerCase().replace(/\s+/g, '-')}`;
}

function getLatestMonthKey(submissions: Submission[]): string | undefined {
  if (!submissions.length) {
    return undefined;
  }
  const sorted = submissions
    .slice()
    .sort(
      (a, b) => new Date(b.meetingDate).getTime() - new Date(a.meetingDate).getTime()
    );
  return sorted[0]?.monthKey;
}

function formatDateForInput(date: Date): string {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60 * 1000);
  return local.toISOString().slice(0, 10);
}

function getWeekLabelForDate(dateValue: string): string {
  if (!dateValue) {
    return weekOptions[0];
  }
  const date = new Date(`${dateValue}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    return weekOptions[0];
  }
  const weekNumber = Math.min(5, Math.max(1, Math.ceil(date.getDate() / 7)));
  return `Week ${weekNumber}`;
}

function formatMeetingDate(value: string): string {
  const formatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return formatter.format(date);
}

function formatSubmissionSummary(
  assignments: RoleAssignment[],
  memberLookup: Map<string, string>,
  roleLookup: Map<string, ToastmasterRole>
): string {
  const speakers = assignments.filter(
    (assignment) => assignment.roleId === SPEAKER_ROLE_ID
  );
  const evaluators = assignments.filter(
    (assignment) => assignment.roleId === SPEECH_EVALUATOR_ROLE_ID
  );
  const otherAssignments = assignments.filter(
    (assignment) =>
      assignment.roleId !== SPEAKER_ROLE_ID &&
      assignment.roleId !== SPEECH_EVALUATOR_ROLE_ID
  );

  const parts: string[] = [];
  const pairCount = Math.max(speakers.length, evaluators.length);
  for (let index = 0; index < pairCount; index += 1) {
    const speakerId = speakers[index]?.memberId ?? "";
    const evaluatorId = evaluators[index]?.memberId ?? "";
    if (!speakerId && !evaluatorId) {
      continue;
    }
    const speakerName = memberLookup.get(speakerId) ?? speakerId;
    const evaluatorName = memberLookup.get(evaluatorId) ?? evaluatorId;
    const label = evaluatorId
      ? `Speaker ${index + 1}: ${speakerName} (Evaluator: ${evaluatorName})`
      : `Speaker ${index + 1}: ${speakerName}`;
    parts.push(label);
  }

  otherAssignments.forEach(({ roleId, memberId }) => {
    const role = roleLookup.get(roleId);
    const memberName = memberLookup.get(memberId) ?? memberId;
    if (role) {
      parts.push(`${role.label}: ${memberName}`);
    } else {
      parts.push(memberName);
    }
  });

  return parts.join(" • ");
}
