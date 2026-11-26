import posthog from "posthog-js";

// The project key is a public write-only token, but it is injected at build time so that
// local development, tests and previews send nothing unless it is explicitly configured.
export function initAnalytics() {
  const key = import.meta.env.VITE_POSTHOG_KEY;
  if (!key) return;
  posthog.init(key, {
    api_host: import.meta.env.VITE_POSTHOG_HOST ?? "https://eu.i.posthog.com",
    defaults: "2025-05-24",
    person_profiles: "identified_only",
    autocapture: { dom_event_allowlist: ["click"], capture_copied_text: false },
    disable_session_recording: true,
    mask_all_element_attributes: false,
    mask_all_text: false,
  });
}
