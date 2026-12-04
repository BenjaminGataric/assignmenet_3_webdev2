export interface Talk {
  id: number;
  name: string;
  actorname: string[];
  year: string;
}

export const talks: Talk[] = [
  {
    id: 1,
    name: "Odyssey",
    actorname: [
      "Matt Damon",
      "Tom Holland",
      "Anne Hathaway",
      "Robert Pattinson",
    ],
    year: "2026-07-17",
  },

  {
    id: 2,
    name: "The Martian",
    actorname: ["Matt Damon", "Jessica Chastain"],
    year: "2015-09-30",
  },

  {
    id: 3,
    name: "Saving Private Ryan",
    actorname: ["Matt Damon", "Tom Hanks", "Tom Sizemore", "Edward Burns"],
    year: "1998-07-24",
  },

  {
    id: 4,
    name: "Good Will HUnting",
    actorname: ["Matt Damon", "Ben Affleck", "Robin Williams", "Minnie Driver"],
    year: "1998-01-09",
  },

  {
    id: 5,
    name: "Jason Bourne",
    actorname: [
      "Matt Damon",
      "Julia Stiles",
      "Tommy Lee Jones",
      "Alicia Vikander",
    ],
    year: "2016-07-29",
  },

  {
    id: 6,
    name: "Ford V Ferrari",
    actorname: [
      "Matt Damon",
      "Christian Bale",
      "Jon Bernthal",
      "Caitriona Balfe",
    ],
    year: "2019-11-15",
  },
];
