/**
 * @license
 * Copyright (c) 2014, 2025, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
import { h } from "preact";
import { useMemo, useState } from "preact/hooks";
import { JetElementCustomEventStrict } from "ojs/index";
import "oj-c/select-multiple";

import {
  createBrowserDataProvider,
  formatSelectionList
} from "./selectData";

/**
 * Demonstrates the Core Pack <oj-c-select-multiple> component backed by a MutableArrayDataProvider.
 */
export function SelectMultiple() {
  const [value, setValue] = useState<Set<string>>(
    () => new Set(["chrome", "firefox"])
  );
  const dataProvider = useMemo(() => createBrowserDataProvider(), []);

  return (
    <div class="oj-sm-display-flex oj-sm-flex-direction-column oj-sm-gap-2x">
      <oj-c-select-multiple
        id="select-multiple-core"
        data={dataProvider}
        item-text="label"
        label-hint="Core Pack select multiple"
        value={value}
        onvalueChanged={(
          event: JetElementCustomEventStrict<Set<string> | null | undefined>
        ) => {
          const next = event.detail.value
            ? new Set(event.detail.value as Set<string>)
            : new Set<string>();
          setValue(next);
        }}
      />
      <p class="oj-typography-body-sm">
        Selected: <strong>{formatSelectionList(value)}</strong>
      </p>
    </div>
  );
}
