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
import "oj-c/input-text";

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

function BasicTextDemo() {
  const [value, setValue] = useState("Redwood project");
  return (
    <div class="oj-sm-display-flex oj-sm-flex-direction-column oj-sm-gap-2x">
      <oj-c-input-text
        id="input-text-basic"
        label-hint="Project name"
        value={value}
        onvalueChanged={(event: CustomEvent<{ value: string | null }>) =>
          setValue(event.detail.value ?? "")
        }
      />
      <p class="oj-typography-body-sm">
        Value: <strong>{value || "–"}</strong>
      </p>
    </div>
  );
}

function PlaceholderTextDemo() {
  const [email, setEmail] = useState("");
  return (
    <div class="oj-sm-display-flex oj-sm-flex-direction-column oj-sm-gap-2x">
      <oj-c-input-text
        id="input-text-placeholder"
        label-hint="Email address"
        placeholder="name@example.com"
        autocomplete="email"
        value={email}
        onvalueChanged={(event: CustomEvent<{ value: string | null }>) =>
          setEmail(event.detail.value ?? "")
        }
      />
      <p class="oj-typography-body-sm">
        Value: <strong>{email || "–"}</strong>
      </p>
    </div>
  );
}

function DisabledTextDemo() {
  const value = "Read-only Redwood";
  return (
    <div class="oj-sm-display-flex oj-sm-flex-direction-column oj-sm-gap-2x">
      <oj-c-input-text
        id="input-text-disabled"
        label-hint="Disabled input"
        value={value}
        disabled={true}
      />
      <p class="oj-typography-body-sm">
        The field is disabled; the bound value remains <strong>{value}</strong>.
      </p>
    </div>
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
    id: "basic",
    title: "Basic Text Field",
    description: "Floating label input bound to component state using onvalueChanged.",
    content: <BasicTextDemo />,
    corePack: true
  },
  {
    id: "placeholder",
    title: "Placeholder & Autocomplete",
    description: "Illustrates placeholder text and browser autocomplete hints.",
    content: <PlaceholderTextDemo />,
    corePack: true
  },
  {
    id: "disabled",
    title: "Disabled State",
    description: "Demonstrates the disabled visual and value binding for read-only flows.",
    content: <DisabledTextDemo />,
    corePack: true
  }
];

export function InputTextExamples() {
  return (
    <div class="oj-web-applayout-max-width oj-web-applayout-content">
      <div class="oj-sm-padding-6x-horizontal oj-sm-padding-4x-vertical">
        <header class="oj-sm-margin-4x-bottom">
          <p class="oj-typography-body-sm oj-text-color-secondary">Forms &gt; Text Field</p>
          <h1 class="oj-typography-heading-sm oj-sm-margin-0">Input Text Gallery</h1>
          <p class="oj-typography-body-sm oj-sm-margin-0">
            Showcase of <code>oj-c-input-text</code> patterns rendered inside a VDOM component.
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
