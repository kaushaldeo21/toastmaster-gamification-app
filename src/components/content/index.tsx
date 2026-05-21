/**
 * @license
 * Copyright (c) 2014, 2025, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
import { h } from "preact";
import { useMemo } from "preact/hooks";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { RewardsPage } from "./pages/RewardsPage";
import { AchieversPage } from "./pages/AchieversPage";

export type PageId = "home" | "about" | "rewards" | "achievers";

type PageRender = (navigate: (page: PageId) => void) => h.JSX.Element;

export type PageDefinition = {
  id: PageId;
  label: string;
  render: PageRender;
};

export const PAGE_DEFINITIONS: readonly PageDefinition[] = [
  { id: "home", label: "Home", render: (navigate) => <HomePage onNavigate={navigate} /> },
  { id: "about", label: "About Us", render: () => <AboutPage /> },
  {
    id: "rewards",
    label: "Rewards and Recognition",
    render: () => <RewardsPage />
  },
  {
    id: "achievers",
    label: "Our Achievers",
    render: () => <AchieversPage />
  }
] as const;

type ContentProps = Readonly<{
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}>;

export function Content({ activePage, onNavigate }: ContentProps) {
  const activeDefinition = useMemo(
    () => PAGE_DEFINITIONS.find((definition) => definition.id === activePage),
    [activePage]
  );

  return (
    <main class="tm-app-shell">
      <div class="tm-page-container oj-web-applayout-max-width">
        {activeDefinition ? activeDefinition.render(onNavigate) : null}
      </div>
    </main>
  );
}
