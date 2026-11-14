export const lawgistics = {
  name: "Lawgistics Australia",
  tagline: "Law school teaches you the law. Nobody teaches you the rest.",
  description:
    "Law school teaches you nothing about getting a job, and no one tells you anything unless you know someone. Lawgistics tells you what to do each year, reminds you when clerkships open, and helps you get legal experience in Malaysia.",
  contactEmail: "hello@n1amh.ai",
};

export type LawYear = {
  year: string;
  focus: string;
  todo: string[];
};

// General guidance for an Australian law degree. Clerkships are a
// penultimate-year thing, so students in a 4-year degree shift up a year.
export const lawYears: LawYear[] = [
  {
    year: "Year 1",
    focus: "Learn how law school works",
    todo: [
      "Learn to read cases and write answers the way markers want (IRAC, case notes).",
      "Get good marks. Firms ask for your full transcript, first year included.",
      "Join your law students' society. That's where the firm events get announced.",
      "Keep any part-time job. Customer service counts as experience.",
    ],
  },
  {
    year: "Year 2",
    focus: "Start showing up",
    todo: [
      "Go to firm information nights and the careers fair, even if you're not applying yet.",
      "Enter a moot, negotiation or client interview competition.",
      "Volunteer at a community legal centre.",
      "Make a one-page legal CV and a LinkedIn you aren't embarrassed by.",
    ],
  },
  {
    year: "Year 3",
    focus: "Get real experience",
    todo: [
      "Apply for winter clerkships and early-career programs where firms run them.",
      "Look for paralegal or legal assistant work during semester.",
      "Use a uni break for a placement in Malaysia. It's the thing nobody else in the interview has.",
      "Make a shortlist of firms and practice areas you actually like.",
    ],
  },
  {
    year: "Year 4",
    focus: "Clerkship year",
    todo: [
      "Summer clerkship applications usually open mid-year. Have your CV, transcript and cover letters ready before then.",
      "Practise interviews and the 'tell me about a time…' questions.",
      "Ask clerks from last year what the firm is really like.",
      "Look at judges' associateships for after you finish.",
    ],
  },
  {
    year: "Year 5",
    focus: "Get admitted and get hired",
    todo: [
      "Apply for graduate roles and associateships if a clerkship didn't turn into an offer.",
      "Book your Practical Legal Training (PLT). You need it to be admitted.",
      "Sort out your admission application and the paperwork it needs.",
      "Don't panic if you don't have a job lined up yet. Most people find their way in after graduating.",
    ],
  },
];

export type ClerkshipWindow = {
  name: string;
  when: string;
  detail: string;
};

export const clerkshipWindows: ClerkshipWindow[] = [
  {
    name: "Summer clerkships",
    when: "Applications usually mid-year · program runs Nov–Feb",
    detail:
      "The big one. Most firms take their graduates from their clerks, so this is the main way in.",
  },
  {
    name: "Winter clerkships",
    when: "Applications earlier in the year · program runs June–July",
    detail:
      "Fewer firms run them, and they often recruit before summer. Easy to miss if no one tells you.",
  },
  {
    name: "Graduate programs",
    when: "Final year",
    detail:
      "For firms that hire graduates directly, and for anyone whose clerkship didn't end in an offer.",
  },
];

export const malaysiaPoints = [
  {
    title: "Real legal work",
    description:
      "A short placement over your uni break, doing actual work, not just watching.",
  },
  {
    title: "Something different on your CV",
    description:
      "Every applicant has the same marks and the same society events. Experience overseas gives you something to talk about in an interview.",
  },
  {
    title: "Cross-border practice",
    description:
      "Malaysia is a common law system, and Australian firms work across Southeast Asia. You'll see how that works up close.",
  },
];
