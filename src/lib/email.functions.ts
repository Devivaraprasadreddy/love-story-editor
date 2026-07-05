import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const REDDY_EMAIL = "devivaraprasadreddyk@gmail.com";

const payloadSchema = z.object({
  subject: z.string().min(1).max(180),
  response: z.record(z.string(), z.unknown()),
});

function formatResponse(response: Record<string, unknown>) {
  return Object.entries(response)
    .map(([key, value]) => {
      const formatted =
        typeof value === "object" && value !== null
          ? JSON.stringify(value, null, 2)
          : String(value ?? "");
      return `${key}:\n${formatted}`;
    })
    .join("\n\n");
}

export const sendSiteResponseEmail = createServerFn({ method: "POST" })
  .inputValidator((data) => payloadSchema.parse(data))
  .handler(async ({ data }) => {
    const accessKey =
      process.env.WEB3FORMS_KEY ||
      process.env.WEB3FORMS_ACCESS_KEY ||
      process.env.VITE_WEB3FORMS_KEY ||
      process.env.VITE_WEB3FORMS_ACCESS_KEY ||
      process.env.vite_web3forms_key ||
      "";

    if (!accessKey) {
      return { ok: false, reason: "missing_key" as const };
    }

    const message = formatResponse(data.response);
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        subject: data.subject,
        from_name: "Misri Birthday Site",
        name: "Misri Birthday Site",
        email: REDDY_EMAIL,
        replyto: REDDY_EMAIL,
        to: REDDY_EMAIL,
        message,
      }),
    });

    const result = await res.json().catch(() => null);

    if (!res.ok || result?.success === false) {
      console.warn("[email] Web3Forms server send failed", result ?? res.statusText);
      return { ok: false, reason: "web3forms_failed" as const, status: res.status };
    }

    return { ok: true };
  });