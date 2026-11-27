/**
 * Everything about the event lives here. Edit this file, not the components.
 * Colours live in app/globals.css.
 */
export const config = {
  name: "Your Name", // TODO: replace with your name
  university: "The Jomo Kenyatta University of Agriculture and Technology",
  degree: "BSc. Mathematics and Computer Science",

  event: {
    // 19 November 2027, 11:00 Nairobi time. TODO: confirm the year and end time.
    start: "2027-11-19T11:00:00+03:00",
    end: "2027-11-19T17:00:00+03:00",
    timeZone: "Africa/Nairobi",
  },

  venue: {
    name: "Nature Breeze Gardens",
    address: "", // TODO: add the town or street so guests can find it
    // TODO: drop the exact pin here (right-click the place in Google Maps and
    // copy the two numbers). Live "almost there" updates need these.
    lat: null as number | null,
    lng: null as number | null,
  },

  // TODO: placeholder times, replace with the real programme
  programme: [
    { time: "11:00", title: "Guests arrive" },
    { time: "12:00", title: "Celebration begins" },
    { time: "14:00", title: "Lunch" },
    { time: "16:00", title: "Photos and toasts" },
  ],
} as const;
