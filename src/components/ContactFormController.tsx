"use client";

import { useEffect } from "react";

export function ContactFormController() {
  useEffect(() => {
    const form = document.querySelector<HTMLFormElement>("#prosig-contact-form");
    if (!form) return;
    const contactForm = form;
    const service = new URLSearchParams(window.location.search).get("service");
    const serviceField = contactForm.querySelector<HTMLSelectElement>("#prosig-contact-subject");
    if (service && serviceField && Array.from(serviceField.options).some((option) => option.value === service)) {
      serviceField.value = service;
    }

    function handleSubmit(event: SubmitEvent) {
      event.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      const values = new FormData(contactForm);
      const name = String(values.get("name") ?? "").trim();
      const email = String(values.get("email") ?? "").trim();
      const phone = String(values.get("phone") ?? "").trim();
      const subject = String(values.get("subject") ?? "General Enquiry").trim();
      const message = String(values.get("message") ?? "").trim();
      const mailSubject = `ProSig Website: ${subject}`;
      const body = [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        "",
        "--- Message ---",
        "",
        message,
      ].join("\n");

      window.location.href =
        `mailto:info@prosig.co.ke?subject=${encodeURIComponent(mailSubject)}` +
        `&body=${encodeURIComponent(body)}`;
    }

    contactForm.addEventListener("submit", handleSubmit);
    return () => contactForm.removeEventListener("submit", handleSubmit);
  }, []);

  return null;
}
