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
    timeLabel: "Eleven o’clock in the morning",
  },

  rsvpBy: "5 November 2027", // TODO: set your real RSVP deadline

  venue: {
    name: "Nature Breeze Gardens",
    address: "Nderi Road, Rungiri, Gitaru, Kikuyu",
    // TODO: drop the exact pin here (right-click the place in Google Maps and
    // copy the two numbers). Live "almost there" updates need these.
    lat: null as number | null,
    lng: null as number | null,
  },

  // TODO: placeholder programme, replace with the real one
  programme: [
    { time: "11:00", title: "Arrive & say hello", text: "Grab a drink and wander the garden with us." },
    { time: "12:00", title: "A toast to the graduate", text: "Raise a glass to the people who got me here." },
    { time: "13:00", title: "Butterfly release", text: "Make a wish for what comes next." },
    { time: "14:00", title: "Lunch in the garden", text: "A long table, good food and better company." },
    { time: "15:30", title: "Music & dancing", text: "A little dancing to celebrate." },
  ],
} as const;
