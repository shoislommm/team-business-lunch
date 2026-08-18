/**
 * Event-wide constants. EVENT_CAPACITY is the single source of truth for the
 * 20-seat limit — SeatCounter and the registration flow both derive from it so
 * a dynamic "remaining / capacity" display can be wired in later with one edit.
 */
export const EVENT_CAPACITY = 20;

export const TEAM_UNIVERSITY_URL = "https://teamuni.uz/";
export const TOPAR_URL = "https://topar.uz/";

/**
 * VENUE PHOTO SLOT — path to the venue image shown in the Event Details
 * section. Empty string = not yet provided → the section renders an elegant
 * dashed-glass placeholder in the same reserved space.
 *
 * To activate: drop `venue.jpg` into `public/images/` and set this to
 * "/images/venue.jpg". No other code changes needed.
 */
export const VENUE_PHOTO = "/images/bon.webp";
export const VENUE_MAP_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1934.9977755144753!2d69.27863523398968!3d41.335552065517184!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8bf3993693a9%3A0x53363f01e0a30977!2sBon*21!5e0!3m2!1sru!2s!4v1787049839016!5m2!1sru!2s";

export const REGISTRATION_CLOSED = false;
