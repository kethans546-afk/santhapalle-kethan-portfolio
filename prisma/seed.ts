import { ExperienceType, PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding portfolio database for Santhapalle Kethan...");

  await prisma.profile.upsert({
    where: { id: "primary" },
    update: {
      name: "Santhapalle Kethan",
      role: "Computer Science & Engineering Student building web apps and core DSA systems",
      intro:
        "I am a student at SRMIST passionate about coding, full-stack web development, and foundational data structures in C and Java. Currently building interactive web applications and sharpening problem-solving skills.",
      bio: "As an engineering student at SRM Institute of Science and Technology (SRMIST), I enjoy learning how software works from low-level memory structures in C up to full-stack web applications with Java, Spring Boot, Next.js, and PostgreSQL.",
      location: "Tiruchirappalli, India",
      email: "kethans546@gmail.com",
      githubUrl: "https://github.com/kethans546-afk",
      linkedinUrl: "https://www.linkedin.com/in/kethan-s-b160ab382",
      resumeUrl: "/santhapalle-kethan-cv.pdf",
      photoUrl: "/images/avatar.svg",
      statusText: "Open to internships",
      currentlyLearning: ["Next.js 15", "Data Structures in C", "Spring Boot"],
      degree: "B.Tech in Engineering",
      institution: "SRM Institute of Science & Technology (SRMIST)",
      graduationYear: "2029",
      cgpa: null,
    },
    create: {
      id: "primary",
      name: "Santhapalle Kethan",
      role: "Computer Science & Engineering Student building web apps and core DSA systems",
      intro:
        "I am a student at SRMIST passionate about coding, full-stack web development, and foundational data structures in C and Java. Currently building interactive web applications and sharpening problem-solving skills.",
      bio: "As an engineering student at SRM Institute of Science and Technology (SRMIST), I enjoy learning how software works from low-level memory structures in C up to full-stack web applications with Java, Spring Boot, Next.js, and PostgreSQL.",
      location: "Tiruchirappalli, India",
      email: "kethans546@gmail.com",
      githubUrl: "https://github.com/kethans546-afk",
      linkedinUrl: "https://www.linkedin.com/in/kethan-s-b160ab382",
      resumeUrl: "/santhapalle-kethan-cv.pdf",
      photoUrl: "/images/avatar.svg",
      statusText: "Open to internships",
      currentlyLearning: ["Next.js 15", "Data Structures in C", "Spring Boot"],
      degree: "B.Tech in Engineering",
      institution: "SRM Institute of Science & Technology (SRMIST)",
      graduationYear: "2029",
      cgpa: null,
    },
  });

  const projects = [
    {
      slug: "railconnect",
      title: "RailConnect",
      summary:
        "Intelligent railway booking, seat-selection, and scannable QR digital travel pass web platform with Spring Boot & GitHub Pages demo.",
      description: `**RailConnect** is a comprehensive railway booking and journey assistance system featuring passenger search, interactive coach seat maps, dynamic fare calculation, and verifiable QR digital travel passes.

### Architecture Highlights
- **Dual-Mode Execution**: Runs against a full Java 17 / Spring Boot 3.3 REST API backend or standalone in the browser via \`railconnect-mock-engine.js\` on GitHub Pages.
- **Graph Routing & Seat Locking**: Implements Dijkstra multi-hop route discovery, a 10-minute concurrent seat lock countdown, and family berth clustering.`,
      problem:
        "Traditional booking demos break under concurrent seat reservations, lack multi-hop fallback routing when direct trains sell out, and do not provide verifiable digital travel passes.",
      solution:
        "Built a modular booking workflow combining Spring Boot REST services, a client-side simulated database fallback for instant web demos, interactive SVG seat layouts, and scannable QR digital passes.",
      features: [
        "Interactive coach seat selection with 10-minute countdown lock",
        "Scannable QR digital travel pass and PNR status lookup",
        "Dijkstra route optimizer and surge pricing fare breakdown",
        "Admin console for train fleet, route stops, and TTE verification",
      ],
      techStack: ["HTML5", "CSS3", "JavaScript", "Java 17", "Spring Boot", "H2 / SQL"],
      category: "Web",
      thumbnailUrl: "/images/projects/railconnect.svg",
      images: ["/images/projects/railconnect.svg"],
      liveUrl: "https://kethans546-afk.github.io/railconnect/",
      githubUrl: "https://github.com/kethans546-afk/railconnect",
      featured: true,
      order: 1,
      published: true,
    },
    {
      slug: "bento-portfolio",
      title: "Full-Stack Bento Portfolio",
      summary:
        "Database-backed personal portfolio built with Next.js 15, TypeScript, Tailwind CSS, PostgreSQL (Neon), Prisma ORM, and Resend.",
      description: `A calm, Apple-inspired **Bento Grid** personal portfolio where projects, skills, experience milestones, and contact messages live in PostgreSQL and are served through Zod-validated Node.js Route Handlers.

### Key Engineering Details
- **Database-Driven CMS**: Protected \`/admin\` dashboard lets the owner create, edit, publish, feature, and delete projects with instant ISR revalidation.
- **Contact Pipeline**: Validates input with Zod, enforces a 3-per-hour per-IP rate limit and honeypot spam check, persists messages to PostgreSQL, and forwards notifications via Resend.`,
      problem:
        "Static portfolios require editing code and redeploying every time a new project is added, and often lack server-side persistence for contact inquiries.",
      solution:
        "Engineered a full-stack Next.js 15 App Router application backed by Neon PostgreSQL and Prisma ORM, featuring a passcode-authenticated admin console and resilient contact delivery.",
      features: [
        "Responsive 4/2/1-column bento layout with light and dark modes",
        "Client-side category and tech-tag filtering with zero page reload",
        "Protected /admin project manager using httpOnly HMAC cookies",
        "Zod-validated REST API, dynamic OG image, sitemap.xml, and robots.txt",
      ],
      techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Resend"],
      category: "Web",
      thumbnailUrl: "/images/projects/bento-portfolio.svg",
      images: ["/images/projects/bento-portfolio.svg"],
      liveUrl: null,
      githubUrl: "https://github.com/kethans546-afk",
      featured: true,
      order: 2,
      published: true,
    },
    {
      slug: "stack-operation-c",
      title: "Stack Operations in C",
      summary:
        "Clean C implementation of an array-backed Stack data structure demonstrating Push, Pop, Display, Overflow, and Underflow handling.",
      description: `**Stack Operations in C** implements the Last-In, First-Out (LIFO) stack abstract data type using a fixed-capacity static array in C.

### Core Concepts Covered
- **Boundary Safety**: Explicit \`Stack Overflow\` detection when \`top == MAX - 1\` and \`Stack Underflow\` detection when \`top == -1\`.
- **Constant-Time Mutations**: \`O(1)\` push and pop pointer manipulation with clean interactive console traversal.`,
      problem:
        "Beginner data-structure implementations frequently omit boundary checks, leading to out-of-bounds array writes or silent memory corruption during stack underflow/overflow.",
      solution:
        "Wrote a structured, menu-driven C implementation that guards every push and pop operation against capacity limits and clearly prints stack state transitions.",
      features: [
        "O(1) Push and Pop operations on a static array stack",
        "Explicit Stack Overflow and Stack Underflow boundary checks",
        "Interactive LIFO stack state display from top to bottom",
        "Clean modular C functions suitable for DSA lab reference",
      ],
      techStack: ["C", "Data Structures", "Arrays", "CLI"],
      category: "Other",
      thumbnailUrl: "/images/projects/stack-operation.svg",
      images: ["/images/projects/stack-operation.svg"],
      liveUrl: null,
      githubUrl: "https://github.com/kethans546-afk/stack-operation.c",
      featured: false,
      order: 3,
      published: true,
    },
    {
      slug: "static-array-c",
      title: "Static Array in C",
      summary:
        "Foundational C program demonstrating contiguous static array allocation, indexed access, insertion, and sequential traversal.",
      description: `**Static Array in C** explores contiguous memory allocation and deterministic element traversal in C without dynamic heap overhead.

### Learning Outcomes
- **Memory & Indexing**: Demonstrates how base-address + offset arithmetic enables \`O(1)\` random access.
- **Structured Input/Output**: Clean traversal loops and bounds-safe array iteration.`,
      problem:
        "Understanding pointer arithmetic and fixed-size memory blocks is essential before moving to dynamic data structures like linked lists, stacks, and queues.",
      solution:
        "Created a focused C repository isolating static array declaration, population, bounds-aware indexing, and element traversal.",
      features: [
        "Contiguous fixed-size array allocation in C",
        "O(1) index-based lookup and sequential traversal",
        "Clear, readable source code for foundational DSA practice",
      ],
      techStack: ["C", "Algorithms", "Memory Layout"],
      category: "Other",
      thumbnailUrl: "/images/projects/static-array.svg",
      images: ["/images/projects/static-array.svg"],
      liveUrl: null,
      githubUrl: "https://github.com/kethans546-afk/static-array.c",
      featured: false,
      order: 4,
      published: true,
    },
  ];

  // Remove old placeholder projects if re-seeding
  await prisma.project.deleteMany({
    where: {
      slug: {
        notIn: projects.map((p) => p.slug),
      },
    },
  });

  for (const project of projects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: project,
      create: project,
    });
  }

  const skills = [
    // Frontend
    { name: "HTML5", group: "Frontend", order: 1 },
    { name: "CSS3", group: "Frontend", order: 2 },
    { name: "JavaScript", group: "Frontend", order: 3 },
    { name: "Next.js 15", group: "Frontend", order: 4 },
    { name: "TypeScript", group: "Frontend", order: 5 },
    { name: "Tailwind CSS", group: "Frontend", order: 6 },
    // Backend
    { name: "Node.js", group: "Backend", order: 1 },
    { name: "Spring Boot 3", group: "Backend", order: 2 },
    { name: "REST APIs", group: "Backend", order: 3 },
    { name: "Zod", group: "Backend", order: 4 },
    // Databases
    { name: "PostgreSQL", group: "Databases", order: 1 },
    { name: "Prisma ORM", group: "Databases", order: 2 },
    { name: "H2 Database", group: "Databases", order: 3 },
    { name: "SQL", group: "Databases", order: 4 },
    // Tools
    { name: "Git & GitHub", group: "Tools", order: 1 },
    { name: "GitHub Pages", group: "Tools", order: 2 },
    { name: "Vercel", group: "Tools", order: 3 },
    { name: "VS Code", group: "Tools", order: 4 },
    // Languages
    { name: "C", group: "Languages", order: 1 },
    { name: "Java", group: "Languages", order: 2 },
    { name: "JavaScript", group: "Languages", order: 3 },
    { name: "TypeScript", group: "Languages", order: 4 },
    { name: "HTML / CSS", group: "Languages", order: 5 },
  ];

  await prisma.skill.deleteMany();
  await prisma.skill.createMany({ data: skills });

  await prisma.experience.deleteMany();
  await prisma.experience.createMany({
    data: [
      {
        type: ExperienceType.EDUCATION,
        title: "B.Tech Undergraduate Student",
        organization: "SRM Institute of Science & Technology (SRMIST)",
        startDate: "2025",
        endDate: "2029 (Expected)",
        description:
          "Studying core computer science fundamentals, C programming, Data Structures & Algorithms, and full-stack software engineering.",
        order: 1,
      },
      {
        type: ExperienceType.WORK,
        title: "Student Developer — Web & DSA Projects",
        organization: "GitHub (kethans546-afk)",
        startDate: "2026",
        endDate: null,
        description:
          "Shipped RailConnect on GitHub Pages and built foundational C data-structure implementations (Stack Operations, Static Arrays).",
        order: 2,
      },
      {
        type: ExperienceType.CERT,
        title: "Full-Stack Next.js & PostgreSQL Engineering",
        organization: "Portfolio Capstone Build",
        startDate: "2026",
        endDate: "2026",
        description:
          "Built a production-ready personal portfolio using Next.js 15 App Router, Prisma ORM, Neon Postgres, Zod validation, and Resend.",
        order: 3,
      },
    ],
  });

  console.log("Database seeded successfully for Santhapalle Kethan.");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
