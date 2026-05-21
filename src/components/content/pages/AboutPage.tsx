/**
 * @license
 * Copyright (c) 2014, 2025, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
import { h } from "preact";

export function AboutPage() {
  return (
    <section class="tm-page tm-about">
      <header class="tm-section-header">
        <p class="tm-section-kicker">Who We Are</p>
        <h1>About BCU Toastmasters Club</h1>
        <p>
          BCU Toastmasters Club empowers members to build confident communication and leadership skills.
          We meet weekly to practise prepared speeches, impromptu speaking, and constructive feedback in a supportive environment.
        </p>
      </header>

      <div class="tm-about-grid">
        <article class="tm-about-card">
          <h2>Our Mission</h2>
          <p>
            Create a safe space for members to experiment, learn, and shine. Every role—from Timer to Toastmaster of the Day—contributes to memorable meetings.
          </p>
        </article>
        <article class="tm-about-card">
          <h2>Meeting Rhythm</h2>
          <p>
            We meet every week with a balance of prepared speeches, evaluations, and Table Topics. Rotating roles keeps the club dynamic and inclusive.
          </p>
        </article>
        <article class="tm-about-card">
          <h2>Why This App?</h2>
          <p>
            The tracker streamlines weekly submissions, tracks points automatically, and spotlights members making an impact month after month.
          </p>
        </article>
      </div>
    </section>
  );
}
