/**
 * @license
 * Copyright (c) 2014, 2025, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
import { h } from "preact";
import type { PageId } from "../index";

type Props = {
  onNavigate: (page: PageId) => void;
};

export function HomePage({ onNavigate }: Props) {
  return (
    <section class="tm-home">
      <header class="tm-home-hero">
        <p class="tm-section-kicker">BCU Toastmasters Club</p>
        <h1 class="tm-home-title">Level up your speaking, one meeting at a time.</h1>
        <p class="tm-home-subtitle">
          Track weekly meeting roles, celebrate members, and discover the stories that make our club thrive.
        </p>
        <div class="tm-home-actions">
          <button
            type="button"
            class="tm-button tm-button-primary"
            onClick={() => onNavigate("rewards")}
          >
            View Rewards and Recognition
          </button>
          <button
            type="button"
            class="tm-button tm-button-secondary"
            onClick={() => onNavigate("about")}
          >
            Learn About Us
          </button>
        </div>
      </header>

      <section class="tm-home-highlights">
        <article class="tm-home-card">
          <h2>Weekly Role Submission</h2>
          <p>Submit meeting rosters in minutes and keep every role accounted for.</p>
        </article>
        <article class="tm-home-card">
          <h2>Leaderboard Insights</h2>
          <p>Instantly see who leads the month and recognize consistent contributors.</p>
        </article>
        <article class="tm-home-card">
          <h2>Club Achievements</h2>
          <p>Spotlight award winners, education milestones, and community impact.</p>
        </article>
      </section>
    </section>
  );
}
