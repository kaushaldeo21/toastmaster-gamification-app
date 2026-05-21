/**
 * @license
 * Copyright (c) 2014, 2025, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
import { h } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import * as ResponsiveUtils from "ojs/ojresponsiveutils";
import "ojs/ojtoolbar";
import "ojs/ojmenu";
import "ojs/ojbutton";
import type { PageId } from "./content/index";

type NavItem = Readonly<{
  id: PageId;
  label: string;
}>;

type Props = Readonly<{
  appName: string;
  userLogin: string;
  activePage: PageId;
  navItems: readonly NavItem[];
  onNavigate: (page: PageId) => void;
}>;

export function Header({ appName, userLogin, activePage, navItems, onNavigate }: Props) {
  const mediaQueryRef = useRef<MediaQueryList>(
    window.matchMedia(ResponsiveUtils.getFrameworkQuery("sm-only")!)
  );
  const [isSmallWidth, setIsSmallWidth] = useState(mediaQueryRef.current.matches);

  useEffect(() => {
    const reference = mediaQueryRef.current;
    reference.addEventListener("change", handleMediaQueryChange);
    return () => reference.removeEventListener("change", handleMediaQueryChange);
  }, [mediaQueryRef]);
  function handleMediaQueryChange(event: MediaQueryListEvent) {
    setIsSmallWidth(event.matches);
  }

  function getDisplayType() {
    return isSmallWidth ? "icons" : "all";
  }

  function getEndIconClass() {
    return isSmallWidth ? "oj-icon demo-appheader-avatar" : "oj-component-icon oj-button-menu-dropdown-icon";
  }

  const handleNavClick = (page: PageId) => {
    if (page !== activePage) {
      onNavigate(page);
    }
  };
  return (
    <header role="banner" class="oj-web-applayout-header">
      <div class="oj-web-applayout-max-width">
        <div class="oj-flex-bar oj-sm-align-items-center tm-header-bar">
          <div class="oj-flex-bar-middle oj-sm-align-items-baseline">
            <h2 class="oj-sm-only-hide oj-web-applayout-header-title" title={appName}>
              {appName}
            </h2>
          </div>
          <div class="oj-flex-bar-end">
            <oj-toolbar>
              <oj-menu-button id="userMenu" display={getDisplayType()} chroming="borderless">
                <span>{userLogin}</span>
                <span slot="endIcon" class={getEndIconClass()}></span>
                <oj-menu id="menu1" slot="menu">
                  <oj-option id="pref" value="pref">Preferences</oj-option>
                  <oj-option id="help" value="help">Help</oj-option>
                  <oj-option id="about" value="about">About</oj-option>
                  <oj-option id="out" value="out">Sign Out</oj-option>
                </oj-menu>
              </oj-menu-button>
            </oj-toolbar>
          </div>
        </div>

        <nav class="tm-top-nav" aria-label="Main navigation">
          {navItems.map(({ id, label }) => {
            const isActive = id === activePage;
            return (
              <button
                key={id}
                type="button"
                class={`tm-nav-button${isActive ? " is-active" : ""}`}
                aria-current={isActive ? "page" : undefined}
                onClick={() => handleNavClick(id)}
              >
                {label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
