import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ContactSection } from "@/components/contact-section";

function fillForm(name: string, email: string, message: string) {
  fireEvent.change(screen.getByLabelText("Name"), { target: { value: name } });
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: email } });
  fireEvent.change(screen.getByLabelText("Message"), { target: { value: message } });
}

describe("Contact form", () => {
  it("shows a thank-you message after a valid submission", () => {
    render(<ContactSection />);

    fillForm("Ariya Rahman", "ariya@example.com", "I would love to talk about AI tools.");
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    const status = screen.getByRole("status");
    expect(status).toHaveTextContent("Thank you, Ariya Rahman!");
    expect(status).toHaveTextContent("ariya@example.com");
    expect(screen.queryByRole("button", { name: /send message/i })).toBeNull();
  });

  it("keeps the form open and names the bad field when the email is invalid", () => {
    render(<ContactSection />);

    fillForm("Ariya Rahman", "not-an-email", "I would love to talk about AI tools.");
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(screen.getByText("That email doesn't look right.")).toBeInTheDocument();
    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.getByRole("button", { name: /send message/i })).toBeInTheDocument();
  });

  it("lets the visitor send another message from the thank-you screen", () => {
    render(<ContactSection />);

    fillForm("Ariya Rahman", "ariya@example.com", "I would love to talk about AI tools.");
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    fireEvent.click(screen.getByRole("button", { name: /send another message/i }));

    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.getByLabelText("Name")).toHaveValue("");
    expect(screen.getByRole("button", { name: /send message/i })).toBeInTheDocument();
  });
});
