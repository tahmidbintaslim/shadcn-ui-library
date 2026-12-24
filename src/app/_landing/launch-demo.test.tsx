import { act, fireEvent, render, screen } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { expect, it } from "vitest";
import { LaunchDemo } from "./launch-demo";

it("walks through what the waitlist does and says nothing was stored", () => {
  render(<LaunchDemo />);
  fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "demo@example.invalid" } });
  fireEvent.submit(screen.getByLabelText("Email address").closest("form")!);
  const status = screen.getByRole("status");
  expect(status.textContent).toMatch(/Email checked/);
  expect(status.textContent).toMatch(/Spam trap passed/);
  expect(status.textContent).toMatch(/nothing was stored/i);
});

it("rejects a bad email with a clear message", () => {
  render(<LaunchDemo />);
  fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "nope" } });
  fireEvent.submit(screen.getByLabelText("Email address").closest("form")!);
  expect(screen.getByRole("status").textContent).toMatch(/doesn't look right/);
});

it("shows no checkout link on the homepage demo", () => {
  render(<LaunchDemo />);
  expect(screen.queryByRole("link")).toBeNull();
});


it("renders inert controls before hydration and never serializes the sample email", async () => {
  const el = <LaunchDemo />;
  const host = document.createElement("div");
  host.innerHTML = renderToString(el);
  document.body.append(host);
  const input = host.querySelector<HTMLInputElement>('input[type="email"]')!;
  const button = host.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const form = input.closest("form")!;
  expect(input.disabled).toBe(true);
  expect(button.disabled).toBe(true);
  expect(input.hasAttribute("name")).toBe(false);
  // Even if the value is set before hydration, native form serialization omits it.
  input.value = "demo@example.invalid";
  expect(Array.from(new FormData(form).entries())).toEqual([]);

  // Hydration enables the local-only interaction, but never names the input.
  let root: ReturnType<typeof hydrateRoot> | undefined;
  try {
    await act(async () => {
      root = hydrateRoot(host, el);
    });
    expect(input.disabled).toBe(false);
    expect(button.disabled).toBe(false);
    fireEvent.change(input, { target: { value: "sample@example.invalid" } });
    expect(Array.from(new FormData(form).entries())).toEqual([]);
    expect(fireEvent.submit(form)).toBe(false);
    expect(host.querySelector('[role="status"]')?.textContent).toMatch(/nothing was stored/i);
  } finally {
    if (root) await act(async () => { root?.unmount(); });
    host.remove();
  }
});
