/**
 * Shared data helpers for select/combobox demos.
 */
import MutableArrayDataProvider = require("ojs/ojmutablearraydataprovider");

export type OptionItem = {
  value: string;
  label: string;
};

export const browserItems: OptionItem[] = [
  { value: "chrome", label: "Google Chrome" },
  { value: "firefox", label: "Mozilla Firefox" },
  { value: "safari", label: "Apple Safari" },
  { value: "edge", label: "Microsoft Edge" },
  { value: "opera", label: "Opera" },
  { value: "brave", label: "Brave" }
];

export function createBrowserDataProvider() {
  return new MutableArrayDataProvider(browserItems, {
    keyAttributes: "value"
  });
}

export function getBrowserLabel(value: string) {
  return browserItems.find((item) => item.value === value)?.label ?? value;
}

export function formatSelectionList(values: Iterable<string>) {
  const items = Array.from(values);
  if (!items.length) {
    return "None";
  }
  return items.map((value) => getBrowserLabel(value)).join(", ");
}
