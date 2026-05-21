import "preact";

declare module "preact" {
  namespace JSX {
    interface IntrinsicElements {
      "oj-c-select-single": any;
      "oj-c-select-many": any;
      "oj-c-select-multiple": any;
      "oj-c-input-text": any;
      "oj-chart": any;
    }
  }
}
