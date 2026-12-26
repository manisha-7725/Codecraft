
export type Course = {
  slug: string;
  title: string;
  level: string;
  levelName: string;
  grades: string;
  lessons: string;
  platform: string;
  image: string;
  description: string;
  idealFor: string;
  optional?: boolean;
};

export const courses: Course[] = [
  // LEVEL 1 – SPARK (KG–3)
  {
    slug: "scratch-wonders",
    title: "Scratch Wonders",
    level: "Level 1",
    levelName: "Spark",
    grades: "KG–3",
    lessons: "16+",
    platform: "Scratch",
    image: "/course-scratch.jpg",
    description:
      "Create animations, characters, stories and simple games using colorful block-based coding.",
    idealFor:
      "Young beginners who want to explore coding through creativity, animation and storytelling.",
  },
  {
    slug: "codecraft-junior",
    title: "Kode Qraft Junior",
    level: "Level 1",
    levelName: "Spark",
    grades: "KG–3",
    lessons: "12",
    platform: "Code.org",
    image: "/kodeqraft-hero.png",
    description:
      "Learn the first steps of programming through playful puzzles and interactive coding challenges.",
    idealFor:
      "Children who are completely new to coding and enjoy solving puzzles.",
  },
  {
    slug: "junior-coder",
    title: "Junior Coder",
    level: "Level 1",
    levelName: "Spark",
    grades: "KG–3",
    lessons: "14",
    platform: "Code.org, Scratch",
    image: "/courses/junior-coder.jpg",
    description:
      "Explore sprites, sounds and movement while creating your own interactive coding projects.",
    idealFor:
      "Young learners ready to move from simple puzzles to creating their own projects.",
  },
  {
    slug: "mini-himalayan-heritage",
    title: "Mini Himalayan Heritage",
    level: "Level 1",
    levelName: "Spark",
    grades: "KG–3",
    lessons: "8",
    platform: "Scratch",
    image: "/course-heritage.jpg",
    description:
      "Discover Himalayan mountains, festivals and stories through fun animations and creative coding.",
    idealFor:
      "Young learners interested in storytelling, creativity and Himalayan culture.",
  },

  // LEVEL 2 – BUILD (GRADES 4–6)
  {
    slug: "pro-junior-coder",
    title: "Pro Junior Coder",
    level: "Level 2",
    levelName: "Build",
    grades: "4–6",
    lessons: "16",
    platform: "Scratch",
    image: "/programs-banner.jpg",
    description:
      "Explore variables, functions and clones to create bigger and smarter coding projects.",
    idealFor:
      "Students who understand basic coding and want to develop more advanced Scratch projects.",
  },
  {
    slug: "mini-game-masterclass",
    title: "Mini Game Masterclass",
    level: "Level 2",
    levelName: "Build",
    grades: "4–6",
    lessons: "14",
    platform: "Scratch",
    image: "/course-games.jpg",
    description:
      "Design complete games with levels, scores, lives and enemies using Scratch.",
    idealFor:
      "Students who enjoy gaming and want to learn how games are designed and created.",
  },
  {
    slug: "pro-codecraft",
    title: "Pro Kode Qraft",
    level: "Level 2",
    levelName: "Build",
    grades: "4–6",
    lessons: "16",
    platform: "PictoBlox",
    image: "/kids-learning.png",
    description:
      "Explore sensors, sound and simple AI features such as face and speech recognition using blocks.",
    idealFor:
      "Students interested in interactive technology and their first introduction to AI.",
  },
  {
    slug: "himalayan-heritage-build",
    title: "Himalayan Heritage",
    level: "Level 2",
    levelName: "Build",
    grades: "4–6",
    lessons: "8",
    platform: "Scratch, PictoBlox",
    image: "/testimonials-banner.jpg",
    description:
      "Create interactive maps, festival animations and quiz games inspired by Himalayan culture and history.",
    idealFor:
      "Students who enjoy combining technology, culture, history and creativity.",
  },

  // LEVEL 3 – CREATE (GRADES 7–9)
  {
    slug: "pro-coder",
    title: "Pro Coder",
    level: "Level 3",
    levelName: "Create",
    grades: "7–9",
    lessons: "16",
    platform: "MIT App Inventor",
    image: "/courses/pro-coder.jpg",
    description:
      "Design and build your own mobile applications using screens, buttons and data.",
    idealFor:
      "Students interested in mobile apps and creating useful digital solutions.",
  },
  {
    slug: "game-masterclass",
    title: "Game Masterclass",
    level: "Level 3",
    levelName: "Create",
    grades: "7–9",
    lessons: "14",
    platform: "Scratch",
    image: "/courses/game-masterclass.jpg",
    description:
      "Build multi-level games with scoring systems, clones and smooth character movement.",
    idealFor:
      "Students who want to develop more complex games and learn game planning.",
  },
  {
    slug: "python-explorers",
    title: "Python Explorers",
    level: "Level 3",
    levelName: "Create",
    grades: "7–9",
    lessons: "18",
    platform: "Google Colab",
    image: "/courses/python-explorers.jpg",
    description:
      "Learn Python variables, loops, conditions and functions through practical coding challenges.",
    idealFor:
      "Students ready to move from block-based coding to text-based programming.",
  },
  {
    slug: "turtlenova-with-python",
    title: "TurtleNova with Python",
    level: "Level 3",
    levelName: "Create",
    grades: "7–9",
    lessons: "12",
    platform: "Google Colab",
    image: "/courses/turtlenova-python.jpg",
    description:
      "Create colorful patterns, shapes and animations using Python Turtle graphics and logical thinking.",
    idealFor:
      "Students who enjoy visual creativity and want to strengthen their Python skills.",
  },
  {
    slug: "himalayan-heritage-create",
    title: "Himalayan Heritage (Add-on)",
    level: "Level 3",
    levelName: "Create",
    grades: "7–9",
    lessons: "8",
    platform: "Scratch",
    image: "/courses/heritage-create.jpg",
    description:
      "Tell stories about Himalayan heritage and culture through creative coding projects.",
    idealFor:
      "Students interested in expressing cultural stories through technology.",
  },

  // LEVEL 4 – INNOVATE (GRADES 10–12)
  {
    slug: "python-beginner",
    title: "Python Beginner",
    level: "Level 4",
    levelName: "Innovate",
    grades: "10–12",
    lessons: "18",
    platform: "Google Colab",
    image: "/courses/python-beginner.jpg",
    description:
      "Start Python programming with data types, loops, functions, lists and a practical mini project.",
    idealFor:
      "Beginners who want to learn real-world programming without previous coding experience.",
  },
  {
    slug: "turtlenova-pro",
    title: "TurtleNova Pro",
    level: "Level 4",
    levelName: "Innovate",
    grades: "10–12",
    lessons: "12",
    platform: "Google Colab",
    image: "/courses/turtlenova-pro.jpg",
    description:
      "Explore advanced Python graphics, functions, recursion and generative art.",
    idealFor:
      "Students who already understand Python basics and want to explore advanced creative programming.",
  },
  {
    slug: "ai-ml-lab",
    title: "AI/ML Lab",
    level: "Level 4",
    levelName: "Innovate",
    grades: "10–12",
    lessons: "27",
    platform: "Google Colab",
    image: "/course-ai.jpg",
    description:
      "Explore data, Pandas, Scikit-learn, neural networks and predictive models through practical projects.",
    idealFor:
      "Students interested in artificial intelligence, machine learning and data science.",
  },
  {
    slug: "codeninjas",
    title: "CodeNinjas",
    level: "Level 4",
    levelName: "Innovate",
    grades: "10–12",
    lessons: "8",
    platform: "PictoBlox",
    image: "/courses/codeninjas.jpg",
    description:
      "Solve mission-based coding puzzles and develop programming skills through interactive challenges.",
    idealFor:
      "Students who enjoy puzzle-solving and structured coding challenges.",
    optional: true,
  },
  {
    slug: "pygame-studio",
    title: "Pygame Studio",
    level: "Level 4",
    levelName: "Innovate",
    grades: "10–12",
    lessons: "8",
    platform: "Python, Pygame",
    image: "/courses/pygame-studio.jpg",
    description:
      "Build your own 2D games using Python, sprites, sound and scoring systems.",
    idealFor:
      "Students with Python basics who want to explore game development.",
    optional: true,
  },
];

export const levels = [
  {
    id: "Level 1",
    name: "Spark",
    grades: "KG–3",
    description:
      "Discover coding through playful activities, puzzles, animations and storytelling.",
    outcomes: [
      "Understand sequences, loops and events",
      "Create animations and digital stories",
      "Build confidence using computers",
    ],
  },
  {
    id: "Level 2",
    name: "Build",
    grades: "Grades 4–6",
    description:
      "Build bigger coding projects, interactive games and explore the basics of AI.",
    outcomes: [
      "Understand variables, conditions and functions",
      "Develop games and plan projects",
      "Explore AI using block-based tools",
    ],
  },
  {
    id: "Level 3",
    name: "Create",
    grades: "Grades 7–9",
    description:
      "Create mobile apps, multi-level games and practical Python projects.",
    outcomes: [
      "Build mobile apps and multi-level games",
      "Learn Python programming fundamentals",
      "Develop graphics, logic and debugging skills",
    ],
  },
  {
    id: "Level 4",
    name: "Innovate",
    grades: "Grades 10–12",
    description:
      "Explore advanced Python, game development, artificial intelligence and machine learning.",
    outcomes: [
      "Learn Python from basics to advanced concepts",
      "Explore data science and machine learning",
      "Build practical and portfolio-ready projects",
    ],
  },
];
