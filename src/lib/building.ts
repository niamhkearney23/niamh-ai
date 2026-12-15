export type Project = {
  name: string;
  status: string;
  /** One line on what it is. Shown under the status when set. */
  description?: string;
  /** Where it lives, once it's public. Makes the row a link. */
  href?: string;
};

// What Niamh is building right now. Add a description or link to any of these
// and the row picks it up.
export const projects: Project[] = [
  { name: "Cloak", status: "Building" },
  { name: "Next Round", status: "Building" },
  { name: "Money Desk", status: "Building" },
  { name: "Check in", status: "Building" },
];
