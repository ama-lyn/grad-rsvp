/**
 * Everything about the event lives here. Edit this file, not the components.
 * Colours live in app/globals.css.
 */
export const config = {
  name: "Amanda",
  university: "The Jomo Kenyatta University of Agriculture and Technology",
  degree: "BSc. Mathematics and Computer Science",

  event: {
    // 19 December 2026, 11:00 Nairobi time.
    start: "2026-12-19T11:00:00+03:00",
    end: "2026-12-19T19:00:00+03:00",
    timeZone: "Africa/Nairobi",
    timeLabel: "Eleven o’clock in the morning",
  },

  rsvp: { maxGuests: 3 },

  rsvpBy: "14th December 2026",

  venue: {
    name: "Nature Breeze Gardens",
    address: "Nderi Road, Rungiri, Gitaru, Kikuyu",
    lat: -1.231664,
    lng: 36.6644612,
    mapsUrl: "https://maps.app.goo.gl/FTXkBQvMNEZJRhH49",
  },

  // The programme is not shown on the website yet. When it is ready, check the times below,
  // then change this to true and it appears. Nothing else needs to change.
  showProgramme: false as boolean,

  programme: [
    { time: "11:00", title: "Arrive & say hello", text: "Grab a drink and wander the garden with us." },
    { time: "12:00", title: "A toast to the graduate", text: "Raise a glass to the people who got me here." },
    { time: "13:00", title: "Butterfly release", text: "Make a wish for what comes next." },
    { time: "14:00", title: "Lunch in the garden", text: "A long table, good food and better company." },
    { time: "15:30", title: "Music & dancing", text: "A little dancing to celebrate." },
  ],
} as const;
