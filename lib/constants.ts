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
export const VENUE_PHOTO = "/images/bon-cafe.jpg";

export const REGISTRATION_CLOSED = false;
