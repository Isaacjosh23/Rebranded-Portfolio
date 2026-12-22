// Projects shown in Selected work, and the copy for each technical breakdown
// modal. Add a project by adding an object; cards and modals render from here.
// TODO comments mark facts Joshua still needs to add (timelines, results).

export type ProjectLinks = {
  live: string;
  source: string;
};

export type ProjectDecision = {
  title: string;
  tradeOff: string;
};

export type ProjectBreakdown = {
  problem: string;
  role: string;
  timeline?: string; // e.g. "6 weeks, 2026". Hidden when empty.
  approach: string[];
  decisions: ProjectDecision[];
  hardestProblem: {
    summary: string;
    code?: string;
  };
  accessibilityAndPerformance: string[];
  results: string[];
  nextSteps: string[];
};

export type Project = {
  slug: string;
  number: string;
  category: string;
  stackLine: string;
  title: string;
  summary: string;
  description: string;
  stack: string[];
  links: ProjectLinks;
  // The card's terminal preview: a command, a note, then two output lines.
  preview: {
    command: string;
    note: string;
    output: [string, string];
  };
  breakdown: ProjectBreakdown;
};

export const projects: Project[] = [
  {
    slug: "pytutor-ai",
    number: "01",
    category: "AI LEARNING PLATFORM",
    stackLine: "Next.js / Pyodide / Gemini",
    title: "PyTutor AI",
    summary:
      "Learn Python in one browser tab: lesson, editor, real Python runtime and an AI tutor that hints instead of answering.",
    description:
      "Python runs in the browser through WebAssembly, coding quizzes grade themselves, and the AI tutor asks guiding questions instead of handing over answers.",
    stack: [
      "Next.js",
      "TypeScript",
      "Pyodide",
      "Monaco",
      "Gemini",
      "Redux Toolkit",
      "Supabase",
      "Tailwind CSS",
    ],
    links: {
      live: "https://pytutor-ai-beta.vercel.app",
      source: "https://github.com/Isaacjosh23/pytutor-ai",
    },
    preview: {
      command: "python lesson_04.py",
      note: "running in the browser",
      output: ["quiz 3/3 passed", "tutor: what does range(5) return?"],
    },
    breakdown: {
      problem:
        "Secondary school students learning Python often give up before they write a line, because installing Python and an editor is the first hurdle. General chatbots make it worse by handing over full solutions, so students copy instead of learn.",
      role: "Solo build: product idea, UI, curriculum structure, Python runtime, quiz grading, AI prompt design, auth and database.",
      // TODO: timeline, e.g. "6 weeks, 2026"
      approach: [
        "A three-panel workspace (lesson, code editor, tutor chat) with resizable panels, so learners never leave the page.",
        "Code runs client-side with Pyodide, CPython compiled to WebAssembly. A usePyodide hook loads the runtime once and redirects stdout and stderr into an output console.",
        "The tutor is a Next.js API route that calls Gemini 2.5 Flash with a Socratic system prompt, so it answers with hints and questions.",
        "Redux Toolkit holds auth state; React Context holds curriculum, quiz, notes and chat state. Progress and notes are saved per user in Supabase.",
      ],
      decisions: [
        {
          title: "Run Python in the browser, not on a server",
          tradeOff:
            "No server sandbox to secure or pay for, and code runs instantly offline once loaded. The cost is a large first download, so the runtime loads only when a learner first runs code.",
        },
        {
          title: "Grade coding questions by comparing output",
          tradeOff:
            "Simple and works for any beginner exercise. It can't judge code style or efficiency, so it normalises whitespace, case and numbers to avoid failing correct answers.",
        },
        {
          title: "Prompt the AI to guide, not solve",
          tradeOff:
            "Learners have to think, which is the point. Some get frustrated, so the tutor gives stronger hints the more they ask.",
        },
      ],
      hardestProblem: {
        summary:
          "Auto-grading had to accept correct answers that print slightly differently, such as extra spaces, different capitalisation or 5 versus 5.0. I compare output line by line after normalising each line, and treat numeric lines as equal when their values match.",
        code: `function compareOutputs(actual: string, expected: string) {
  const a = actual.split("\\n").map(normalizeLine).filter(Boolean);
  const e = expected.split("\\n").map(normalizeLine).filter(Boolean);
  if (a.length !== e.length) return false;
  return a.every((line, i) =>
    line === e[i] || parseFloat(line) === parseFloat(e[i]),
  );
}`,
      },
      accessibilityAndPerformance: [
        "The Python runtime is loaded on demand and cached on window, so it downloads once per session.",
        "Clear loading, running and error states in the output console.",
        "Built on Radix primitives (shadcn/ui) for keyboard-friendly tabs, dialogs and menus.",
      ],
      results: [
        "Live at pytutor-ai-beta.vercel.app with a full curriculum, quizzes and saved progress.",
        // TODO: add usage numbers or feedback from students or teachers.
      ],
      nextSteps: [
        "Run Python in a Web Worker so long-running code can't freeze the page.",
        "Add hidden test cases to coding questions, beyond comparing printed output.",
        "A teacher dashboard to see class progress.",
      ],
    },
  },
  {
    slug: "gst-212-assistant",
    number: "02",
    category: "AI STUDY ASSISTANT",
    stackLine: "RAG / pgvector / Gemini",
    title: "GST 212 Assistant",
    summary:
      "A course chatbot for University of Ilorin students that answers only from the official textbook.",
    description:
      "Retrieval-augmented answers grounded in the course textbook, with saved conversations, AI chat titles and a polite no when the book doesn't cover it.",
    stack: [
      "Next.js",
      "TypeScript",
      "Gemini",
      "Supabase",
      "pgvector",
      "Redux Toolkit",
      "Tailwind CSS",
    ],
    links: {
      live: "https://gns212chatbot.vercel.app",
      source: "https://github.com/Isaacjosh23/gns212-chatbot",
    },
    preview: {
      command: "npm run ingest",
      note: "chunking textbook",
      output: ["412 chunks embedded", "match_documents: top 10"],
    },
    breakdown: {
      problem:
        "Students in GST 212 (Philosophy, Logic and Human Existence) used general chatbots to revise, but those answers often contradicted what the lecturer teaches. They needed answers that come from the course textbook itself.",
      role: "Solo build: ingestion pipeline, retrieval API, prompt design, chat UI, auth and database schema.",
      // TODO: timeline, e.g. "4 weeks, 2026"
      approach: [
        "A one-time ingestion script splits the textbook into roughly 400-word chunks with a 50-word overlap, keeps chapter and page, and stores a 768-dimension Gemini embedding for each chunk in Supabase pgvector.",
        "For each question, the API route embeds it, runs a vector similarity search for the 10 closest chunks, and sends them to Gemini 2.5 Flash with the chat history and a system prompt.",
        "Conversations and messages are saved per user. A separate route generates a short title for each new chat.",
        "Redux Toolkit for auth, React Context for chat state, shadcn/ui for the interface.",
      ],
      decisions: [
        {
          title: "Retrieval-augmented generation instead of fine-tuning",
          tradeOff:
            "Cheap, quick to update when the textbook changes, and every answer can be traced to a passage. Answer quality depends on retrieval, so chunk size and overlap had to be tuned.",
        },
        {
          title: "Overlapping chunks that keep chapter and page",
          tradeOff:
            "Ideas that cross a chunk boundary still get retrieved together, and answers can point to where they came from. The overlap stores some text twice.",
        },
        {
          title: "Decline when the textbook has nothing relevant",
          tradeOff:
            "Students sometimes get no answer, but they never get a confident wrong one.",
        },
      ],
      hardestProblem: {
        summary:
          "Questions about multi-part topics, such as the four modes of philosophy, often came back with parts missing because one chunk held only half the list. Overlapping chunks, retrieving 10 instead of a few, and a prompt that asks the model to cover every part fixed most of these gaps.",
      },
      accessibilityAndPerformance: [
        "Markdown answers render as real headings and lists, which read better for screen reader users than a wall of text.",
        "A typing indicator while the model answers, and a friendly message when the AI is rate-limited.",
        "Responsive layout with a collapsible sidebar for revising on a phone.",
      ],
      results: [
        "Live at gns212chatbot.vercel.app, with email and Google sign-in.",
        // TODO: add how many students used it, or feedback.
      ],
      nextSteps: [
        "Show the chapter and page each answer came from.",
        "Stream answers token by token instead of waiting for the full reply.",
        "Make the ingestion pipeline reusable for other courses.",
      ],
    },
  },
  {
    slug: "adeoluwa-26",
    number: "03",
    category: "CLIENT EVENT PLATFORM",
    stackLine: "Next.js / Supabase Realtime",
    title: "Adeoluwa '26",
    summary:
      "A client's wedding website with online RSVP and a live coordinator dashboard, used by real guests.",
    description:
      "Guests RSVP online; coordinators see responses live, get push notifications, and export personalised PDF guest passes in one ZIP.",
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Realtime",
      "Web Push",
      "React PDF",
      "JSZip",
      "Tailwind CSS",
    ],
    links: {
      live: "https://adeoluwa26.vercel.app",
      source: "https://github.com/Isaacjosh23/adeoluwa",
    },
    preview: {
      command: "rsvp --watch",
      note: "new RSVP: 2 guests",
      output: ["push sent to coordinators", "passes.zip ready"],
    },
    breakdown: {
      problem:
        "A couple needed a wedding website where guests could RSVP, and their coordinators needed one place to track guests, admit them at the door and keep up as responses came in, without spreadsheets.",
      role: "Freelance, solo build for the client: design build-out, guest site, RSVP backend, coordinator dashboard and deployment.",
      // TODO: timeline, e.g. "5 weeks, 2026"
      approach: [
        "A public site (story timeline, event details, countdown, guest messages) and a protected coordinator dashboard in one Next.js app, with middleware guarding every admin route.",
        "RSVPs go through an API route that validates fields, guest count and the RSVP deadline on the server.",
        "The dashboard subscribes to Supabase Realtime on the RSVP table and refreshes when anything changes, so new guests appear without a reload.",
        "A service worker and Web Push (VAPID) send coordinators a browser notification for every new RSVP.",
        "Each confirmed guest gets a PDF access card generated with React PDF; selected guests can be exported together as one ZIP.",
      ],
      decisions: [
        {
          title: "Supabase Realtime instead of polling",
          tradeOff:
            "Updates arrive instantly and the dashboard does no work while idle. It adds a live connection per open dashboard, which is fine for a handful of coordinators.",
        },
        {
          title: "Generate PDFs on the server",
          tradeOff:
            "Guest passes look identical on every device and the browser bundle stays small. Bulk exports take a few seconds, so the button shows progress.",
        },
        {
          title: "Validate RSVPs on the server, with a deadline",
          tradeOff:
            "Bad or late submissions can't sneak in from a modified form. Guests after the deadline need to contact the couple directly.",
        },
      ],
      hardestProblem: {
        summary:
          "Coordinators wanted every selected guest's pass in one download. The bulk route checks the session, fetches only confirmed guests, renders each PDF in parallel and streams back a single ZIP.",
        code: `const zip = new JSZip();
await Promise.all(
  guests.map(async (guest) => {
    const pdf = await generateEventPassPDF(guest);
    zip.file(\`\${guest.first_name}_\${guest.guest_id}.pdf\`, pdf);
  }),
);
return new NextResponse(await zip.generateAsync({ type: "uint8array" }));`,
      },
      accessibilityAndPerformance: [
        "Background music starts muted and has a visible mute toggle.",
        "A separate mobile layout for the guest table, since coordinators check it on their phones.",
        "Server-side validation messages shown next to each RSVP field.",
      ],
      results: [
        "Used by real guests and coordinators for the client's wedding.",
        // TODO: add the number of RSVPs or guests handled, and the client's feedback.
      ],
      nextSteps: [
        "A QR code on each pass, scanned at the door to check guests in.",
        "Email the pass to each guest automatically when they're confirmed.",
      ],
    },
  },
  {
    slug: "tribute-letters",
    number: "04",
    category: "MODERATED COMMUNITY SITE",
    stackLine: "Next.js / Zod / Supabase",
    title: "Tribute Letters",
    summary:
      "A tribute website where visitors write letters that an admin approves before they go public.",
    description:
      "A gallery, videos and a letter form validated with Zod; every letter waits in a moderation queue until an admin approves it.",
    stack: [
      "Next.js",
      "TypeScript",
      "React Hook Form",
      "Zod",
      "Supabase",
      "Framer Motion",
      "Tailwind CSS",
    ],
    links: {
      live: "https://apostle-muyiwa.vercel.app",
      source: "https://github.com/Isaacjosh23/apostle-muyiwa",
    },
    preview: {
      command: "letters --queue",
      note: "3 pending review",
      output: ["approved: 'Thank you, sir'", "declined: spam"],
    },
    breakdown: {
      problem:
        "A church wanted a place for members to honour their leader with photos, videos and personal letters, but anything posted publicly had to be checked first.",
      role: "Solo build: public site, letter form and validation, moderation dashboard, auth and API routes.",
      // TODO: timeline, e.g. "4 weeks, 2026"
      approach: [
        "Public pages for the gallery (category tabs and a lightbox), videos (modal player) and letters, with an animated intro built in Framer Motion.",
        "The letter form uses React Hook Form with a Zod schema, so the same rules give inline errors in the browser and are checked again in the API route.",
        "New letters are saved as pending. The admin dashboard lists them, opens each one in a detail view and sets it to approved or declined.",
        "Admin routes check the session and accept only valid status values; middleware protects every admin page.",
      ],
      decisions: [
        {
          title: "One Zod schema for client and server",
          tradeOff:
            "Validation rules live in one place and can't drift apart. The schema ships to the browser, which is a small cost.",
        },
        {
          title: "Moderate before publishing",
          tradeOff:
            "Nothing inappropriate ever appears publicly. Writers wait for approval, so the form tells them their letter is under review.",
        },
      ],
      hardestProblem: {
        summary:
          "The admin needed to see new letters as they arrived without refreshing. A small auto-refresher re-fetches the queue in the background, and status changes go through a PATCH route that rejects anything other than pending, approved or declined.",
      },
      accessibilityAndPerformance: [
        "Inline, plain-language form errors tied to each field.",
        "Lightbox and video modal close with Esc and the close button.",
        "Responsive layout with a dedicated mobile menu.",
      ],
      results: [
        "Live at apostle-muyiwa.vercel.app.",
        // TODO: add how many letters were written and approved.
      ],
      nextSteps: [
        "Replace polling with Supabase Realtime for the moderation queue.",
        "Email the writer when their letter is approved.",
      ],
    },
  },
];
