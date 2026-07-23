import auditorium from "../assets/rooms/auditorium.jpg";
import conferenceroom from "../assets/rooms/conferenceroom.jpg";
import presentationroom from "../assets/rooms/presentationroom.jpg";
import largemeeting from "../assets/rooms/largemeeting.jpg";
import smallmeeting from "../assets/rooms/smallmeeting.jpg";

import speakers from "../assets/addons/speakers.jpg";
import microphones from "../assets/addons/microphones.jpg";
import whiteboards from "../assets/addons/whiteboards.jpg";
import projectors from "../assets/addons/projectors.jpg";
import signage from "../assets/addons/signage.jpg";

export const rooms = [
  {
    id: 1,
    name: "Auditorium Hall",
    capacity: 200,
    price: 5500,
    image: auditorium,
  },
  {
    id: 2,
    name: "Conference Room",
    capacity: 15,
    price: 3500,
    image: conferenceroom,
  },
  {
    id: 3,
    name: "Presentation Room",
    capacity: 50,
    price: 700,
    image: presentationroom,
  },
  {
    id: 4,
    name: "Large Meeting Room",
    capacity: 10,
    price: 900,
    image: largemeeting,
  },
  {
    id: 5,
    name: "Small Meeting Room",
    capacity: 5,
    price: 1100,
    image: smallmeeting,
  },
];

export const addons = [
  {
    id: 1,
    name: "Speakers",
    price: 35,
    image: speakers,
  },
  {
    id: 2,
    name: "Microphones",
    price: 45,
    image: microphones,
  },
  {
    id: 3,
    name: "Whiteboards",
    price: 80,
    image: whiteboards,
  },
  {
    id: 4,
    name: "Projectors",
    price: 200,
    image: projectors,
  },
  {
    id: 5,
    name: "Signage",
    price: 80,
    image: signage,
  },
];

export const meals = [
  { id: 1, name: "Breakfast", price: 50 },
  { id: 2, name: "Lunch", price: 60 },
  { id: 3, name: "High Tea", price: 25 },
  { id: 4, name: "Dinner", price: 70 },
];
