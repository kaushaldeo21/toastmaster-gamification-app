/**
 * @license
 * Copyright (c) 2014, 2025, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
import { h } from "preact";
import { ComponentChildren } from "preact";
import { useState } from "preact/hooks";
import "ojs/ojccomboboxmany";
import "ojs/ojccomboboxone";
import "ojs/ojcselectmany";
import "ojs/ojcselectsingle";
import "ojs/ojselectcombobox";

import { BrowserSelect } from "./BrowserSelect";
import { SelectMultiple } from "./SelectMultiple";
import {
  browserItems,
  formatSelectionList,
  getBrowserLabel
} from "./selectData";

type ExampleCardProps = {
  title: string;
  description: string;
  corePack?: boolean;
  children: ComponentChildren;
};

const CORE_BADGE_STYLE =
  "display:inline-flex;align-items:center;justify-content:center;padding:2px 10px;border-radius:999px;font-size:0.75rem;font-weight:600;background:#3a7c1e;color:#fff;";

function ExampleCard({ title, description, corePack, children }: ExampleCardProps) {
  return (
    <section class="oj-panel oj-sm-flex-basis-100 oj-md-flex-basis-48 oj-lg-flex-basis-30 oj-sm-margin-2x-top">
      <div class="oj-sm-display-flex oj-sm-flex-direction-column oj-sm-gap-2x oj-sm-padding-4x">
        <div class="oj-sm-display-flex oj-sm-align-items-center oj-sm-justify-content-space-between">
          <h2 class="oj-typography-heading-xs">{title}</h2>
          {corePack && <span style={CORE_BADGE_STYLE}>Core Pack</span>}
        </div>
        <p class="oj-typography-body-sm">{description}</p>
        {children}
      </div>
    </section>
  );
}

function ComboboxManyLegacyDemo() {
  const [value, setValue] = useState<string[]>(["chrome", "firefox"]);
  return (
    <div class="oj-sm-display-flex oj-sm-flex-direction-column oj-sm-gap-2x">
      <oj-combobox-many
        id="combobox-many"
        options={browserItems}
        label-hint="Legacy combobox (many)"
        value={value}
        onvalueChanged={(event: CustomEvent<{ value: string[] | null }>) =>
          setValue(event.detail.value ?? [])
        }
      ></oj-combobox-many>
      <p class="oj-typography-body-sm">
        Selected: <strong>{formatSelectionList(value)}</strong>
      </p>
    </div>
  );
}

function ComboboxOneLegacyDemo() {
  const [value, setValue] = useState("chrome");
  return (
    <div class="oj-sm-display-flex oj-sm-flex-direction-column oj-sm-gap-2x">
      <oj-combobox-one
        id="combobox-one"
        options={browserItems}
        label-hint="Legacy combobox (one)"
        value={value}
        onvalueChanged={(event: CustomEvent<{ value: string | null }>) =>
          setValue(event.detail.value ?? "")
        }
      ></oj-combobox-one>
      <p class="oj-typography-body-sm">
        Selected: <strong>{getBrowserLabel(value)}</strong>
      </p>
    </div>
  );
}

function SelectManyLegacyDemo() {
  const [value, setValue] = useState<string[]>(["chrome", "firefox"]);
  return (
    <div class="oj-sm-display-flex oj-sm-flex-direction-column oj-sm-gap-2x">
      <oj-select-many
        id="select-many"
        options={browserItems}
        label-hint="Legacy select many"
        value={value}
        onvalueChanged={(event: CustomEvent<{ value: string[] | null }>) =>
          setValue(event.detail.value ?? [])
        }
      ></oj-select-many>
      <p class="oj-typography-body-sm">
        Selected: <strong>{formatSelectionList(value)}</strong>
      </p>
    </div>
  );
}

function SelectSingleLegacyDemo() {
  const [value, setValue] = useState("chrome");
  return (
    <div class="oj-sm-display-flex oj-sm-flex-direction-column oj-sm-gap-2x">
      <oj-select-one
        id="select-single"
        options={browserItems}
        label-hint="Legacy select single"
        value={value}
        onvalueChanged={(event: CustomEvent<{ value: string | null }>) =>
          setValue(event.detail.value ?? "")
        }
      ></oj-select-one>
      <p class="oj-typography-body-sm">
        Selected: <strong>{getBrowserLabel(value)}</strong>
      </p>
    </div>
  );
}

function SelectSingleCoreDemo() {
  return (
    <BrowserSelect labelHint="Core Pack select single" showDescription={false} />
  );
}

type ExampleDefinition = {
  id: string;
  title: string;
  description: string;
  corePack?: boolean;
  content: ComponentChildren;
};

const EXAMPLES: ExampleDefinition[] = [
  {
    id: "combobox-many",
    title: "Combobox Many",
    description: "Demonstrates the legacy multi-value combobox element with array values.",
    content: <ComboboxManyLegacyDemo />
  },
  {
    id: "combobox-one",
    title: "Combobox One",
    description: "Single-value combobox example backed by a simple options array.",
    content: <ComboboxOneLegacyDemo />
  },
  {
    id: "select-many",
    title: "Select Many",
    description: "Classic multi-select list supporting array bound values.",
    content: <SelectManyLegacyDemo />
  },
  {
    id: "select-multiple-core",
    title: "Select Multiple",
    description: "Core Pack version of multi-select powered by MutableArrayDataProvider.",
    content: <SelectMultiple />,
    corePack: true
  },
  {
    id: "select-single",
    title: "Select Single",
    description: "Legacy single-select list for backward compatible flows.",
    content: <SelectSingleLegacyDemo />
  },
  {
    id: "select-single-core",
    title: "Select Single",
    description: "Core Pack select built with oj-c-select-single and Redwood styling.",
    content: <SelectSingleCoreDemo />,
    corePack: true
  }
];

export function SelectComboboxExamples() {
  return (
    <div class="oj-web-applayout-max-width oj-web-applayout-content">
      <div class="oj-sm-padding-6x-horizontal oj-sm-padding-4x-vertical">
        <header class="oj-sm-margin-4x-bottom">
          <p class="oj-typography-body-sm oj-text-color-secondary">
            Forms &gt; Select &amp; Combobox
          </p>
          <h1 class="oj-typography-heading-sm oj-sm-margin-0">Select &amp; Combobox Gallery</h1>
          <p class="oj-typography-body-sm oj-sm-margin-0">
            This page mirrors the Oracle JET cookbook examples, providing both legacy and Core Pack widgets for quick reference.
          </p>
        </header>
        <div class="oj-sm-display-flex oj-sm-flex-wrap-wrap oj-sm-gap-4x">
          {EXAMPLES.map(({ id, content, ...card }) => (
            <ExampleCard key={id} {...card}>
              {content}
            </ExampleCard>
          ))}
        </div>
      </div>
    </div>
  );
}
