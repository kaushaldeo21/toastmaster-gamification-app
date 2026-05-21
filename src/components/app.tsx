/**
 * @license
 * Copyright (c) 2014, 2025, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
import { registerCustomElement } from "ojs/ojvcomponent";
import { h } from "preact";
import { useEffect, useMemo, useState } from "preact/hooks";
import Context = require("ojs/ojcontext");
import { Footer } from "./footer";
import { Header } from "./header";
import { Content, PAGE_DEFINITIONS, type PageId } from "./content/index";

type Props = Readonly<{
  appName?: string;
  userLogin?: string;
}>;

export const App = registerCustomElement(
  "app-root",
  ({ appName = "BCU Toastmasters Club", userLogin = "Kaushal.deo21@gmail.com" }: Props) => {
    const [activePage, setActivePage] = useState<PageId>("home");

    useEffect(() => {
      Context.getPageContext().getBusyContext().applicationBootstrapComplete();
    }, []);
    const navItems = useMemo(
      () => PAGE_DEFINITIONS.map(({ id, label }) => ({ id, label })),
      []
    );

    const handleNavigate = (page: PageId) => {
      setActivePage(page);
    };

    return (
      <div id="appContainer" class="oj-web-applayout-page">
        <Header
          appName={appName}
          userLogin={userLogin}
          activePage={activePage}
          navItems={navItems}
          onNavigate={handleNavigate}
        />
        <Content activePage={activePage} onNavigate={handleNavigate} />
        <Footer />
      </div>
    );
  }
);
