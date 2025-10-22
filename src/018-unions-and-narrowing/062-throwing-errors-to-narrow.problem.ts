import { Equal, Expect } from "@total-typescript/helpers";

const appElement = document.getElementById("app");

if (!appElement) {
  throw new Error("Error");
}

type Test = Expect<Equal<typeof appElement, HTMLElement>>;
