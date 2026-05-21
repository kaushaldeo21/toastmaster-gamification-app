/**
 * @license
 * Copyright (c) 2014, 2025, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
import { h } from "preact";
import { useEffect, useMemo, useState } from "preact/hooks";
import { computeLeaderboard, formatMonthKey, loadSubmissions } from "../toastmastersUtils";
import { members } from "../toastmastersData";

export function AchieversPage() {
  const [monthSummaries, setMonthSummaries] = useState(() => buildSummaries());

  useEffect(() => {
    setMonthSummaries(buildSummaries());
  }, []);

  const topAchievers = useMemo(() => monthSummaries.slice(0, 6), [monthSummaries]);

  return (
    <section class="tm-page tm-achievers">
      <header class="tm-section-header">
        <p class="tm-section-kicker">Spotlight</p>
        <h1>Our Achievers</h1>
        <p>
          Celebrate Toastmasters who raised the bar in recent months. Pull up historical winners,
          explore consistent contributors, and share shout-outs in your next meeting.
        </p>
      </header>

      {topAchievers.length ? (
        <div class="tm-achievers-grid">
          {topAchievers.map(({ monthKey, winner, leaderboard }) => (
            <article class="tm-achiever-card">
              <h2>{formatMonthKey(monthKey)}</h2>
              <p class="tm-achiever-highlight">
                {winner ? `${winner.memberName} • ${winner.totalPoints} pts` : "No data yet"}
              </p>
              <ul class="tm-achiever-list">
                {leaderboard.slice(0, 3).map((entry) => (
                  <li>
                    <span class="tm-achiever-name">{entry.memberName}</span>
                    <span class="tm-achiever-score">{entry.totalPoints} pts</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      ) : (
        <div class="tm-empty-state">
          Log weekly submissions to start building the Achievers wall.
        </div>
      )}
    </section>
  );
}

type LeaderboardEntry = {
  memberId: string;
  memberName: string;
  totalPoints: number;
};

type MonthSummary = {
  monthKey: string;
  winner: LeaderboardEntry | null;
  leaderboard: LeaderboardEntry[];
};

function buildSummaries(): MonthSummary[] {
  const submissions = loadSubmissions();
  const monthKeys = Array.from(new Set(submissions.map((submission) => submission.monthKey))).sort((a, b) =>
    b.localeCompare(a)
  );

  return monthKeys.map((monthKey) => {
    const leaderboard = computeLeaderboard(submissions, monthKey);
    const leaderboardByMember = new Map(leaderboard.map((entry) => [entry.memberId, entry]));

    const entries: LeaderboardEntry[] = members.map((member) => {
      const entry = leaderboardByMember.get(member.id);
      return {
        memberId: member.id,
        memberName: member.name,
        totalPoints: entry?.totalPoints ?? 0
      };
    });

    entries.sort((a, b) => {
      if (b.totalPoints === a.totalPoints) {
        return a.memberName.localeCompare(b.memberName);
      }
      return b.totalPoints - a.totalPoints;
    });

    return {
      monthKey,
      winner: entries[0]?.totalPoints ? entries[0] : null,
      leaderboard: entries
    };
  });
}
