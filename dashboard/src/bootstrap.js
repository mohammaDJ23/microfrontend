import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

let root = null;

export const mount = (el) => {
  root = createRoot(el);
  root.render(<App />);
};

export const unmount = () => {
  if (root) {
    root.unmount();
    root = null;
  }
};

if (!window.IS_INSIDE_CONTAINER) {
  const element = document.getElementById("root");
  
  if (element) {
    mount(element);
  }
}
