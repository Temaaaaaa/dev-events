export interface Event {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: Event[] = [
  {
    title: "Google I/O 2026",
    image: "/images/event1.png",
    slug: "google-io-2026",
    location: "Shoreline Amphitheatre, Mountain View, CA",
    date: "May 19-20, 2026",
    time: "10:00 AM PT",
  },
  {
    title: "PyCon US 2026",
    image: "/images/event2.png",
    slug: "pycon-us-2026",
    location: "Long Beach Convention Center, Long Beach, CA",
    date: "May 13-19, 2026",
    time: "9:00 AM PT",
  },
  {
    title: "Global Hack Week: GenAI",
    image: "/images/event3.png",
    slug: "global-hack-week-genai-2026",
    location: "Online",
    date: "May 8-14, 2026",
    time: "12:00 PM EDT",
  },
  {
    title: "Web Summit Vancouver 2026",
    image: "/images/event4.png",
    slug: "web-summit-vancouver-2026",
    location: "Vancouver Convention Centre, Vancouver, BC",
    date: "May 11-14, 2026",
    time: "9:30 AM PT",
  },
  {
    title: "Open Source Summit North America 2026",
    image: "/images/event5.png",
    slug: "open-source-summit-na-2026",
    location: "Minneapolis, MN",
    date: "May 18-20, 2026",
    time: "9:00 AM PT",
  },
  {
    title: "KubeCon + CloudNativeCon India 2026",
    image: "/images/event6.png",
    slug: "kubecon-cloudnativecon-india-2026",
    location: "Mumbai, India",
    date: "June 18-19, 2026",
    time: "9:00 AM IST",
  },
];
