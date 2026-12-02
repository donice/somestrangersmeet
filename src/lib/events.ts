export type EventItem = {
  id: string;
  title: string;
  date: string;
  location: string;
  image: string;
};

const events: EventItem[] = [
  {
    id: "e1",
    title: "Tarkwa Bay Sunset",
    date: "11 Dec",
    location: "Tarkwa Bay, Lagos",
    image: "https://picsum.photos/seed/tarkwa/400/400",
  },
  {
    id: "e2",
    title: "Strangers Brunch",
    date: "18 Dec",
    location: "Victoria Island",
    image: "https://picsum.photos/seed/brunch/400/400",
  },
  {
    id: "e3",
    title: "Beach Volleyball",
    date: "24 Dec",
    location: "Elegushi Beach",
    image: "https://picsum.photos/seed/volley/400/400",
  },
  {
    id: "e4",
    title: "NYE Bonfire",
    date: "31 Dec",
    location: "Tarkwa Bay, Lagos",
    image: "https://picsum.photos/seed/bonfire/400/400",
  },
  {
    id: "e5",
    title: "First Meetup 2027",
    date: "4 Jan",
    location: "Lekki Phase 1",
    image: "https://picsum.photos/seed/meetup/400/400",
  },
  {
    id: "e6",
    title: "Photo Walk",
    date: "10 Jan",
    location: "Onikan Heritage",
    image: "https://picsum.photos/seed/photowalk/400/400",
  },
  {
    id: "e7",
    title: "Sunrise Yoga",
    date: "17 Jan",
    location: "Ikoyi Shoreline",
    image: "https://picsum.photos/seed/yoga/400/400",
  },
  {
    id: "e8",
    title: "Open Mic Night",
    date: "24 Jan",
    location: "Yaba Creative Hub",
    image: "https://picsum.photos/seed/openmic/400/400",
  },
];

export function getEvents(): EventItem[] {
  return events;
}
