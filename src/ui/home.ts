import { button, element } from "./element.js";

const WELCOME_MESSAGES = [
  "Welcome! Let's get things done today 🚀",
  "Every big goal starts with a small task. What's on your list today?",
  "Hello 👋 Ready to organise your day?",
  "Tick off tasks, one check at a time ✅",
];

export function renderHome(onContinue: () => void): HTMLElement {
  const root = element("section", { className: "page page--home" });
  const continueButton = button("Continue");
  continueButton.addEventListener("click", onContinue);
  root.append(
    element("span", { className: "eyebrow", text: "Personal productivity" }),
    element("h1", { text: "Your Todo App" }),
    element("h2", { id: "welcome-text", text: "Make space for what matters." }),
    element("p", { id: "welcome_msg", text: WELCOME_MESSAGES[Math.floor(Math.random() * WELCOME_MESSAGES.length)] ?? "" }),
    element("p", { id: "btn-text", text: "Keep your day focused, one task at a time." }),
    continueButton,
  );
  return root;
}
