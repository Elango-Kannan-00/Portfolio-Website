import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import PixelCard from "./components/PixelCard";
import Particles from "./components/Particles";
import { useDispatch, useSelector } from "react-redux";
import {
  Download,
  GraduationCap,
  FolderKanban,
  Trophy,
  Mail,
  Linkedin,
  Github,
  BookOpen,
  Star,
} from "lucide-react";
import { incrementLike, hydrateLikeState } from "./store/portfolioSlice";

function App() {
  const [activeAchievementCategory, setActiveAchievementCategory] =
    useState(null);
  const [activeAchievementIndex, setActiveAchievementIndex] = useState(null);
  const [activeAchievementItems, setActiveAchievementItems] = useState(null);
  const dispatch = useDispatch();
  const likeCount = useSelector((state) => state.portfolio.likeCount);
  const hasLiked = useSelector((state) => state.portfolio.hasLiked);

  const projectsData = [
    {
      title: "Expense Tracker",
      description:
        "A full-stack expense management application built with React, Spring Boot, PostgreSQL, and secure server-side sessions for account-based expense tracking, summaries, and charts.",
      image: "/images/projects/expense-tracker.png",
      githubLink: "https://github.com/Elango-Kannan-00/Expense-Tracker.git",
      singleAction: true,
    },
    {
      title: "ResolveR - Complaint Management System",
      description:
        "A role-based Complaint Management System that streamlines campus grievance handling with dedicated Student, HOD, and Admin portals.",
      image: "/images/projects/resolver-logo.png",
      demoLink: "https://resolve-r-frontend.vercel.app/",
      githubLink: "https://github.com/Elango-Kannan-00/ResolveR-Backend.git",
    },
    {
      title: "NeerMai Valam - Equitable Rural Water Management System",
      description:
        "An IoT-enabled Equitable water distribution and monitoring system that automates equitable rural water supply using the 55 LPCD standard.",
      image: "/images/projects/logo.png",
      githubLink: "https://github.com/Elango-Kannan-00/NeerMai-Valam",
      singleAction: true,
    },
    {
      title: "Student Management System",
      description:
        "A RESTful Student Management System that streamlines student record management with CRUD operations, validation, and database integration.",
      image: "/images/projects/student-management-system.png",
      githubLink: "https://github.com/Elango-Kannan-00/SMS-SpringBoot-Backend",
      singleAction: true,
    },
    {
      title: "Employee Management System",
      description:
        "A Spring Boot-based Employee Management System that simplifies employee record management through secure CRUD operations and RESTful APIs.",
      image: "/images/projects/employee-management-system.webp",
      githubLink: "https://github.com/Elango-Kannan-00/EMS-SpringBoot-Backend",
      singleAction: true,
    },
    {
      title: "Article Recommendation",
      description:
        "A content-based recommendation system that analyzes article titles to understand user intent and suggests the top 5 similar articles instantly. Built with Machine Learning and deployed using Flask for real-time interaction.",
      image: "/images/projects/article.jpg",
      demoLink: "https://article-recommendation.vercel.app/",
      githubLink: "https://github.com/Logic-Loom-00/Article_Recommendation.git",
    },
    {
      title: "SleepSentrix",
      description:
        "An IoT-enabled smart ankle band that uses sensors like accelerometer, gyroscope, GPS, and camera to monitor movement and send real-time alerts to loved ones in case of emergencies.",
      image: "/images/projects/sleepsentrix.png",
      demoLink: "#",
      githubLink: "https://github.com/Elango-Kannan-00/Sleep-Sentrix.git",
      singleAction: true,
    },
  ];

  const achievementCategories = [
    {
      id: "certifications",
      title: "Certifications",
      items: [
        {
          id: "cefr",
          title: "EF SET - CEFR Certification (B2 Upper Intermediate)",
          image: "/images/achievements/Certifications/EF SET Certificate.jpg",
          detail:
            "Demonstrated upper-intermediate English proficiency in listening, speaking, reading, and writing based on the CEFR standard. Able to communicate effectively in professional and academic contexts with clear understanding of complex content.",
        },
        {
          id: "html",
          title: "GeeksforGeeks - Foundations of HTML",
          image: "/images/achievements/Certifications/Foundation of HTML.jpg",
          detail:
            "Learned core HTML concepts including semantic elements, page structure, forms, links, and media integration. Built a strong foundation for creating well-structured and accessible web pages.",
        },
        {
          id: "html",
          title: "GeeksforGeeks - Foundations of CSS",
          image: "/images/achievements/Certifications/Foundation of CSS.jpg",
          detail:
            "Learned core HTML concepts including semantic elements, page structure, forms, links, and media integration. Built a strong foundation for creating well-structured and accessible web pages.",
        },
        {
          id: "cert-industry-4",
          title: "NPTEL - Industry 4.0 (Elite)",
          image: "/images/achievements/Certifications/Industry 4.o.jpg",
          detail:
            "Successfully completed the NPTEL course, gaining foundational knowledge in smart manufacturing, automation, and IIoT technologies.",
        },
        {
          id: "cert-social-networks",
          title: "NPTEL - Social Networks (Elite)",
          image: "/images/achievements/Certifications/Social Networks.jpg",
          detail:
            "Completed NPTEL certification and developed strong understanding of network analysis, graph theory, and real-world social network applications.",
        },
        {
          id: "cert-cloud-computing",
          title: "HCL GUVI - Introduction to Cloud Computing",
          image:
            "/images/achievements/Certifications/Introduction to Cloud Computing.png",
          detail:
            "Completed NPTEL certification and developed strong understanding of network analysis, graph theory, and real-world social network applications.",
        },
        {
          id: "cert-devops",
          title: "HCL GUVI - Fundamentals of DevOps",
          image:
            "/images/achievements/Certifications/Introduction to DevOps.png",
          detail:
            "Completed NPTEL certification and developed strong understanding of network analysis, graph theory, and real-world social network applications.",
        },
        {
          id: "cert-mysql",
          title: "Learnz Connect - MySQL",
          image: "/images/achievements/Certifications/MySQL.png",
          detail:
            "Completed LearnzConnect certification and developed strong understanding of MySQL basics.",
        },
        {
          id: "aifluency",
          title: "Anthropic - AI Fluency: Framework and Foundations",
          image:
            "/images/achievements/Certifications/AI Fluency Framework and Foundations.jpg",
          detail:
            "Completed Anthropic Academy certification on AI Fluency: Framework and Foundations, where I came to know about the 4D's and basics of Prompt Engineering.",
        },
      ],
    },
    {
      id: "co-curriculars",
      title: "Co-curriculars",
      items: [
        {
          id: "co-11th-rank",
          title: "School Topper (11th Grade) - AY 2022",
          image: "/images/achievements/Co-Curriculars/11th rank.jpeg",
          detail:
            "School Topper – Overall 3rd Rank (11th Grade) - Recognized as School Topper for securing Overall 3rd Rank in Grade 11 through consistent academic excellence.",
        },
        {
          id: "co-12th-rank",
          title: "School Topper (12th Grade) - AY 2023",
          image: "/images/achievements/Co-Curriculars/12th rank.jpeg",
          detail:
            "School Topper – Overall 1st Rank (12th Grade) - Recognized as School Topper for securing Overall 1st Rank in Grade 12 through consistent academic excellence.",
        },
        {
          id: "co-academic-topper",
          title: "Academic Topper - 1st Year",
          image:
            "/images/achievements/Co-Curriculars/Academic Topper 1st YR.jpg",
          detail:
            "Earned the Academic Topper Award in my first year for achieving high academic standards throughout the year by scoring CGPA 9.216/10.",
        },
        {
          id: "co-paper-publication",
          title: "Research Paper Publication - SleepSentrix",
          image: "/images/achievements/Co-Curriculars/EK-Paper_Publishment.jpg",
          detail:
            "Published a research paper in IRJAEH for the project - SleepSentrix: An IoT-Enabled Ankle Wearable for Sleepwalking Detection, focusing on innovative healthcare monitoring solutions.",
        },
        {
          id: "co-achiever-award",
          title: "Achiever Award - Academic Year 2025-2026",
          image: "/images/achievements/Co-Curriculars/Achiever award.png",
          detail:
            "Recognized as an Achiever - 2026 for outstanding academic, leadership, and extracurricular accomplishments, including a Scopus-indexed research publication, district-level competition success, and Anna University zonal sports achievement.",
        },
        {
          id: "co-achiever-award",
          title: "Top 500 in Niral Thiruizha 3.o",
          image: "/images/achievements/Co-Curriculars/logo.png",
          detail:
            "Selected among the Top 500 teams among 24000 ideas in Niral Thiruvizha 3.0 and awarded ₹15,000 in prototype development funding for the NeerMai Valam Equitable rural water management project.",
        },
        {
          id: "co-apj-abdul-kalam-award",
          title: "Dr. APJ Abdul Kalam Award - Best Engineering Student",
          image:
            "/images/achievements/Co-Curriculars/Dr. APJ Abdul Kalam award photo.jpg",
          detail:
            "Honoured with the Dr. APJ Abdul Kalam Award for Best Engineering Student for outstanding academic performance and achievement.",
        },
      ],
    },
    {
      id: "leaderships",
      title: "Leaderships",
      items: [
        {
          id: "lead-eldp",
          title:
            "Finalist - Entreprenuership and Leadership Development Program",
          image: "/images/achievements/Leadership/ELDP.jpg",
          detail:
            "Selected as a finalist in Moonshot Inc’s Entrepreneurship and Leadership Development Program; led a team through ideation, strategy development, and final-round presentation.",
        },
        {
          id: "lead-representative",
          title: "Best Class Representative - 2nd Year",
          image: "/images/achievements/Leadership/Representative 2nd YR.jpg",
          detail:
            "Awarded for outstanding leadership in both odd and even semesters, and reappointed for an additional semester based on performance and responsibility.",
        },
        {
          id: "lead-gfg-cm",
          title: "GeeksforGeeks - Campus Mantri",
          image: "/images/achievements/Leadership/gfg cm.png",
          detail:
            "Campus Mantri – GeeksforGeeks (KIOT) I actively promote coding culture, organize technical events, and build a strong developer community on campus. I serve as a bridge between students and the GeeksforGeeks platform, encouraging peer learning, problem-solving, and skill development.",
        },
        {
          id: "code-to-career",
          title: "Technical Speaker - Workshop : Code to Career",
          image: "/images/achievements/Leadership/code-to-career.jpeg",
          detail:
            "Delivered a technical talk during our college symposium workshop 'Code to Career' on the topics of Data Science, Data Engineering, Data Analytics, and LinkedIn Profile Management. Guided students on career pathways, required skillsets, and strategies to build a strong professional presence.",
        },
        {
          id: "linkedin-career",
          title: "Technical Speaker - Career & LinkedIn",
          image: "/images/achievements/Leadership/linkedin-career.jpg",
          detail:
            "Delivered a career guidance session for junior students, organized by the IEEE Computer Society Student Branch of our department. Shared insights on the importance of maintaining a strong LinkedIn profile, building an effective resume, and developing a professional presence, along with general guidance on career preparation and opportunities.",
        },
      ],
    },
    {
      id: "extra-curriculars",
      title: "Extra curriculars",
      items: [
        {
          id: "extra-awareness-creative",
          title: "Awareness & Creative Initiatives",
          image:
            "/images/achievements/Extra-Curriculars/Awareness and Creative Initiatives/Reels Competition.jpg",
          detail:
            "This subsection highlights awareness-driven and creative initiatives, including mime performances for social causes, digital awareness videos, and public-impact content creation through competition reels.",
        },
        {
          id: "extra-sports-others",
          title: "Sports and Others",
          image:
            "/images/achievements/Extra-Curriculars/Sports and Others/100m-Winner1.jpeg",
          detail:
            "This subsection includes sports and miscellaneous achievements, including participation and recognition connected to district and zonal level activities, along with broader extracurricular contributions.",
        },
      ],
    },
  ];

  const skillSections = [
    {
      title: "Frontend Development",
      items: [
        { label: "HTML", icon: "/images/skills/html.png", alt: "HTML" },
        { label: "CSS", icon: "/images/skills/css.png", alt: "CSS" },
        { label: "JS", icon: "/images/skills/js.png", alt: "JavaScript" },
      ],
    },
    {
      title: "Backend Development",
      items: [
        {
          label: "Springboot",
          icon: "/images/skills/spring-logo.png",
          alt: "Spring Boot",
        },
        {
          label: "FastAPI",
          icon: "/images/skills/fastapi.svg",
          alt: "FastAPI",
        },
      ],
    },
    {
      title: "Programming language",
      items: [
        { label: "Java", icon: "/images/skills/java.png", alt: "Java" },
        { label: "Python", icon: "/images/skills/python.png", alt: "Python" },
      ],
    },
    {
      title: "Databases",
      items: [
        {
          label: "PostgreSQL",
          icon: "/images/skills/postgres.png",
          alt: "PostgreSQL",
        },
        { label: "MySQL", icon: "/images/skills/mysql.png", alt: "MySQL" },
        { label: "NeonDB", icon: "/images/skills/neon.png", alt: "NeonDB" },
      ],
    },
    {
      title: "API and Testing",
      items: [
        {
          label: "Postman",
          icon: "/images/skills/postman.png",
          alt: "Postman",
        },
        {
          label: "Swagger",
          icon: "/images/skills/swagger.png",
          alt: "Swagger",
        },
      ],
    },
    {
      title: "Deployment and Dockerisation",
      items: [
        { label: "Vercel", icon: "/images/skills/vercel.svg", alt: "Vercel" },
        { label: "Docker", icon: "/images/skills/docker.png", alt: "Docker" },
      ],
    },
    {
      title: "Version Control",
      items: [
        { label: "Git", icon: "/images/skills/git.png", alt: "Git" },
        { label: "GitHub", icon: "/images/skills/github.png", alt: "GitHub" },
      ],
    },
    {
      title: "Tools and IDEs",
      items: [
        {
          label: "Eclipse",
          icon: "/images/skills/eclipse.png",
          alt: "Eclipse",
        },
        {
          label: "VS Code",
          icon: "/images/skills/vscode.png",
          alt: "VS Code",
        },
        {
          label: "Figma",
          icon: "/images/skills/figma.png",
          alt: "Figma",
        },
        {
          label: "Canva",
          icon: "/images/skills/canva.png",
          alt: "Canva",
        },
      ],
    },
  ];

  const awarenessCreativeSlides = [
    {
      id: "awareness-mime",
      title: "Mime Event for Forest Conservation Awareness",
      image:
        "/images/achievements/Extra-Curriculars/Awareness and Creative Initiatives/mime.jpg",
      detail:
        "Mime Performance - Forest Conservation Awareness (School Level), presented during annual day to promote social awareness.",
    },
    {
      id: "awareness-corono-virus",
      title: "YouTube Video Creation on Proper Hand Washing",
      image:
        "/images/achievements/Extra-Curriculars/Awareness and Creative Initiatives/corono-virus.png",
      detail:
        "Awareness Video Initiative - Contributed to the creation of a YouTube awareness video promoting proper handwashing and safety measures.",
    },
    {
      id: "awareness-reels",
      title: "Reels Competition on AIDS Awareness",
      image:
        "/images/achievements/Extra-Curriculars/Awareness and Creative Initiatives/Reels Competition.jpg",
      detail:
        "2nd Place - District-Level Reels Competition (Tamil Nadu AIDS Control Society) for creating an AIDS awareness reel with social impact.",
    },
  ];

  const sportsAndOthersSlides = [
    // 🟡 Zone Level 200m Runner-Up
    {
      id: "sports-zonelevel-200m-runner",
      title: "Athletics - Zone Level 200m : 2nd Prize",
      image:
        "/images/achievements/Extra-Curriculars/Sports and Others/ZoneLevel-200m-Runner.jpeg",
      detail:
        "Secured 2nd place in the 200m sprint at the Zonal Level Athletics Meet, demonstrating speed, endurance, and competitive performance.",
    },
    // 🟡 Zone Level Hockey 2nd Runner-Up
    {
      id: "sports-zonelevel-hockey-2nd runnerup",
      title: "Zonal Hockey - Third Prize",
      image:
        "/images/achievements/Extra-Curriculars/Sports and Others/Hockey Third Prize.png",
      detail:
        "Won Third Prize at Anna University Zonal Sports meet for the sport Hockey held at Adhiyamaan Engineering College, Hosur.",
    },
    // 🥇 100m Sprint Winner (1)
    {
      id: "sports-100m-winner-1",
      title: "Athletics - 100m Sprint : 1st Prize",
      image:
        "/images/achievements/Extra-Curriculars/Sports and Others/100m-Winner3.jpeg",
      detail:
        "Achieved 1st place in the 100m sprint, showcasing explosive speed, focus, and strong race execution at 6th Grade.",
    },
    // 🥇 100m Sprint Winner (2)
    {
      id: "sports-100m-winner-2",
      title: "Athletics - 100m Sprint : 1st Prize",
      image:
        "/images/achievements/Extra-Curriculars/Sports and Others/100m-Winner2.jpeg",
      detail:
        "Secured another 1st place finish in the 100m sprint, reflecting consistency and peak sprinting performance at 7th Grade.",
    },
    // 🥇 Shot Put Winner (1)
    {
      id: "sports-shotput-winner-1",
      title: "Athletics - Shotput : 1st Prize",
      image:
        "/images/achievements/Extra-Curriculars/Sports and Others/Shotput-Winner2.jpeg",
      detail:
        "Won 1st place in Shot Put, demonstrating strength, technique, and precision in field events at 8th Grade.",
    },
    // 🥇 Shot Put Winner (2)
    {
      id: "sports-shotput-winner-2",
      title: "Athletics - Shotput : 1st Prize",
      image:
        "/images/achievements/Extra-Curriculars/Sports and Others/Shotput-Winner1.jpeg",
      detail:
        "Achieved another 1st place finish in Shot Put, reflecting consistency and strong athletic discipline at 9th Grade.",
    },
    // 🥇 Kabaddi Winner
    {
      id: "sports-kabaddi-winner",
      title: "Kabaddi - 1st Prize",
      image:
        "/images/achievements/Extra-Curriculars/Sports and Others/Kabaddi-Winner.jpeg",
      detail:
        "Secured 1st place in Kabaddi, highlighting teamwork, agility, and strategic gameplay in a competitive team sport at 8th Grade.",
    },
    // 🥈 100m Sprint Runner-Up
    {
      id: "sports-100m-runner",
      title: "Athletics - 100m Sprint : 2nd Prize",
      image:
        "/images/achievements/Extra-Curriculars/Sports and Others/100m-Runner.jpeg",
      detail:
        "Earned 2nd place in the 100m sprint, demonstrating competitive spirit and strong sprint performance at 9th Grade.",
    },
    // 🥈 Shot Put Runner-Up
    {
      id: "sports-shotput-runner",
      title: "Athletics - Shotput : 2nd Prize",
      image:
        "/images/achievements/Extra-Curriculars/Sports and Others/Shotput-Runner.jpeg",
      detail:
        "Achieved 2nd place in Shot Put, reflecting strength, balance, and consistent field event performance at 6th Grade.",
    },
    // 🥈 4x100m Relay Runner-Up
    {
      id: "sports-relay-runner",
      title: "Athletics - 4x100m Relay : 2nd Prize",
      image:
        "/images/achievements/Extra-Curriculars/Sports and Others/Relay-Runner.jpeg",
      detail:
        "Secured 2nd place in the 4x100m relay, demonstrating coordination, teamwork, and synchronized performance.",
    },
    // 🥈 Football Runner-Up
    {
      id: "sports-football-runner",
      title: "Football - 2nd Prize",
      image:
        "/images/achievements/Extra-Curriculars/Sports and Others/Football-Runner.jpeg",
      detail:
        "Earned 2nd place in Football, highlighting teamwork, tactical awareness, and competitive team play at 8th Grade.",
    },
    // 🥈 Kabaddi Runner-Up
    {
      id: "sports-kabaddi-runner",
      title: "Kabaddi - 2nd Prize",
      image:
        "/images/achievements/Extra-Curriculars/Sports and Others/Kabaddi-Runner.jpeg",
      detail:
        "Secured 2nd place in Kabaddi, showcasing agility, defensive strategy, and strong team coordination at 6th Grade.",
    },
    // 🥈 Volleyball Runner-Up
    {
      id: "sports-volleyball-runner",
      title: "Volleyball - 2nd Prize",
      image:
        "/images/achievements/Extra-Curriculars/Sports and Others/Volleyball-runner.jpeg",
      detail:
        "Achieved 2nd place in Volleyball, reflecting teamwork, communication, and competitive sportsmanship at 7th Grade.",
    },
  ];

  const openAchievementCarousel = (categoryId, index, items = null) => {
    setActiveAchievementCategory(categoryId);
    setActiveAchievementItems(items);
    setActiveAchievementIndex(index);
  };

  const closeAchievementCarousel = () => {
    setActiveAchievementCategory(null);
    setActiveAchievementItems(null);
    setActiveAchievementIndex(null);
  };

  const showPreviousAchievement = () => {
    setActiveAchievementIndex((prev) => {
      const total = (activeAchievementItems ?? activeCategoryItems).length;
      if (total === 0 || prev === null) return 0;
      return (prev - 1 + total) % total;
    });
  };

  const showNextAchievement = () => {
    setActiveAchievementIndex((prev) => {
      const total = (activeAchievementItems ?? activeCategoryItems).length;
      if (total === 0 || prev === null) return 0;
      return (prev + 1) % total;
    });
  };

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `${id}`);
    }
  };

  const handlePortfolioLike = () => {
    dispatch(incrementLike());
  };

  useEffect(() => {
    const raw = localStorage.getItem("ek_portfolio_like_state");
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        dispatch(hydrateLikeState(parsed));
      } catch {
        // Ignore malformed localStorage data
      }
    }
  }, [dispatch]);

  useEffect(() => {
    localStorage.setItem(
      "ek_portfolio_like_state",
      JSON.stringify({ likeCount, hasLiked }),
    );
  }, [likeCount, hasLiked]);

  const activeCategoryItems =
    achievementCategories.find(
      (category) => category.id === activeAchievementCategory,
    )?.items ?? [];
  const currentCarouselItems = activeAchievementItems ?? activeCategoryItems;

  return (
    <div className="App">
      <div className="app-effects" aria-hidden="true">
        <Particles
          particleColors={["#ffffff"]}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover
          alphaParticles={false}
          disableRotation={false}
          pixelRatio={1}
        />
      </div>
      {/* SECTION 1: INTRODUCTION */}
      <section id="home" className="section">
        <div className="home-foreground">
          <div className="hero-copy">
            <p className="hero-intro">Hey, I&apos;m Elango K.</p>
            <h2 className="hero-title hero-title--stacked">
              <span>Code.</span>
              <span>Create.</span>
              <span>Innovate.</span>
            </h2>
            <p className="hero-subtitle">Aspiring Java Full Stack Developer.</p>
            <div className="hero-actions">
              <a
                className="ek-btn ek-btn--hero"
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                <Download size={18} />
                <span>Resume</span>
              </a>
              <button
                className="ek-btn ek-btn--hero"
                type="button"
                onClick={() => scrollToSection("projects")}
              >
                <FolderKanban size={18} />
                <span>Projects</span>
              </button>
              <button
                className="ek-btn ek-btn--hero"
                type="button"
                onClick={() => scrollToSection("contact")}
              >
                <Mail size={18} />
                <span>Contact</span>
              </button>
            </div>
          </div>
          <div className="hero-visual">
            <PixelCard variant="pink" className="profile-canvas">
              <img
                src="/images/profile/profile.png"
                alt="Elango Kannan profile"
              />
            </PixelCard>
          </div>
        </div>

        <section id="about" className="section">
          <h1 className="section-title about-main-title">
            About Elango Kannan
          </h1>
          <div className="mx-auto w-full max-w-[1000px] text-justify text-[1.25rem] leading-[1.7]">
            <p className="mb-6">
              I am a final-year Computer Science Engineering student driven by a
              passion for building modern, user-centric applications. My journey
              began with Frontend Development and Java programming, and I am
              currently expanding my expertise into backend development with
              Spring Boot to become a Full Stack Java Developer. I enjoy turning
              ideas into real-world solutions through clean code, thoughtful
              design, and continuous learning. Beyond technical skills, I value
              leadership, collaboration, and lifelong growth, believing that the
              best software is created by teams that learn, innovate, and
              inspire together.
            </p>

            <div className="about-columns grid w-full grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
              <div className="about-column flex w-full flex-col items-center text-left">
                <h3 className="mb-5 w-max whitespace-nowrap border-b-2 border-[color:var(--heading)] pb-1 text-center text-[1.5rem] font-bold text-[color:var(--heading)] sm:text-[1.2rem]">
                  Academic Information
                </h3>
                <div className="w-full max-w-[560px] rounded-xl border border-[#333] bg-ek-card p-[18px] pl-[30px] transition duration-300 hover:scale-105 hover:shadow-[0_0_15px_rgba(255,255,255,0.16)] sm:pl-[18px]">
                  <p className="mb-1.5 font-semibold text-[color:var(--heading)]">
                    SSLC
                  </p>
                  <p className="mb-1.5">
                    <span className="inline-flex items-center gap-[6px] font-semibold text-[color:var(--heading)]">
                      <GraduationCap size={16} />
                      School
                    </span>{" "}
                    - Vivekananda Balamandir Matriculation School, Nainampatty,
                    Salem.
                  </p>
                  <p className="mb-3.5">
                    <span className="inline-flex items-center gap-[6px] font-semibold text-[color:var(--heading)]">
                      <Trophy size={16} />
                      Score
                    </span>{" "}
                    - Promoted under the COVID-19 universal pass policy by the
                    Tamil Nadu Government.
                  </p>

                  <p className="mb-1.5 font-semibold text-[color:var(--heading)]">
                    HSC
                  </p>
                  <p className="mb-1.5">
                    <span className="inline-flex items-center gap-[6px] font-semibold text-[color:var(--heading)]">
                      <GraduationCap size={16} />
                      School
                    </span>{" "}
                    - Government Boys Higher Secondary School, Vennandur,
                    Namakkal.
                  </p>
                  <p className="mb-3.5">
                    <span className="inline-flex items-center gap-[6px] font-semibold text-[color:var(--heading)]">
                      <Trophy size={16} />
                      Score
                    </span>{" "}
                    - 93.83 %
                  </p>

                  <p className="mb-1.5 font-semibold text-[color:var(--heading)]">
                    Bachelor of Engineering - CSE
                  </p>
                  <p className="mb-1.5">
                    <span className="inline-flex items-center gap-[6px] font-semibold text-[color:var(--heading)]">
                      <GraduationCap size={16} />
                      College
                    </span>{" "}
                    - Knowledge Institute of Technology, Salem.
                  </p>
                  <p className="m-0">
                    <span className="inline-flex items-center gap-[6px] font-semibold text-[color:var(--heading)]">
                      <Trophy size={16} />
                      Score
                    </span>{" "}
                    - 8.888 / 10
                  </p>
                </div>
              </div>

              <div className="about-column flex w-full flex-col items-center text-left">
                <h3 className="mb-5 w-max whitespace-nowrap border-b-2 border-[color:var(--heading)] pb-1 text-center text-[1.5rem] font-bold text-[color:var(--heading)] sm:text-[1.2rem]">
                  Academic Progress
                </h3>
                <div className="w-full max-w-[560px] rounded-xl border border-[#333] bg-ek-card p-6 transition duration-300 hover:scale-105 hover:shadow-[0_0_15px_rgba(255,255,255,0.16)]">
                  <ul className="m-0 mt-2 list-none space-y-4 p-0">
                    {/* <li><Trophy size={16} /> </li> */}
                    <li className="flex items-start gap-2 leading-7">
                      <span className="mt-1 inline-flex shrink-0 items-center justify-center text-[color:var(--heading)]">
                        <Trophy size={16} />
                      </span>
                      <span>Ranked 1st in school with 93.83% in Grade 12.</span>
                    </li>
                    <li className="flex items-start gap-2 leading-7">
                      <span className="mt-1 inline-flex shrink-0 items-center justify-center text-[color:var(--heading)]">
                        <Trophy size={16} />
                      </span>
                      <span>Ranked 3rd in school with 78% in Grade 11.</span>
                    </li>
                    <li className="flex items-start gap-2 leading-7">
                      <span className="mt-1 inline-flex shrink-0 items-center justify-center text-[color:var(--heading)]">
                        <Trophy size={16} />
                      </span>
                      <span>
                        Maintaining a CGPA of 8.888 / 10 across 6 semesters.
                      </span>
                    </li>
                    <li className="flex items-start gap-2 leading-7">
                      <span className="mt-1 inline-flex shrink-0 items-center justify-center text-[color:var(--heading)]">
                        <Trophy size={16} />
                      </span>
                      <span>
                        Recipient of the Achiever Award 2026 for excellence in
                        academics, co-curricular, and extra-curricular
                        activities.
                      </span>
                    </li>
                    <li className="flex items-start gap-2 leading-7">
                      <span className="mt-1 inline-flex shrink-0 items-center justify-center text-[color:var(--heading)]">
                        <Trophy size={16} />
                      </span>
                      <span>
                        Served as a GeeksforGeeks Campus Ambassador, promoting
                        coding and tech culture.
                      </span>
                    </li>
                    <li className="flex items-start gap-2 leading-7">
                      <span className="mt-1 inline-flex shrink-0 items-center justify-center text-[color:var(--heading)]">
                        <Trophy size={16} />
                      </span>
                      <span>
                        Secured a Top 500 position in Niral Thiruvizha 3.0 and
                        received ₹15,000 for prototype development.
                      </span>
                    </li>
                    <li className="flex items-start gap-2 leading-7">
                      <span className="mt-1 inline-flex shrink-0 items-center justify-center text-[color:var(--heading)]">
                        <Trophy size={16} />
                      </span>
                      <span>
                        Finalist of CodeZap&apos;26 - A 36 hour hackathon
                        organized by Descience Open Source Club (DOS)
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>

      {/* SECTION 3: SKILLS */}
      <section id="skills" className="section">
        <h2 className="section-title about-main-title">
          Techstacks I Work With!
        </h2>
        <div className="skills-layout">
          {skillSections.map((group) => (
            <div key={group.title} className="skills-group">
              <h3 className="skills-group-title">{group.title}</h3>
              <div className="skills-items-grid">
                {group.items.map((skill) => (
                  <div key={skill.label} className="skill-item">
                    <div
                      className={`skill-square-card ${skill.icon ? "" : "skill-square-card--text"}`}
                    >
                      {skill.icon ? (
                        <img
                          className="skill-icon"
                          src={skill.icon}
                          alt={skill.alt ?? skill.label}
                        />
                      ) : (
                        <span className="skill-text-only">{skill.label}</span>
                      )}
                    </div>
                    <span className="skill-label">{skill.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: PROJECTS */}
      <section id="projects" className="section">
        <h2 className="section-title about-main-title">Projects</h2>
        <div className="projects-grid">
          {projectsData.map((project) => (
            <div key={project.title} className="project-card">
              <div className="project-image-wrap">
                <img
                  className="project-image"
                  src={project.image}
                  alt={project.title}
                />
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div
                  className={`project-actions${
                    project.singleAction ? " project-actions--single" : ""
                  }`}
                >
                  {!project.singleAction && (
                    <a
                      className="project-btn project-btn-demo"
                      href={project.demoLink}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Demo
                    </a>
                  )}
                  <a
                    className="project-btn project-btn-github"
                    href={project.githubLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: ACHIEVEMENTS */}
      <section id="achievements" className="section">
        <h2 className="section-title about-main-title">Achievements</h2>
        <div className="achievements-sections">
          {achievementCategories.map((category) => (
            <div key={category.title} className="achievement-category">
              <h3 className="achievement-category-title">{category.title}</h3>
              <div className="achievements-grid">
                {category.items.map((achievement, index) => (
                  <div key={achievement.id} className="achievement-card">
                    <div className="achievement-image-wrap">
                      <img
                        className={`achievement-image${
                          achievement.id === "co-apj-abdul-kalam-award"
                            ? " achievement-image--top"
                            : ""
                        }`}
                        src={achievement.image}
                        alt={achievement.title}
                      />
                    </div>
                    <div className="achievement-content">
                      <h3 className="achievement-title">{achievement.title}</h3>
                      <button
                        className="project-btn project-btn-demo achievement-about-btn"
                        onClick={() => {
                          if (achievement.id === "extra-awareness-creative") {
                            openAchievementCarousel(
                              category.id,
                              0,
                              awarenessCreativeSlides,
                            );
                            return;
                          }
                          if (achievement.id === "extra-sports-others") {
                            openAchievementCarousel(
                              category.id,
                              0,
                              sportsAndOthersSlides,
                            );
                            return;
                          }
                          openAchievementCarousel(category.id, index);
                        }}
                      >
                        {category.id === "extra-curriculars"
                          ? "Know More"
                          : "About"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: CONTACT */}
      <section id="contact" className="section">
        <div className="contact-shell">
          <h2 className="contact-title">Contact EK</h2>
          <div className="contact-details">
            <div className="contact-details-row">
              <p>
                <span className="contact-detail-icon" aria-hidden="true">
                  <Mail size={16} />
                </span>
                <span className="contact-detail-label">Email ID</span> -
                elango.kiot@gmail.com
              </p>
              {/* <p>
                <span className="contact-detail-icon" aria-hidden="true">
                  <Phone size={16} />
                </span>
                <span className="contact-detail-label">Contact Number</span> -
                +91 97500 66848
              </p> */}
            </div>
            <div className="contact-details-row">
              <p>
                <span className="contact-detail-icon" aria-hidden="true">
                  <Linkedin size={16} />
                </span>
                <span className="contact-detail-label">LinkedIn</span> -{" "}
                <a
                  className="contact-detail-link"
                  href="https://www.linkedin.com/in/ek0"
                  target="_blank"
                  rel="noreferrer"
                >
                  Elango Kannan
                </a>
              </p>
              <p>
                <span className="contact-detail-icon" aria-hidden="true">
                  <Github size={16} />
                </span>
                <span className="contact-detail-label">Github</span> -{" "}
                <a
                  className="contact-detail-link"
                  href="https://github.com/Elango-Kannan-00"
                  target="_blank"
                  rel="noreferrer"
                >
                  Elango-Kannan-00
                </a>
              </p>
              <p>
                <span className="contact-detail-icon" aria-hidden="true">
                  <BookOpen size={16} />
                </span>
                <span className="contact-detail-label">GeeksforGeeks</span> -{" "}
                <a
                  className="contact-detail-link"
                  href="https://www.geeksforgeeks.org/profile/elangokannan00"
                  target="_blank"
                  rel="noreferrer"
                >
                  elangokannan00
                </a>
              </p>
            </div>
          </div>
          <div className="contact-divider"></div>
          <p className="contact-intro">
            Got a question, proposal, or just want to say hi? Fill out the form
            below and I'll get back to you!
          </p>

          <form
            className="contact-form"
            action="https://formspree.io/f/mojnoqql"
            method="POST"
          >
            <label className="contact-label" htmlFor="contact-name">
              NAME
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              className="contact-input"
              placeholder="Your full name"
              required
            />

            <label className="contact-label" htmlFor="contact-email">
              EMAIL ID
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              className="contact-input"
              placeholder="your@email.com"
              required
            />

            <label className="contact-label" htmlFor="contact-message">
              MESSAGE
            </label>
            <textarea
              id="contact-message"
              name="message"
              className="contact-textarea"
              placeholder="Write your message here..."
              rows="6"
              required
            ></textarea>

            <button className="contact-send-btn" type="submit">
              Send Message
            </button>
          </form>
        </div>
      </section>

      <section className="portfolio-like-section">
        <p className="portfolio-like-text">Do you like EK&apos;s Portfolio?</p>
        <button
          className="portfolio-like-star-btn"
          onClick={handlePortfolioLike}
          aria-label="Like EK portfolio"
          disabled={hasLiked}
          title={
            hasLiked
              ? "You already liked this portfolio"
              : "Like this portfolio"
          }
        >
          <Star size={22} fill="currentColor" />
        </button>
        <p className="portfolio-like-count">Stars: {likeCount}</p>
      </section>

      <Navbar />

      {/* ACHIEVEMENT CAROUSEL MODAL */}
      {activeAchievementCategory !== null &&
        activeAchievementIndex !== null && (
          <div className="carousel-overlay" onClick={closeAchievementCarousel}>
            <div
              className="carousel-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="carousel-close"
                onClick={closeAchievementCarousel}
              >
                x
              </button>
              <button
                className="carousel-nav carousel-nav-left"
                onClick={showPreviousAchievement}
              >
                ‹
              </button>
              <button
                className="carousel-nav carousel-nav-right"
                onClick={showNextAchievement}
              >
                ›
              </button>
              <div
                key={`${activeAchievementCategory}-${activeAchievementIndex}`}
                className="carousel-content"
              >
                <img
                  className="carousel-image"
                  src={currentCarouselItems[activeAchievementIndex]?.image}
                  alt={currentCarouselItems[activeAchievementIndex]?.title}
                />
                <h3 className="carousel-title">
                  {currentCarouselItems[activeAchievementIndex]?.title}
                </h3>
                <p className="carousel-detail">
                  {currentCarouselItems[activeAchievementIndex]?.detail}
                </p>
              </div>
              <div className="carousel-dots">
                {currentCarouselItems.map((item, index) => (
                  <button
                    key={item.id ?? `${item.title}-${index}`}
                    className={`carousel-dot ${index === activeAchievementIndex ? "active" : ""}`}
                    onClick={() => setActiveAchievementIndex(index)}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
    </div>
  );
}

export default App;
