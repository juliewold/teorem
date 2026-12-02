export function registrationDestination(metadata?: Record<string, unknown>) {
  if (metadata?.teorem_registration_pending !== true || metadata.teorem_subject_setup_completed === true) return;
  const destination = metadata.teorem_registration_destination;
  return typeof destination === "string" && /^\/fag\/[a-z0-9]+\/(?!\/)/.test(destination)
    ? destination
    : "/min-side";
}
