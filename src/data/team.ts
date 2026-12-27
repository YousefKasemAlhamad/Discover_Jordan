export interface TeamMember {
  id: string;
  /** Placeholder until real student names are added */
  name: string;
  role: string;
  contribution: string;
  /** Optional profile photo path (e.g. "/team/member-1.jpg") or remote URL */
  image?: string;
}

/**
 * Four-student university Multimedia project team.
 * Replace `name` (and optionally add `image`) when ready.
 */
export const teamMembers: TeamMember[] = [
  {
    id: "member-1",
    name: "Yousef Al Hammad",
    role: "Frontend & Architecture",
    contribution:
      "Built the application structure, routing, theme system, Animations, and automated quality checks.",
  },
  {
    id: "member-2",
    name: "Aibek Al Ekash",
    role: "Page Design & Content Integration",
    contribution:
      "Built the destination detail pages and photo gallery, and added the descriptions, images and videos for each place.",
  },
  {
    id: "member-3",
    name: "Moayad Al Hamouri",
    role: "Interactive Map & Documentation",
    contribution:
      "Designed the core foundation of the interactive map we built upon, and handled the project reports and documentation.",
  },
  {
    id: "member-4",
    name: "Team Member 04",
    role: "Research & Cultural Content",
    contribution:
      "Researched historical background and crafted accessible stories for Jordan's eight iconic landmarks.",
  },
];
