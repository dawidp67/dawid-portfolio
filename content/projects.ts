// The six portfolio projects, migrated word for word from the old app.js.
// Last changed: 2026-12-07

import type { Project } from "./types";

export const projects: Project[] = [
  {
    "id": "studio",
    "name": "Studio",
    "icon": "/icons/studio.png",
    "tagline": "A study planner that schedules your work before the deadline, not on it.",
    "category": "iOS app · Swift",
    "status": "On the App Store",
    "highlights": [
      "D214 App Competition winner",
      "Presented at Apple"
    ],
    "stats": [
      [
        "Platform",
        "iPhone · iOS 26.2+"
      ],
      [
        "Competition",
        "Congressional App Challenge 2026"
      ],
      [
        "Built with",
        "SwiftUI · Appwrite"
      ]
    ],
    "links": [
      [
        "App Store",
        "https://apps.apple.com/app/apple-store/id6767649818?pt=128880968&ct=dawidapps&mt=8"
      ],
      [
        "Website",
        "https://www.getstudio.app"
      ],
      [
        "Showcase repo",
        "https://github.com/dawidp67/studio-showcase"
      ]
    ],
    "shots": [
      {
        "src": "/shots/studio/today.webp",
        "width": 600,
        "height": 1304,
        "frame": "phone",
        "alt": "Studio's Home screen, showing today's tasks and what's coming up."
      },
      {
        "src": "/shots/studio/calendar.webp",
        "width": 600,
        "height": 1304,
        "frame": "phone",
        "alt": "Studio's calendar with work spread across the month."
      },
      {
        "src": "/shots/studio/timer.webp",
        "width": 600,
        "height": 1304,
        "frame": "phone",
        "alt": "A Studio focus session counting down."
      },
      {
        "src": "/shots/studio/classes.webp",
        "width": 600,
        "height": 1304,
        "frame": "phone",
        "alt": "Studio's Classes screen."
      }
    ],
    "sections": [
      [
        "The problem",
        "Most planners sort assignments by due date, so everything piles up the night before. I wanted a planner that decides which day to actually do the work."
      ],
      [
        "What I built",
        "A SwiftUI app with a scheduler that puts each task on the lightest day before it's due, inside a 7-day window and a daily task limit, with strict, balanced or relaxed pacing. It also reads your timetable from a photo, even one shared straight from the Photos app, blocks distracting apps during Focus Mode with Apple's Screen Time framework, and has Home and Lock Screen widgets plus a Live Activity."
      ],
      [
        "Stack",
        "Swift, SwiftUI, WidgetKit, ActivityKit, FamilyControls, Appwrite with Node.js functions, RevenueCat, Sentry, and a Next.js website."
      ]
    ]
  },
  {
    "id": "stopby",
    "name": "StopBy",
    "tagline": "TODO: one-line pitch",
    "category": "In development",
    "status": "In development",
    "stats": [
      [
        "Status",
        "Building now"
      ],
      [
        "Platform",
        "TODO"
      ],
      [
        "Built with",
        "TODO"
      ]
    ],
    "links": [],
    "shots": [],
    "sections": [
      [
        "What it is",
        "TODO: what StopBy does and who it's for."
      ],
      [
        "Why I'm building it",
        "TODO: the problem it solves."
      ]
    ]
  },
  {
    "id": "grader",
    "name": "Grader",
    "title": "Python Grader",
    "tagline": "An autograder my AP CSP teacher uses with two classes.",
    "quote": {
      "text": "Dawid built a fully functional autograder for my AP Computer Science Principles class that has saved countless hours of grading and allowed my students to have a much shorter feedback loop on their programs!",
      "by": "Kyle Pfister, AP Computer Science Principles teacher"
    },
    "category": "Web app · TypeScript",
    "status": "In use",
    "stats": [
      [
        "Students",
        "~40 across 2 classes"
      ],
      [
        "Grading time",
        "Seconds per submit"
      ],
      [
        "Submissions graded",
        "1,655"
      ]
    ],
    "links": [],
    "shots": [
      {
        "src": "/shots/grader-submit.webp",
        "width": 1440,
        "height": 900,
        "frame": "browser",
        "alt": "A student's submission: 6 of 7 tests passed, with the teacher's hint on the failed test."
      },
      {
        "src": "/shots/grader-overview.webp",
        "width": 1440,
        "height": 900,
        "frame": "browser",
        "alt": "The teacher's view of one assignment: who has started, the average score, and which test students miss most."
      },
      {
        "src": "/shots/grader-gradebook.webp",
        "width": 1440,
        "height": 900,
        "frame": "browser",
        "alt": "The teacher's gradebook with scores and a late submission marked."
      }
    ],
    "sections": [
      [
        "The problem",
        "My AP CSP teacher graded Python by hand. Students waited days to find out their code was wrong."
      ],
      [
        "What I built",
        "Students write Python in the browser and press Submit. The server runs hidden tests and shows a grade within seconds. The teacher gets a gradebook, a CSV export for Schoology, and integrity signals for work that might not be the student's own."
      ],
      [
        "The hard part",
        "Running untrusted code from 40 teenagers on a server. Every submission runs in a fresh, locked-down process with no network, no file writes and no secrets, and there's a test suite of attacks it has to survive. The same Python runtime (Pyodide) runs in the browser and on the server, so code that works on Run works on Submit."
      ],
      [
        "Stack",
        "TypeScript, React, Fastify, PostgreSQL, Pyodide, Playwright and Vitest tests, GitHub Actions with a secret scan, deployed on Heroku."
      ]
    ]
  },
  {
    "id": "studyhub",
    "name": "Study Hub",
    "title": "AP World Study Hub",
    "tagline": "A study site I build a new chapter for every week of AP World History.",
    "category": "Website · JavaScript",
    "status": "Live",
    "stats": [
      [
        "Chapters",
        "8 and counting"
      ],
      [
        "Study tools",
        "5 per chapter"
      ],
      [
        "Hosting",
        "Vercel"
      ]
    ],
    "links": [
      [
        "Open the site",
        "https://dawidapworldstudy.vercel.app"
      ]
    ],
    "shots": [
      {
        "src": "/shots/hub-cheatsheet.webp",
        "width": 780,
        "height": 1688,
        "frame": "phone",
        "alt": "Chapter 18 cheat sheet."
      },
      {
        "src": "/shots/hub-flashcards.webp",
        "width": 780,
        "height": 1688,
        "frame": "phone",
        "alt": "Flashcards for Chapter 18."
      },
      {
        "src": "/shots/hub-quiz.webp",
        "width": 780,
        "height": 1688,
        "frame": "phone",
        "alt": "Quiz settings, including a matching mode."
      }
    ],
    "sections": [
      [
        "The problem",
        "Each AP World chapter has 70+ terms and the tests mix multiple choice with vocab matching. Flipping through the textbook wasn't cutting it."
      ],
      [
        "What I built",
        "One page per chapter with a cheat sheet ranked by how likely each term is to be tested, flashcards with starring, a quiz that practices the exact matching format our tests use, and a timeline. Progress saves on your device."
      ],
      [
        "Stack",
        "A single HTML, CSS and JavaScript file per site, no framework, deployed on Vercel from GitHub."
      ]
    ]
  },
  {
    "id": "pickyup",
    "name": "PickyUp",
    "tagline": "Find and join pickup soccer and basketball games near you.",
    "category": "iOS app · Swift",
    "status": "Open source",
    "stats": [
      [
        "Platform",
        "iPhone"
      ],
      [
        "Built with",
        "SwiftUI · Firebase"
      ],
      [
        "Features",
        "Map, RSVPs, friends, group chat"
      ]
    ],
    "links": [
      [
        "View on GitHub",
        "https://github.com/dawidp67/PickyUp"
      ]
    ],
    "shots": [],
    "sections": [
      [
        "The problem",
        "Pickup games get organized in scattered group chats, so if you're not in the right chat you never hear about them."
      ],
      [
        "What I built",
        "An iOS app that shows nearby games on a map. You can RSVP, add friends and chat with everyone who's going."
      ],
      [
        "Stack",
        "Swift, SwiftUI, MapKit, Firebase Auth and Firestore."
      ]
    ]
  },
  {
    "id": "sideline",
    "name": "Sideline",
    "title": "Sideline Replay",
    "tagline": "Live instant replay for my school's football team, on iPads they already own.",
    "category": "iPad app · Swift",
    "status": "Planned",
    "stats": [
      [
        "Devices",
        "4 iPads"
      ],
      [
        "Cloud servers",
        "0"
      ],
      [
        "Target",
        "Fall 2027 season"
      ]
    ],
    "links": [],
    "shots": [],
    "sections": [
      [
        "The problem",
        "My teacher coaches football and right now he memorizes plays to correct players between series. Live replay from the big film companies only comes in their most expensive packages."
      ],
      [
        "The plan",
        "One iPad at the top of the bleachers records each play. Seconds later it shows up on two coaches' iPads on the sideline and on a TV, where coaches can slow it down and draw on it."
      ],
      [
        "How it works",
        "The camera iPad is the server. The others find it on the local network with Bonjour and pull clips over HTTP, so nothing goes to the internet and video of players never leaves the team's devices. Clips delete themselves after 48 hours."
      ],
      [
        "Stack",
        "Swift, SwiftUI, AVFoundation, Network framework, PencilKit."
      ]
    ]
  }
];
