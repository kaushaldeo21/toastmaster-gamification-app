/**
 * @license
 * Copyright (c) 2014, 2025, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
import { h } from "preact";
import { useMemo, useState } from "preact/hooks";
import "oj-c/select-single";

import {
  createBrowserDataProvider,
  getBrowserLabel
} from "./selectData";

type BrowserSelectProps = {
  /**
   * Optional override for the floating label hint text.
   */
  labelHint?: string;
  /**
   * Hide the descriptive helper copy when the component is embedded in another card.
   */
  showDescription?: boolean;
};

export function BrowserSelect({
  labelHint = "Choose a browser",
  showDescription = true
}: BrowserSelectProps) {
  const [browser, setBrowser] = useState("chrome");
  const browserDataProvider = useMemo(() => createBrowserDataProvider(), []);

  return (
    <div class="oj-sm-display-flex oj-sm-flex-direction-column oj-sm-gap-2x">
      {showDescription && (
        <p class="oj-typography-body-sm">
          This demo wires <code>oj-c-select-single</code> to a{" "}
          <code>MutableArrayDataProvider</code> containing popular browsers.
        </p>
      )}
      <oj-c-select-single
        id="browser-select"
        label-hint={labelHint}
        item-text="label"
        data={browserDataProvider}
        value={browser}
        onvalueChanged={(event: CustomEvent<{ value: string | null }>) =>
          setBrowser(event.detail.value ?? "")
        }
      />
      <p class="oj-typography-body-sm">
        Selected:&nbsp;
        <strong>{getBrowserLabel(browser)}</strong>
      </p>
    </div>
  );
}
