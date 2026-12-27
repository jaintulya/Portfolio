import Background from "./Background";
import FlowContours from "./FlowContours";
import { useState, useEffect, useRef, useMemo } from "react";
import { useLocation, useNavigate, NavLink, Link } from "react-router-dom";
import { motion, AnimatePresence, useInView, MotionConfig, useReducedMotion, useScroll, useTransform, useMotionValue, useSpring, animate } from "framer-motion";
import { Helmet } from "react-helmet";
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { GitHubCalendar } from 'react-github-calendar';
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';
import { createPortal } from "react-dom";
import { ProjectItem } from "./ProjectLayouts";
import CredentialVault3D from "./CredentialVault3D";
import { registerLenis, useModalScrollLock } from "./modalScrollLock";
import React from "react";
import { useSlideshow } from "./useSlideshow";

const AnimatedImage = motion.img;

/* ═══════════════════════════════════ DATA ═══ */
const D = {
  name: ["TULYA", "JAIN"],
  role: "Full Stack Developer",
  location: "Ahmedabad, India",
  bio: (
    <>
      I'm a <span className="hl">Computer Engineering</span> student with a deep passion for <span className="hl">web development</span> and creating intuitive user experiences. My journey in tech is driven by curiosity and a commitment to continuous learning. Specializing in the <span className="hl">MERN stack</span>, I focus on building <span className="hl">responsive, modern web applications</span> that combine clean design with smooth animations. I believe in writing code that's not just functional, but elegant and maintainable. Through hands-on projects and real-world clone applications, I've developed a strong foundation in <span className="hl">frontend development</span> and <span className="hl">UI/UX design</span>. I'm constantly exploring new technologies and love to learn and explore new <span className="hl">AI tools</span> to push the boundaries of what's possible on the web.
    </>
  ),
  email: "tulya.jain.cg@gmail.com",
  whatsapp: "https://wa.me/917016747635",
  avatar: "https://res.cloudinary.com/dob8kltpc/image/upload/f_auto,q_auto,w_800/v1774937661/new_profile_brown_shirt_wpp7zr.jpg",
  ejs: { svc: "service_mik4w7c", tpl: "template_qkn4ddh", key: "IUgMaI57UFvt-q1Vz" },
  socials: [
    { label: "GitHub", href: "https://github.com/jaintulya" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/tulya-jain-b84827372/" },
    { label: "LeetCode", href: "https://leetcode.com/u/o08s0tJtFp/" },
    { label: "YouTube", href: "https://www.youtube.com/@TulyaJain" },
  ],
  leetcode: {
    username: "o08s0tJtFp",
    profile: "https://leetcode.com/u/o08s0tJtFp/",
    api: "/api/leetcode?username=o08s0tJtFp",
    apis: [
      "/api/leetcode?username=o08s0tJtFp",
      "https://alfa-leetcode-api.onrender.com/userProfile/o08s0tJtFp",
    ],
  },
  skills: [
    {
      cat: "Frontend",
      items: [
        { name: "HTML", icon: "https://cdn.simpleicons.org/html5" },
        { name: "CSS", icon: "https://www.vectorlogo.zone/logos/w3_css/w3_css-icon.svg" },
        { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript" },
        { name: "React", icon: "https://cdn.simpleicons.org/react" },
        { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/f0ece3" },
        { name: "Angular", icon: "https://cdn.simpleicons.org/angular/f0ece3" },
        { name: "React Native", icon: "https://cdn.simpleicons.org/react/f0ece3" },
        { name: "Expo", icon: "https://cdn.simpleicons.org/expo/f0ece3" },
        { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss" },
      ],
    },
    {
      cat: "Backend",
      items: [
        { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs" },
        { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/f0ece3" },
        { name: "Express", icon: "https://cdn.simpleicons.org/express/f0ece3" },
        { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql" },
        { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb" },
        { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql" },
        { name: "SQL", icon: "https://api.iconify.design/mdi/database.svg?color=%23f0ece3" },
        { name: "Redis", icon: "https://cdn.simpleicons.org/redis" },
        { name: "REST APIs", icon: "https://api.iconify.design/mdi/api.svg?color=%23f0ece3" },
      ],
    },
    {
      cat: "Tools & Languages",
      items: [
        { name: "C", icon: "https://cdn.simpleicons.org/c/f0ece3" },
        { name: "C++", icon: "https://cdn.simpleicons.org/cplusplus" },
        { name: "Git", icon: "https://cdn.simpleicons.org/git" },
        { name: "GitHub", icon: "https://cdn.simpleicons.org/github/f0ece3" },
        { name: "Figma", icon: "https://cdn.simpleicons.org/figma" },
        { name: "Postman", icon: "https://cdn.simpleicons.org/postman" },
        { name: "Vercel", icon: "https://cdn.simpleicons.org/vercel/f0ece3" },
        { name: "Netlify", icon: "https://cdn.simpleicons.org/netlify" },
        { name: "Render", icon: "https://cdn.simpleicons.org/render/f0ece3" },
      ],
    },
  ],
  projects: [
    {
      id: "freelanceflow",
      name: "FreelanceFlow",
      year: "2026",
      desc: "A full-stack freelancer management platform designed to simplify the entire freelance workflow. Manage clients, projects, tasks, deliverables, payments, invoices, financial reports, and project progress through a centralized dashboard.",
      tech: ["Next.js 15", "TypeScript", "MongoDB", "Mongoose", "Auth.js", "Tailwind CSS", "shadcn/ui", "Recharts", "Framer Motion"],
      imgs: [
        "https://res.cloudinary.com/dob8kltpc/image/upload/v1797242926/Screenshot_2026-12-14_153649_p4pjlh.png",
        "https://res.cloudinary.com/dob8kltpc/image/upload/v1797242926/Screenshot_2026-12-14_153600_ytjwzz.png",
        "https://res.cloudinary.com/dob8kltpc/image/upload/v1797242917/Screenshot_2026-12-14_153736_cmpy4o.png",
        "https://res.cloudinary.com/dob8kltpc/image/upload/v1797242924/Screenshot_2026-12-14_153703_znigqv.png",
        "https://res.cloudinary.com/dob8kltpc/image/upload/v1797242925/Screenshot_2026-12-14_153508_kt97xp.png",
        "https://res.cloudinary.com/dob8kltpc/image/upload/v1797242926/Screenshot_2026-12-14_153631_knkvc4.png",
      ],
      live: "https://freelance-manage-project.vercel.app/",
      repo: "https://github.com/jaintulya/Freelance-client",
      cat: "Full Stack",
      cats: ["Full Stack"],
    },
    {
      id: "hajri",
      name: "Hajri",
      year: "2026",
      desc: "A complete attendance and salary management solution for household and business workers. Track daily attendance, manage workers, calculate salaries, record advances, and manage payments through a simple mobile-first experience.",
      tech: ["React Native", "Expo", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT Authentication"],
      imgs: [
        "https://res.cloudinary.com/dob8kltpc/image/upload/v1797242602/Screenshot_2026-12-14_153313_r6wrre.png",
        "https://res.cloudinary.com/dob8kltpc/image/upload/v1797242531/Screenshot_2026-12-14_153139_p00dbm.png",
      ],
      isPortrait: true,
      repo: "https://github.com/jaintulya/hajri",
      videoId: "MXEiqRezRbc",
      cat: "Full Stack",
      cats: ["Full Stack", "Apps"],
      catDetails: {
        "Full Stack": {
          desc: "A complete attendance and salary management solution for household and business workers. Track daily attendance, manage workers, calculate salaries, record advances, and manage payments through a simple mobile-first experience.",
          tech: ["React Native", "Expo", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT Authentication"],
        },
        Apps: {
          desc: "A mobile-first attendance and salary tracking application built with React Native and Expo, helping individuals and businesses manage their workers, daily attendance, salary cycles, and payment records from their smartphones.",
          tech: ["React Native", "Expo"],
        },
      },
    },
    {
      id: "homeease",
      name: "HomeEase",
      year: "2026",
      desc: "A home services booking platform designed to connect customers with household professionals through intuitive service discovery, dedicated user and worker dashboards, and a seamless booking experience.",
      tech: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Formik", "Yup"],
      imgs: [
        "https://res.cloudinary.com/dob8kltpc/image/upload/f_auto,q_auto,w_1200/v1793006022/Screenshot_2026-10-26_144324_dhrxnd.png",
      ],
      live: "https://homeease-tulya.vercel.app/",
      videoId: "cjDCsA7oesM",
      cat: "Frontend",
      cats: ["Frontend"],
    },
    {
      id: "shaadipitara",
      name: "ShaadiPitara",
      year: "2026",
      desc: "A premium wedding platform developed for a client, combining elegant visual design, immersive interactions, and a seamless digital experience for showcasing wedding services, packages, and celebrations.",
      tech: ["Next.js", "React", "Tailwind CSS"],
      imgs: [
        "https://res.cloudinary.com/dob8kltpc/image/upload/v1797242358/Screenshot_2026-12-14_152904_w1afhd.png",
        "https://res.cloudinary.com/dob8kltpc/image/upload/v1797242357/Screenshot_2026-12-14_152851_thawfa.png",
      ],
      live: "https://www.shaadipitara.in/",
      cat: "Freelance",
      cats: ["Freelance"],
    },
    {
      id: "tapovan",
      name: "Tapovan",
      year: "2026",
      desc: "A modern and responsive school website developed for a client, designed to establish a strong digital presence and make essential school information easily accessible to students, parents, and visitors.",
      tech: [],
      imgs: [
        "https://res.cloudinary.com/dob8kltpc/image/upload/v1797243203/Screenshot_2026-12-14_154249_udujii.png",
        "https://res.cloudinary.com/dob8kltpc/image/upload/v1797243210/Screenshot_2026-12-14_154319_japtw1.png",
      ],
      live: "https://tapovanvatsalyadham.com/",
      cat: "Freelance",
      cats: ["Freelance"],
    },
    {
      name: "MakeYourQuiz", year: "2026",
      desc: "Interactive full-stack quiz creation platform where users can dynamically design custom quizzes, insert questions with multiple options and instant explanations, and test or share knowledge seamlessly.",
      tech: ["React", "Supabase", "Tailwind CSS"],
      imgs: ["https://res.cloudinary.com/dob8kltpc/image/upload/f_auto,q_auto,w_1200/v1793004734/Screenshot_2026-10-26_142146_oehxjm.png"],
      live: "https://makeyourquiz.vercel.app/",
      repo: "https://github.com/jaintulya/Quiz-Creator",
      cat: "Full Stack"
    },
    {
      name: "Pincode India", year: "2026",
      desc: "High-speed postal directory and Indian PIN code locator querying 154,000+ postal records. Features sub-70ms MongoDB index lookups, filterable post office grids, city shortcuts, and 1-click PIN copy.",
      tech: ["MERN Stack", "React", "Node.js", "MongoDB", "Express"],
      imgs: ["https://res.cloudinary.com/dob8kltpc/image/upload/f_auto,q_auto,w_1200/v1793009123/Screenshot_2026-10-26_153450_wuflul.png"],
      live: "https://pincodeindia-tulya.vercel.app/",
      repo: "https://github.com/jaintulya/Pincodeindia",
      cat: "Full Stack"
    },
    {
      name: "MovieHub", year: "2025",
      desc: "Feature-rich movie explorer. Allows users to search, browse, and save favorites using the OMDB API. Features smart real-time search, type filters, and locally persistent favorites.",
      tech: ["React", "API"],
      imgs: ["https://res.cloudinary.com/dob8kltpc/image/upload/v1775888763/cda5653d-46da-4d07-9613-b4eb0ade0d53.png"],
      live: "https://advmovie.netlify.app",
      repo: "https://github.com/jaintulya/movie-filter-byreact",
      videoId: "zcg205b-HYk",
      cat: "Frontend"
    },
    {
      name: "The Chia Seed Project", year: "2026",
      desc: "Immersive scroll-driven luxury wellness website celebrating natural superfoods. Engineered with smooth Lenis inertia scrolling, fluid GSAP timeline transitions, and engaging interactive visual storytelling as you scroll.",
      tech: ["Next.js", "GSAP", "Lenis", "Tailwind CSS"],
      imgs: ["https://res.cloudinary.com/dob8kltpc/image/upload/f_auto,q_auto,w_1200/v1793005029/Screenshot_2026-10-26_142645_qog5eg.png"],
      live: "https://the-chia-seed-project.vercel.app/",
      repo: "https://github.com/jaintulya/the-chia-seed-project",
      cat: "Frontend"
    },
    {
      name: "BEVEL Clone", year: "2025",
      desc: "Luxury men's grooming brand. Cinematic full-screen hero sections, layered parallax depth, and an immersive product story built in pure HTML/CSS.",
      tech: ["HTML5", "CSS3"],
      imgs: ["https://res.cloudinary.com/dob8kltpc/image/upload/f_auto,q_auto,w_1000/v1770461010/bevel-cover_hqccgt.png"],
      live: "https://bevel-tulya.netlify.app",
      repo: "https://github.com/jaintulya/Bevel-clone-",
      videoId: "oHWpCMTIyZ0",
      cat: "Clones"
    },
    {
      name: "AARKE Clone", year: "2025",
      desc: "Premium kitchen appliance brand — bold editorial typography, scroll-reveal animations, and exacting fidelity to the original brand language.",
      tech: ["HTML5", "CSS3"],
      imgs: ["https://res.cloudinary.com/dob8kltpc/image/upload/f_auto,q_auto,w_1000/v1770461065/aarke-cover_ghgd98.png"],
      live: "https://aarke-tulya.netlify.app",
      repo: "https://github.com/jaintulya/Aarke-clone-",
      videoId: "TflxOJ40Tuo",
      cat: "Clones"
    },
    {
      name: "PRIME Clone", year: "2025",
      desc: "A faithful recreation of Amazon Prime Video's interface. Responsive card grids, dynamic content layout, and smooth navigation — built to pixel precision.",
      tech: ["HTML5", "CSS3"],
      imgs: ["https://res.cloudinary.com/dob8kltpc/image/upload/f_auto,q_auto,w_1000/v1770461010/prime-coverpic_uvsmt9.png"],
      live: "https://prime-tulya.netlify.app",
      repo: "https://github.com/jaintulya/Prime-clone-",
      videoId: "voQSKVaUi1k",
      cat: "Clones"
    },
    {
      name: "PUMA Clone", year: "2025",
      desc: "High-performance sports apparel landing page clone. Replicated complex layouts, CSS grid structures, and interactive styling to match the iconic Puma global branding.",
      tech: ["HTML5", "CSS3"],
      imgs: ["https://res.cloudinary.com/dob8kltpc/image/upload/v1771660286/puma_gcg0om.png"],
      live: "https://puma-tulya.netlify.app",
      repo: "https://github.com/jaintulya/puma-clone",
      videoId: "zuadjEcaA5k",
      cat: "Clones"
    },
    {
      name: "COCA-COLA Clone", year: "2025",
      desc: "Vibrant and refreshing Coca-Cola landing page. Features fluid responsive design, thematic color palettes, and engaging scroll interactions to emulate a global beverage campaign.",
      tech: ["HTML5", "CSS3"],
      imgs: ["https://res.cloudinary.com/dob8kltpc/image/upload/v1771660281/coco_fjmccr.png"],
      live: "https://cococola-tulya.netlify.app",
      repo: "https://github.com/jaintulya/cola-clone",
      videoId: "AtzCF1w-nfI",
      cat: "Clones"
    },
    {
      name: "Hospital Dashboard", year: "2025",
      desc: "Healthcare management interface prototype designed for seamless patient tracking and hospital administration.",
      tech: ["Figma", "UI/UX", "Dashboard"],
      imgs: ["https://res.cloudinary.com/dob8kltpc/image/upload/v1776498364/zydushospitalprototype_k0uu1l.jpg"],
      live: "https://www.figma.com/proto/adYtyU8zPOoO1hOih9ppAs/Untitled?node-id=325%3A3&starting-point-node-id=325%3A3",
      cat: "UI/UX Lab",
      btnLabel: "View Prototype"
    },
    {
      name: "Hotel Booking", year: "2025",
      desc: "Immersive hotel booking mobile interface focusing on intuitive user flow and premium aesthetics.",
      tech: ["Figma", "Mobile Design", "Prototyping"],
      imgs: ["https://res.cloudinary.com/dob8kltpc/image/upload/v1776498280/hotelbookiungappprototype_xhwqtk.jpg"],
      live: "https://www.figma.com/proto/adYtyU8zPOoO1hOih9ppAs/Untitled?node-id=265%3A2&starting-point-node-id=265%3A2",
      cat: "UI/UX Lab",
      btnLabel: "View Prototype"
    },
    {
      name: "Education Web", year: "2025",
      desc: "Modern education platform interface designed to enhance online learning experiences.",
      tech: ["Figma", "Web Design", "UX Research"],
      imgs: ["https://res.cloudinary.com/dob8kltpc/image/upload/v1776498280/eduspereprototype_haemu2.jpg"],
      live: "https://www.figma.com/proto/adYtyU8zPOoO1hOih9ppAs/Untitled?node-id=184%3A2&starting-point-node-id=184%3A2",
      cat: "UI/UX Lab",
      btnLabel: "View Prototype"
    },
    {
      name: "BookMyShow Redesign", year: "2025",
      desc: "Clean and efficient redesign of the popular entertainment booking platform.",
      tech: ["Figma", "Interface Design"],
      imgs: ["https://res.cloudinary.com/dob8kltpc/image/upload/v1776497961/bookmyshow_gvul5e.jpg"],
      live: "https://www.figma.com/design/adYtyU8zPOoO1hOih9ppAs/Untitled?node-id=60-2",
      cat: "UI/UX Lab",
      cropTop: true
    },
    {
      name: "Login Page Concept", year: "2025",
      desc: "Experimental authentication interface focusing on minimal design and smooth transitions.",
      tech: ["Figma", "UI Design", "Micro-interactions"],
      imgs: ["https://res.cloudinary.com/dob8kltpc/image/upload/w_1000,f_auto,q_auto/v1776507340/loginpage_ehf7z8.jpg"],
      live: "https://www.figma.com/design/adYtyU8zPOoO1hOih9ppAs/Untitled?node-id=27-177",
      cat: "UI/UX Lab",
      cropTop: true
    },
    {
      name: "Hotel App Dashboard", year: "2025",
      desc: "Comprehensive dashboard for hotel property management and booking analytics.",
      tech: ["Figma", "Dashboard Design", "SaaS"],
      imgs: ["https://res.cloudinary.com/dob8kltpc/image/upload/w_1000,f_auto,q_auto/v1776497770/bnbhomepage_ymgypk.png"],
      live: "https://www.figma.com/design/adYtyU8zPOoO1hOih9ppAs/Untitled?node-id=21-39",
      cat: "UI/UX Lab",
      cropTop: true
    },
    {
      name: "Sign Up Flow", year: "2025",
      desc: "Optimized user onboarding experience with focus on conversion and accessibility.",
      tech: ["Figma", "UX Flow", "Onboarding"],
      imgs: ["https://res.cloudinary.com/dob8kltpc/image/upload/w_1000,f_auto,q_auto/v1776497769/loginpge_app_yollv2.png"],
      live: "https://www.figma.com/design/adYtyU8zPOoO1hOih9ppAs/Untitled?node-id=113-2",
      cat: "UI/UX Lab",
      cropTop: true
    },
  ],
  certs: [
    {
      name: "Solutions Architecture", org: "AWS (via Forage)", year: "2026",
      desc: "Completed a comprehensive Solutions Architecture job simulation focusing on distributed systems, security, and scalability on AWS.",
      img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1770180238/aws_certificate_pages-to-jpg-0001_wsdave.jpg",
      cat: "Courses"
    },
    {
      name: "Software Engineering", org: "Wells Fargo (via Forage)", year: "2026",
      desc: "Participated in a Software Engineering simulation involving agile workflows, code review, and building fintech features.",
      img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1770180238/well_fargo_page-0001_tmy6tq.jpg",
      cat: "Courses"
    },
    {
      name: "Software Engineering", org: "Walmart Global Tech (via Forage)", year: "2026",
      desc: "Advanced software engineering simulation covering data structures, algorithms, and system design at retail scale.",
      img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1770180238/walmart_page-0001_oedx1f.jpg",
      cat: "Courses"
    },
    {
      name: "Generative AI Studio", org: "Google Cloud (via Simplilearn)", year: "2025",
      desc: "Explored Vertex AI, prompt engineering, and foundation model tuning in the Google Cloud ecosystem.",
      img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1770180240/introduction_to_generative_ai_studio_page-0001_xb6gpj.jpg",
      cat: "Courses"
    },
    {
      name: "Front-End Engineering", org: "Skyscanner (via Forage)", year: "2026",
      desc: "Built accessible, internationalised React components using the Backpack design system during a job simulation.",
      img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1770180238/skyscanner_page-0001_xtalcr.jpg",
      cat: "Courses"
    },
    {
      name: "Excel Automation with AI", org: "Microsoft (via Simplilearn)", year: "2025",
      desc: "Mastered automating complex Excel workflows using ChatGPT and AI-driven spreadsheet solutions.",
      img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1770180238/Excel_automation_using_chagpt_pages-to-jpg-0001_jc6nmq.jpg",
      cat: "Courses"
    },
    {
      name: "Claude 101", org: "Anthropic", year: "2026",
      desc: "Fundamentals of AI-assisted development, prompt engineering, and practical workflows using Claude.",
      img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1777461507/claude101_page-0001_up3c3r.jpg",
      cat: "Courses"
    },
    {
      name: "Claude Code in Action", org: "Anthropic", year: "2026",
      desc: "Advanced exploration of Claude Code for professional development productivity and AI integration.",
      img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1776508203/clode_code_in_action_antropic_page-0001_hsvu1j.jpg",
      cat: "Courses"
    },
  ],
  hackathons: [
    {
      name: "Craftathon 2026", 
      issuer: "Gandhinagar University", 
      year: "2026",
      desc: "Participated in my first offline hackathon at Gandhinagar University, competing among 130+ teams in a 36-hour intense environment. Team: Saptak Bhattacharyya, Atul Singh, and Nitish Kumar.",
      tags: ["Offline Hackathon", "36-Hour Challenge", "Teamwork"],
      img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1787379155/crafathon_iqrsia.png",
      imgs: [
        "https://res.cloudinary.com/dob8kltpc/image/upload/v1787379155/crafathon_iqrsia.png",
        "https://res.cloudinary.com/dob8kltpc/image/upload/v1777462504/craftathon_img1_luzgqe.jpg"
      ],
      cat: "Hackathons"
    },
    {
      name: "Hack Aarambh 2026",
      issuer: "Swarrnim Institute of Technology",
      year: "2026",
      desc: "Actively participated in Hack Aarambh 2026, a national-level hackathon focused on innovation, creativity, and problem-solving.",
      tags: ["Hackathon", "Innovation", "Problem Solving", "AI/ML"],
      img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1787379142/hackarambh_jhjshh.jpg",
      cat: "Hackathons"
    },
    {
      name: "Adivya 2.0 – Developer Hackathon",
      issuer: "Enginow · Swaminarayan University, Gujarat",
      year: "2026",
      desc: "Participated in Adivya 2.0 – Developer Hackathon organized by Enginow as part of a team, focusing on software development, coding, and problem-solving.",
      tags: ["Developer Hackathon", "Coding", "Problem Solving", "Teamwork"],
      img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1787379147/adivya2.0_page-0001_cudiqd.jpg",
      cat: "Hackathons"
    },
    {
      name: "Tic Tech Toe '26", issuer: "IEEE SB DA-IICT", year: "2026",
      desc: "Participated in Tic Tech Toe '26 at DA-IICT, focused on technical challenges, innovation, and collaborative problem solving.",
      tags: ["Hackathon", "Innovation", "Technical Challenges"],
      img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1777461517/tic-tech-toe_daiict_page-0001_d315bc.jpg",
      cat: "Hackathons"
    },
    {
      name: "Neural Nexus '25", issuer: "IIT Jammu (via Unstop)", year: "2025",
      desc: "Participated in Neural Nexus '25 centered around innovation, collaborative problem solving, and prototype-driven challenges.",
      tags: ["Hackathon", "Innovation", "AI/ML", "Team Challenge"],
      img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1776508222/neural_nexus_iit_jammu_page-0001_xgaqka.jpg",
      cat: "Hackathons"
    },
    {
      name: "ArtPark CodeForge", issuer: "IISc Bangalore", year: "2026",
      desc: "Participated in the ArtPark CodeForge Hackathon at IISc Bangalore, focusing on creative thinking and engineering solution building.",
      tags: ["Hackathon", "Innovation", "Design Challenge", "Problem Solving"],
      img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1776508222/Artforge_iisc_bnaglore_page-0001_p0ukyc.jpg",
      cat: "Hackathons"
    },
    {
      name: "Dev Heat Hackathon", issuer: "IIIT Surat", year: "2025",
      desc: "Development-focused coding challenge involving technical problem solving and software ideation during Spring Fiesta at IIIT Surat.",
      tags: ["Hackathon", "Development", "Coding Challenge", "Problem Solving"],
      img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1776508221/Dev_Heat_IIIT_surat_page-0001_cfnycb.jpg",
      cat: "Hackathons"
    },
    {
      name: "MetaCode", issuer: "IIT Kharagpur", year: "2025",
      desc: "Participated in MetaCode during COMPOSIT 31st Edition at IIT Kharagpur, a competitive technical challenge focused on software innovation.",
      tags: ["Hackathon", "Tech Challenge", "Problem Solving", "Competitive Coding"],
      img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1776508220/iiit_kharakpur_metacode_page-0001_nkngox.jpg",
      cat: "Hackathons"
    },
  ],
};

/* ═══════════════════════════════════ GLOBAL CSS ═══ */
const G = `
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html{background:#0d0c0a;}
section[data-label]:not(#home){scroll-margin-top:58px;}
body{background:#0d0c0a;color:#f0ece3;overflow-x:hidden;}
:root{
  --bg:#0d0c0a; --bg2:#161410; --bg3:#1e1b16;
  --ink:#f0ece3; --ink2:#a09880; --ink3:#8c826c;
  --gold:#c9a84c; --gold2:#8a6e2e;
  --rule:rgba(240,236,227,0.08);
  --serif:'Cormorant Garamond',Georgia,serif;
  --mono:'DM Mono','Courier New',monospace;
  --sans:'Syne',sans-serif;
  --card-r:16px;
  --gold-glow: rgba(201, 168, 76, 0.4);
}
@media (min-width:768px) and (pointer:fine) and (prefers-reduced-motion:no-preference){*{cursor:none!important;}}
a, button {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
a:focus-visible, button:focus-visible {outline: 2px solid var(--gold);outline-offset: 4px;}
a:hover, button:hover {
  opacity: 0.9;
  transform: translateY(-2px) scale(1.02);
}
::selection{background:rgba(201,168,76,0.22);color:var(--ink);}
::-webkit-scrollbar{width:3px;}
::-webkit-scrollbar-track{background:transparent;}
::-webkit-scrollbar-thumb{background:var(--ink3);border-radius:2px;}
input,textarea{
  background:transparent;border:none;border-bottom:1px solid var(--rule);
  color:var(--ink);font-family:var(--mono);font-size:0.85rem;
  letter-spacing:0.04em;padding:10px 0;width:100%;outline:none;
  transition:border-color 0.3s;
}
input::placeholder,textarea::placeholder{color:var(--ink3);}
input:focus,textarea:focus{border-bottom-color:var(--gold);}
textarea{resize:none;}
input:-webkit-autofill,textarea:-webkit-autofill{
  -webkit-box-shadow:0 0 0 1000px #0d0c0a inset!important;
  -webkit-text-fill-color:#f0ece3!important;
}
h1, h2, h3, h4, h5, h6 { font-weight: 300; }
.no-scrollbar::-webkit-scrollbar{display:none;}
.no-scrollbar{-ms-overflow-style:none;scrollbar-width:none;}
.card-wrap{will-change:transform, opacity;}
.skill-icon-bg{width:28px;height:28px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.skill-icon-img{filter:brightness(1) contrast(1.1);}
.status-pill{background:rgba(34,197,94,0.06);border:1px solid rgba(34,197,94,0.3);border-radius:6px;}
.hl{color:var(--gold);font-weight:500;font-style:normal;}
.marquee-strip{overflow:hidden;white-space:nowrap;padding:1.4rem 0;background:var(--bg);border-top:1px solid var(--rule);border-bottom:1px solid var(--rule);display:flex;align-items:center;}
.marquee-inner{display:flex;gap:4rem;padding-right:4rem;width:max-content;flex-shrink:0;animation:scroll 28s linear infinite;}
.about-watermark{position:absolute;right:-5%;top:20%;font-family:var(--serif);font-size:25vw;font-weight:300;color:rgba(240,236,227,0.048);pointer-events:none;z-index:0;user-select:none;line-height:1;}
@media (prefers-reduced-motion:reduce){
  .marquee-inner,.skill-track{animation:none!important;}
  .marquee-strip,.skill-row{overflow-x:auto!important;}
  a,button{transition:none!important;cursor:auto!important;}
  a:hover,button:hover{transform:none;}
}
@keyframes scroll{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
`;


/* ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═  CURSOR ═ ═ ═  */
function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [hov, setHov] = useState(false);
  const [mode, setMode] = useState("normal");

  useEffect(() => {
    let animId = null;
    let targetX = -100, targetY = -100;
    let currX = -100, currY = -100;
    let lastTime = 0;

    const onMove = e => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!animId) animId = requestAnimationFrame(loop);
      // Instant zero-latency snap for precision center dot
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }
    };

    // Smooth physics lerp loop for the outer reticle ring
    const loop = (time) => {
      const step = lastTime ? Math.min(time - lastTime, 40) / (1000 / 60) : 1;
      lastTime = time;
      const follow = 1 - 0.76 ** step;
      currX += (targetX - currX) * follow;
      currY += (targetY - currY) * follow;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currX}px, ${currY}px, 0) translate(-50%, -50%)`;
      }
      if (Math.hypot(targetX - currX, targetY - currY) > 0.1) {
        animId = requestAnimationFrame(loop);
      } else {
        animId = null;
        lastTime = 0;
      }
    };

    const onOver = e => {
      const isHov = !!e.target.closest("a,button,input,textarea,[data-cur]");
      const isDesign = !!e.target.closest("[data-cursor-mode='design']");
      setHov(isHov);
      setMode(isDesign ? "design" : "normal");
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  const size = hov ? (mode === "design" ? 46 : 36) : (mode === "design" ? 28 : 20);
  const col = mode === "design" ? "#f0ece3" : "#c9b84c";

  return (
    <>
      {/* Precision Instant Center Dot (Zero Lag) */}
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 4,
          height: 4,
          borderRadius: "50%",
          background: col,
          transform: "translate3d(-100px,-100px,0) translate(-50%,-50%)",
          zIndex: 99999,
          pointerEvents: "none",
          transition: "opacity 0.2s",
          opacity: hov ? 0.3 : 1
        }}
      />

      {/* Velvety Smooth Fluid Follower Reticle */}
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          transform: "translate3d(-100px,-100px,0) translate(-50%,-50%)",
          zIndex: 99998,
          pointerEvents: "none",
          transition: "width 0.3s cubic-bezier(0.16,1,0.3,1), height 0.3s cubic-bezier(0.16,1,0.3,1), border-color 0.2s",
          width: size,
          height: size,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          willChange: "transform"
        }}
      >
        {mode === "design" ? (
          <>
            <div style={{ position: "absolute", width: "100%", height: 1.5, background: col, opacity: 0.85 }} />
            <div style={{ position: "absolute", height: "100%", width: 1.5, background: col, opacity: 0.85 }} />
            {hov && <div style={{ position: "absolute", width: "70%", height: "70%", border: `1px dashed ${col}`, borderRadius: "50%", opacity: 0.4 }} />}
          </>
        ) : (
          <>
            <div style={{ position: "absolute", borderRadius: "50%", border: `1px solid ${col}`, opacity: hov ? 0.8 : 0.4, width: "100%", height: "100%", transition: "opacity 0.2s" }} />
            <div style={{ position: "absolute", width: "120%", height: 1, background: col, opacity: 0.2 }} />
            <div style={{ position: "absolute", height: "120%", width: 1, background: col, opacity: 0.2 }} />
          </>
        )}
      </div>
    </>
  );
}

const NAVS = ["Home", "About", "Work", "Skills", "Hackathons", "Activities", "Credentials", "Contact"];
const useMobile = () => {
  const [m, setM] = useState(() => window.innerWidth < 768);
  useEffect(() => {
    const fn = () => setM(window.innerWidth < 768);
    fn(); window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return m;
};
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = useMobile();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItemStyle = (isActive) => ({
    fontFamily: "var(--sans)",
    fontSize: "0.68rem",
    fontWeight: isActive ? 600 : 400,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    background: isActive ? "rgba(240,236,227,0.06)" : "transparent",
    color: isActive ? "var(--ink)" : "var(--ink3)",
    padding: "6px clamp(6px, 6.25vw - 42px, 14px)",
    borderRadius: 6,
    transition: "color 0.25s, background-color 0.25s, transform 0.25s",
    textDecoration: "none",
    display: "inline-block",
  });

  return (
    <>
      <motion.nav initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 1.5rem", height: 58,
          background: scrolled || menuOpen ? "rgba(13,12,10,0.92)" : "transparent",
          backdropFilter: scrolled || menuOpen ? "blur(18px)" : "none",
          borderBottom: `1px solid ${scrolled || menuOpen ? "var(--rule)" : "transparent"}`,
          transition: "background-color 0.35s, border-color 0.35s",
        }}>
        <Link to="/" data-cur
          style={{ fontFamily: "var(--mono)", fontSize: "0.75rem", letterSpacing: "0.22em", color: "var(--gold)", background: "none", border: "none", textDecoration: "none" }}>
          TJ.
        </Link>

        {!isMobile ? (
          <>
            <div style={{ display: "flex", gap: 4 }}>
              {NAVS.map(n => {
                const path = n === "Home" ? "/" : `/${n.toLowerCase()}`;
                return (
                  <NavLink key={n} to={path} end={n === "Home"} data-cur
                    style={({ isActive }) => navItemStyle(isActive)}>
                    {n}
                  </NavLink>
                );
              })}
            </div>
            <a href="https://drive.google.com/file/d/1m71b0KgRAl64M0ePunAcATVhIvV0sF9k/view?usp=sharing" target="_blank" rel="noreferrer" data-cur
              style={{ fontFamily: "var(--mono)", fontSize: "0.65rem", letterSpacing: "0.1em", color: "var(--gold)", textDecoration: "none", border: "1px solid var(--gold2)", padding: "6px 16px", borderRadius: 4, transition: "all 0.25s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(201,168,76,0.1)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
              Resume
            </a>
          </>
        ) : (
          <button data-cur aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "none", border: "none", padding: 8, display: "flex", flexDirection: "column", gap: 5 }}>
            <motion.div animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 6 : 0 }} style={{ width: 22, height: 1, background: "var(--ink)" }} />
            <motion.div animate={{ opacity: menuOpen ? 0 : 1 }} style={{ width: 22, height: 1, background: "var(--ink)" }} />
            <motion.div animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -6 : 0 }} style={{ width: 22, height: 1, background: "var(--ink)" }} />
          </button>
        )}
      </motion.nav>

      <AnimatePresence>
        {isMobile && menuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: "fixed", inset: 0, zIndex: 999, background: "var(--bg)", display: "flex", flexDirection: "column", justifyContent: "center", padding: "4rem 2rem", overflowY: "auto" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {NAVS.map(n => {
                const path = n === "Home" ? "/" : `/${n.toLowerCase()}`;
                return (
                  <NavLink key={n} to={path} end={n === "Home"} onClick={() => setMenuOpen(false)}
                    style={({ isActive }) => ({
                      fontFamily: "var(--serif)", fontSize: "clamp(2rem, 12vw, 4rem)", fontWeight: 300,
                      color: isActive ? "var(--gold)" : "var(--ink)", textAlign: "left", background: "none", border: "none", textDecoration: "none"
                    })}>
                    {n}
                  </NavLink>
                );
              })}
            </div>
            <div style={{ marginTop: "auto", paddingTop: "3rem", borderTop: "1px solid var(--rule)" }}>
              <a href="https://drive.google.com/file/d/1m71b0KgRAl64M0ePunAcATVhIvV0sF9k/view?usp=sharing" target="_blank" rel="noreferrer"
                style={{ fontFamily: "var(--mono)", fontSize: "0.8rem", letterSpacing: "0.15em", color: "var(--gold)", textDecoration: "none", border: "1px solid var(--gold)", padding: "12px 24px", borderRadius: 4, display: "inline-block" }}>
                VIEW RESUME
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ═══════════════════════════════════ BREATHING RINGS BG ═══ */
function BreathingRings() {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: -2000, y: -2000 });
  const isMobile = useMobile();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w, h, center = { x: 0, y: 0 };
    let rings = [];

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      center = { x: w / 2, y: h / 2 };
      init();
    };

    const init = () => {
      rings = [];
      const count = isMobile ? 12 : 22;
      for (let i = 0; i < count; i++) {
        rings.push({
          r: 60 + i * (isMobile ? 28 : 42),
          s: (Math.random() - 0.5) * 0.005,
          off: Math.random() * Math.PI * 2,
          segs: Array.from({ length: 2 + Math.floor(Math.random() * 3) }, () => ({
            start: Math.random() * Math.PI * 2,
            len: 0.8 + Math.random() * 2.2
          }))
        });
      }
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      const mD = Math.sqrt(Math.pow(mouse.current.x - center.x, 2) + Math.pow(mouse.current.y - center.y, 2));
      const mRatio = Math.max(0, 1 - mD / (w * 0.5));
      const breath = Math.sin(t * 0.0008) * 12;

      rings.forEach((ring, ri) => {
        const currentR = ring.r + breath + (mRatio * 35 * (ri / rings.length));
        const rot = t * ring.s + ring.off;

        // Warped Arc Geometry
        ctx.strokeStyle = `rgba(201, 168, 76, ${0.06 + mRatio * 0.28})`; // Primary Gold
        ctx.lineWidth = 0.7 + mRatio * 0.6;
        ctx.setLineDash([3, 12]);

        ring.segs.forEach(s => {
          ctx.beginPath();
          ctx.arc(center.x, center.y, currentR, s.start + rot, s.start + s.len + rot);
          ctx.stroke();
        });

        // Subtle Faint Ring Base
        ctx.setLineDash([]);
        ctx.strokeStyle = `rgba(240, 236, 227, ${0.012 + mRatio * 0.035})`; // Soft Ink White
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.arc(center.x, center.y, currentR, 0, Math.PI * 2);
        ctx.stroke();
      });
    };

    let rid;
    const loop = (t) => { draw(t); rid = requestAnimationFrame(loop); };
    const mm = e => { mouse.current.x = e.clientX; mouse.current.y = e.clientY; };
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", mm);
    resize(); loop(0);
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", mm);
      cancelAnimationFrame(rid);
    };
  }, [isMobile]);

  return <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, zIndex: 100, pointerEvents: "none", opacity: 1 }} />;
}

/* ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═  PROJECT IMAGE ═ ═ ═  */
function ProjectImage({ src, alt, live }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={live} target="_blank" rel="noreferrer" data-cur
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ display: "block", position: "relative", border: "1px solid var(--rule)", background: "var(--bg3)", overflow: "hidden", cursor: "none", aspectRatio: "1.4" }}>
      <img src={src} alt={alt} loading="lazy"
        style={{
          width: "100%", height: "100%", objectFit: "cover", display: "block",
          filter: hov ? "blur(10px) brightness(0.4) sepia(10%)" : "sepia(8%) contrast(1.06) brightness(0.87)",
          transition: "all 0.6s cubic-bezier(0.16,1,0.3,1)",
          transform: hov ? "scale(1.05)" : "scale(1)"
        }}
      />
      <AnimatePresence>
        {hov && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
            style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2, pointerEvents: "none" }}>
            <span style={{ fontFamily: "var(--mono)", fontSize: "0.68rem", letterSpacing: "0.25em", color: "var(--ink)", padding: "10px 20px", border: "1px solid rgba(240,236,227,0.24)", background: "rgba(13,12,10,0.45)", backdropFilter: "blur(4px)", borderRadius: 4, textTransform: "uppercase" }}>
              Click to Open ↗
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </a>
  );
}

/* ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═  STACKING CARD WRAPPER ═ ═ ═  */
function Card({ id, label, children, index }) {
  const ref = useRef(null);

  return (
    <div ref={ref} style={{ position: "relative", zIndex: 10 + index }}>
      <section
        id={id} data-label={label}
        style={{
          position: "relative",
          minHeight: "100vh",
          background: "transparent",
          borderRadius: "var(--card-r) var(--card-r) 0 0",
          border: "1px solid var(--rule)",
          borderBottom: "none",
          overflow: "clip",
          boxShadow: "0 -8px 40px rgba(0,0,0,0.4)",
        }}>
        <div style={{ position: "relative", zIndex: 1 }}>
          {children}
        </div>
      </section>
    </div>
  );
}

/* ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═  SECTION LABEL ═ ═ ═  */
const SLabel = ({ n, text }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: "3.5rem" }}>
    <span style={{ fontFamily: "var(--mono)", fontSize: "0.95rem", color: "var(--gold)", letterSpacing: "0.22em", fontWeight: 400 }}>{n}</span>
    <div style={{ height: 1.5, width: 48, background: "var(--gold)" }} />
    <span style={{ fontFamily: "var(--mono)", fontSize: "0.95rem", letterSpacing: "0.45em", color: "var(--gold)", textTransform: "uppercase", fontWeight: 500 }}>{text}</span>
  </div>
);

const ghTheme = {
  light: ['rgba(240,236,227,0.05)', 'rgba(201,168,76,0.2)', 'rgba(201,168,76,0.4)', 'rgba(201,168,76,0.7)', '#c9a84c'],
  dark: ['rgba(240,236,227,0.05)', 'rgba(201,168,76,0.2)', 'rgba(201,168,76,0.4)', 'rgba(201,168,76,0.7)', '#c9a84c'],
};

/* ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═  HERO ═ ═ ═  */
function Hero({ active = true }) {
  const isMobile = useMobile();
  const reducedMotion = useReducedMotion();
  const vis = active || reducedMotion;

  const titleSize = "clamp(4.5rem, 15vw, 14rem)";

  return (
    <section
      id="home"
      data-label="Home"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        background: "transparent",
        padding: "80px 2rem 4rem",
        overflow: "hidden",
      }}
    >
      <Background />

      <div style={{ textAlign: "center", maxWidth: 1000, width: "100%" }}>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={vis ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.75, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "var(--mono)",
            fontSize: "clamp(0.65rem, 1.2vw, 0.85rem)",
            fontSynthesis: "none",
            color: "var(--gold)",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            marginBottom: isMobile ? "0.7rem" : "0.9rem",
          }}
        >
          Hii, I am
        </motion.p>

        {/* TULYA — almost fully overlapping JAIN with just a subtle whisper of left offset */}
        <motion.div
          initial={{ x: "0em" }}
          animate={{ x: vis ? "-0.14em" : "0em" }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{ fontSize: titleSize }}
        >
          <div style={{ overflow: "hidden", padding: "0.02em 0.04em 0.01em" }}>
            <motion.h1
              aria-label="Tulya Jain"
              initial={{ y: "130%" }}
              animate={{ y: vis ? "0%" : "130%" }}
              transition={{ duration: 0.58, delay: 0.02, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: "var(--serif)",
                fontSize: "1em",
                fontWeight: 300,
                lineHeight: 0.78,
                letterSpacing: "-0.04em",
                color: "var(--ink)",
                textTransform: "uppercase",
                margin: 0,
              }}
            >
              TULYA
            </motion.h1>
          </div>
        </motion.div>

        {/* Tight vertical gap — thin rule tucked right into the seam so TULYA & JAIN almost touch/overlap vertically */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={vis ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.85, delay: 0.45, ease: [0.76, 0, 0.24, 1] }}
          style={{
            height: 1,
            background: "var(--rule)",
            margin: "0.12rem auto 0.06rem",
            maxWidth: 680,
            transformOrigin: "left",
          }}
        />

        {/* JAIN — sits tightly right under TULYA with extra bottom clearance for italic J descender */}
        <motion.div
          initial={{ x: "0em" }}
          animate={{ x: vis ? "0.14em" : "0em" }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontSize: titleSize,
            marginTop: "-0.03em",
          }}
        >
          <div
            style={{
              overflow: "hidden",
              paddingLeft: "0.14em",
              paddingRight: "0.08em",
              paddingBottom: "clamp(1rem, 3vw, 2.8rem)",
              marginBottom: "clamp(-2.8rem, -3vw, -1rem)",
            }}
          >
            <motion.div
              aria-hidden="true"
              initial={{ y: "130%" }}
              animate={{ y: vis ? "0%" : "130%" }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: "var(--serif)",
                fontSize: "1em",
                fontWeight: 300,
                lineHeight: 0.78,
                letterSpacing: "-0.04em",
                color: "var(--gold)",
                fontStyle: "italic",
                textTransform: "uppercase",
              }}
            >
              JAIN
            </motion.div>
          </div>
        </motion.div>

        {/* Role */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={vis ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.7, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{
            marginTop: "2.1rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ height: 1, width: 28, background: "var(--gold)" }} />
            <span
              style={{
                fontFamily: "var(--mono)",
                fontSize: "0.72rem",
                fontSynthesis: "none",
                letterSpacing: "0.28em",
                color: "var(--gold)",
                textTransform: "uppercase",
              }}
            >
              {D.role}
            </span>
            <div style={{ height: 1, width: 28, background: "var(--gold)" }} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═  ABOUT ═ ═ ═  */
function About() {
  return (
    <Card id="about" label="About" index={0}>
      <div style={{ padding: "clamp(2rem,5vw,4rem) clamp(1.5rem,6vw,5rem)", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div className="about-watermark">ABOUT</div>
        <SLabel n="01" text="About" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(340px, 100%), 1fr))", gap: "3rem 5rem", alignItems: "start", maxWidth: 1300, margin: "0 auto", width: "100%", position: "relative", zIndex: 1 }}>
          {/* Photo */}
          <div style={{ position: "relative", justifySelf: "center" }}>
            <div style={{ position: "relative", maxWidth: 420 }}>
              {/* Corner marks */}
              {[["0,0", "tl"], ["0,buto", "bl"], ["auto,0", "tr"], ["auto,auto", "br"]].map(([pos, k], i) => {
                const [t, l, at, r] = pos === "0,0" ? ["0", "0", undefined, undefined] : pos === "0,buto" ? ["auto", "0", "0", undefined] : pos === "auto,0" ? ["0", undefined, undefined, "0"] : ["auto", undefined, "0", "0"];
                return <div key={k} style={{ position: "absolute", width: 20, height: 20, top: t, left: l, bottom: at, right: r, borderTop: (i === 0 || i === 2) ? "1px solid var(--gold2)" : "none", borderBottom: (i === 1 || i === 3) ? "1px solid var(--gold2)" : "none", borderLeft: (i === 0 || i === 1) ? "1px solid var(--gold2)" : "none", borderRight: (i === 2 || i === 3) ? "1px solid var(--gold2)" : "none", zIndex: 2 }} />;
              })}
              <img src={D.avatar} alt="Tulya Jain" width={800} height={1071} fetchPriority="high" style={{ width: "100%", height: "auto", display: "block", filter: "sepia(10%) contrast(1.05) brightness(0.88)", border: "1px solid var(--rule)" }} />
            </div>
            {/* Action Cluster (Chip + Buttons) */}
            <div style={{ marginTop: "1.5rem", display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "10px 18px", border: "1px solid rgba(34,197,94,0.3)", borderRadius: 6, background: "rgba(34,197,94,0.06)", height: 42, boxSizing: "border-box" }}>
                <motion.div animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 1.8, repeat: Infinity }}
                  style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e" }} />
                <span style={{ fontFamily: "var(--mono)", fontSize: "0.65rem", letterSpacing: "0.18em", color: "#22c55e", textTransform: "uppercase" }}>Available for work</span>
              </div>

              <Link to="/work" data-cur
                style={{ fontFamily: "var(--mono)", fontSize: "0.6rem", letterSpacing: "0.15em", color: "var(--ink)", background: "none", border: "1px solid var(--rule)", padding: "0 22px", borderRadius: 6, textTransform: "uppercase", height: 42, display: "flex", alignItems: "center", transition: "all 0.3s", textDecoration: "none" }}
                onMouseEnter={e => { e.currentTarget.style.background = "var(--gold)"; e.currentTarget.style.color = "var(--bg)"; e.currentTarget.style.borderColor = "var(--gold)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "var(--ink)"; e.currentTarget.style.borderColor = "var(--rule)"; }}>
                View Work
              </Link>

              <a href="https://drive.google.com/file/d/1m71b0KgRAl64M0ePunAcATVhIvV0sF9k/view?usp=sharing" target="_blank" rel="noreferrer" data-cur
                style={{ fontFamily: "var(--mono)", fontSize: "0.6rem", letterSpacing: "0.15em", color: "var(--gold)", background: "none", border: "1px solid var(--gold2)", padding: "0 22px", borderRadius: 6, textTransform: "uppercase", textDecoration: "none", height: 42, display: "flex", alignItems: "center", transition: "all 0.3s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "var(--gold)"; e.currentTarget.style.color = "var(--bg)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "var(--gold)"; }}>
                Resume
              </a>
            </div>

            {/* Socials Layer (Secondary Actions) */}
            <div style={{ marginTop: "1rem", display: "flex", flexWrap: "wrap", gap: "1.2rem", paddingLeft: 4 }}>
              {D.socials.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" data-cur
                  style={{ fontFamily: "var(--mono)", fontSize: "0.6rem", letterSpacing: "0.12em", color: "var(--ink3)", textDecoration: "none", borderBottom: "1px solid var(--rule)", paddingBottom: 2, transition: "color 0.2s, border-color 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.color = "var(--gold)"; e.currentTarget.style.borderColor = "var(--gold)"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "var(--ink3)"; e.currentTarget.style.borderColor = "var(--rule)"; }}>
                  {s.label} ↗
                </a>
              ))}
            </div>
          </div>

          {/* Info */}
          <div style={{ paddingTop: "0.5rem" }}>
            <div style={{ maxWidth: 800 }}>
              <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(3.5rem,8.5vw,6.2rem)", fontWeight: 300, lineHeight: 0.95, letterSpacing: "-0.03em", color: "var(--gold)", marginBottom: "2.2rem" }}>
                I design &amp; build<br /><em style={{ color: "var(--ink)" }}>web experiences.</em>
              </h2>
              <p style={{ fontFamily: "var(--serif)", fontSize: "1.25rem", lineHeight: 1.85, color: "var(--ink2)", fontWeight: 300, fontStyle: "italic", marginBottom: "3rem" }}>
                {D.bio}
              </p>

              {/* Meta grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0" }}>
                {[
                  { k: "Location", v: D.location },
                  { k: "Specialty", v: "MERN Stack" },
                  { k: "Degree", v: "Computer Eng." },
                  { k: "Status", v: "Open to roles" },
                ].map(({ k, v }, i) => (
                  <div key={k} style={{ padding: "16px 0", borderTop: "1px solid var(--rule)", borderRight: i % 2 === 0 ? "1px solid var(--rule)" : "none", paddingRight: i % 2 === 0 ? 24 : 0, paddingLeft: i % 2 === 1 ? 24 : 0 }}>
                    <p style={{ fontFamily: "var(--mono)", fontSize: "0.65rem", letterSpacing: "0.2em", color: "var(--ink3)", textTransform: "uppercase", marginBottom: 6 }}>{k}</p>
                    <p style={{ fontFamily: "var(--mono)", fontSize: "0.8rem", color: "var(--ink2)" }}>{v}</p>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

/* ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═  SKILL STRIP ═ ═ ═  */
function SkillStrip() {
  const allSkills = D.skills.flatMap(c => c.items.map(s => s.name));
  const double = [...allSkills, ...allSkills];
  return (
    <div className="marquee-strip">
      <div className="marquee-inner">
        {double.map((s, i) => (
          <span key={i} style={{ fontFamily: "var(--mono)", fontSize: "0.72rem", letterSpacing: "0.22em", color: "var(--gold)", textTransform: "uppercase", fontWeight: 400 }}>{s}</span>
        ))}
      </div>
    </div>
  );
}

/* ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═  VIDEO MODAL ═ ═ ═  */
function VideoModal({ videoId, onClose }) {
  useModalScrollLock(onClose);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
        style={{ position: "fixed", inset: 0, zIndex: 99990, background: "rgba(13,12,10,0.94)", backdropFilter: "blur(14px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "1.5rem", cursor: "none" }}>
        <motion.div initial={{ scale: 0.92, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, y: 30 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          onClick={e => e.stopPropagation()}
          style={{ width: "100%", maxWidth: 860, background: "var(--bg)", border: "1px solid var(--rule)", borderRadius: 8, overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "flex-end", padding: "10px 14px", borderBottom: "1px solid var(--rule)" }}>
            <button data-cur onClick={onClose}
              style={{ fontFamily: "var(--mono)", fontSize: "0.68rem", letterSpacing: "0.14em", color: "var(--ink3)", background: "none", border: "1px solid var(--rule)", padding: "4px 12px", borderRadius: 3, transition: "color 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.color = "var(--ink)"}
              onMouseLeave={e => e.currentTarget.style.color = "var(--ink3)"}>
              Close ×
            </button>
          </div>
          <div style={{ position: "relative", paddingBottom: "56.25%" }}>
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }}
            />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}

/* ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═  WORK ═ ═ ═  */
function Work() {
  const [activeCat, setActiveCat] = useState("Freelance");
  const [video, setVideo] = useState(null);
  const isMobile = useMobile();

  const cats = ["All", "Freelance", "Full Stack", "Frontend", "Apps", "Clones", "UI/UX Lab"];

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      window.dispatchEvent(new Event("resize"));
    });
    return () => cancelAnimationFrame(raf);
  }, [activeCat]);

  const filtered = useMemo(() => {
    const matches = activeCat === "All"
      ? D.projects
      : D.projects.filter(p => (p.cats ? p.cats.includes(activeCat) : p.cat === activeCat));

    return matches.map(p => {
      const catOverride = activeCat !== "All" && p.catDetails?.[activeCat];
      return catOverride ? { ...p, ...catOverride } : p;
    });
  }, [activeCat]);

  return (
    <Card id="work" label="Work" index={1}>
      <div style={{ padding: "clamp(2rem,5vw,4rem) 0", minHeight: "100vh" }}>
        <div style={{ padding: "0 clamp(1.5rem,6vw,5rem)" }}>
          <SLabel n="02" text="Selected Work" />

          {/* CATEGORY FILTER — pills on desktop, circular 3D coverflow on mobile */}
          <div style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: isMobile ? "3rem" : "6rem",
            width: "100%",
            overflow: "hidden",
          }}>
            {isMobile
              ? <Coverflow cats={cats} active={activeCat} onSelect={setActiveCat} />
              : <PillFilter cats={cats} active={activeCat} onSelect={setActiveCat} />}
          </div>
        </div>

        {/* PROJECTS LIST */}
        <div style={{ display: "flex", flexDirection: "column", position: "relative" }}>
          <AnimatePresence mode="popLayout">
            {filtered.length > 0 ? (
              filtered.map((proj, i) => (
                <ProjectItem
                  key={`${activeCat}-${proj.id || proj.name}`}
                  project={{ ...proj, n: String(i + 1).padStart(2, "0") }}
                  index={i}
                  isMobile={isMobile}
                  onPlayVideo={setVideo}
                />
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  padding: "10rem 2rem",
                  textAlign: "center",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <motion.h3
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: "2.5rem",
                    color: "var(--gold)",
                    fontStyle: "italic"
                  }}
                >
                  Coming Soon .
                </motion.h3>
                <p style={{ fontFamily: "var(--mono)", fontSize: "0.7rem", color: "var(--ink3)", marginTop: "1rem" }}>
                  Currently crafting something special for this category.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {video && <VideoModal videoId={video} onClose={() => setVideo(null)} />}
    </Card>
  );
}

/* ═══════════════════════════════════ UI/UX LAB ═══ */
const FIGMA_DESIGNS = [
  { id: 'hd', name: "Hospital Dashboard", img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1776498364/zydushospitalprototype_k0uu1l.jpg", link: "https://www.figma.com/proto/adYtyU8zPOoO1hOih9ppAs/Untitled?node-id=325%3A3&starting-point-node-id=325%3A3", tags: ["UI/UX Design", "Dashboard"], desc: "Healthcare management interface prototype" },
  { id: 'hb', name: "Hotel Booking", img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1776498280/hotelbookiungappprototype_xhwqtk.jpg", link: "https://www.figma.com/proto/adYtyU8zPOoO1hOih9ppAs/Untitled?node-id=265%3A2&starting-point-node-id=265%3A2", tags: ["UI/UX Design", "Mobile Product"], desc: "Hotel booking mobile interface" },
  { id: 'ew', name: "Education Web", img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1776498280/eduspereprototype_haemu2.jpg", link: "https://www.figma.com/proto/adYtyU8zPOoO1hOih9ppAs/Untitled?node-id=184%3A2&starting-point-node-id=184%3A2", tags: ["UI/UX Design", "Web Interface"], desc: "Education platform interface" },
  { id: 'bm', name: "BookMyShow", img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1776497961/bookmyshow_gvul5e.jpg", link: "https://www.figma.com/design/adYtyU8zPOoO1hOih9ppAs/Untitled?node-id=60-2", tags: ["UI/UX Design", "App"], desc: "Entertainment booking interface" },
  { id: 'lp', name: "Login Page", img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1776507340/loginpage_ehf7z8.jpg", link: "https://www.figma.com/design/adYtyU8zPOoO1hOih9ppAs/Untitled?node-id=27-177", tags: ["UI/UX Design", "Login", "Auth Flow"], desc: "Authentication interface concept" },
  { id: 'hbd', name: "Hotel Booking App Dashboard", img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1776497770/bnbhomepage_ymgypk.png", link: "https://www.figma.com/design/adYtyU8zPOoO1hOih9ppAs/Untitled?node-id=21-39", tags: ["UI/UX Design", "App Dashboard"], desc: "Booking dashboard interface" },
  { id: 'su', name: "Sign Up Page", img: "https://res.cloudinary.com/dob8kltpc/image/upload/v1776497769/loginpge_app_yollv2.png", link: "https://www.figma.com/design/adYtyU8zPOoO1hOih9ppAs/Untitled?node-id=113-2", tags: ["UI/UX Design", "Sign Up", "Auth Flow"], desc: "User onboarding interface" }
];

function UIUXLab() {
  const [hoveredId, setHoveredId] = useState(null);
  const [activeDesign, setActiveDesign] = useState(null);
  const isMobile = useMobile();

  return (
    <>
      <style>{`
        .uiux-scroll-container::-webkit-scrollbar {
          width: 6px;
        }
        .uiux-scroll-container::-webkit-scrollbar-track {
          background: rgba(13,12,10,0.8);
          border-radius: 4px;
        }
        .uiux-scroll-container::-webkit-scrollbar-thumb {
          background: rgba(201,168,76,0.3);
          border-radius: 4px;
        }
        .uiux-scroll-container::-webkit-scrollbar-thumb:hover {
          background: rgba(201,168,76,0.5);
        }
      `}</style>
      <div
        style={{
          position: "relative",
        marginTop: "6rem",
        padding: "clamp(4rem,10vw,8rem) clamp(1.5rem,6vw,5rem)",
        background: "radial-gradient(ellipse at center, rgba(30,28,24,0.6) 0%, rgba(13,12,10,1) 80%)",
        borderTop: "1px solid rgba(240,236,227,0.02)",
        overflow: "hidden"
      }}
    >
      {/* Intense design background pattern */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(201, 168, 76, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(201, 168, 76, 0.03) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
        pointerEvents: "none", zIndex: 0
      }} />
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "radial-gradient(rgba(201, 168, 76, 0.1) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
        pointerEvents: "none", zIndex: 0
      }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 1200, margin: "0 auto" }}>

        {/* Thin gold divider line before heading */}
        <div style={{ width: "100%", height: "1px", background: "linear-gradient(90deg, rgba(201,168,76,0) 0%, rgba(201,168,76,0.2) 50%, rgba(201,168,76,0) 100%)", marginBottom: "3rem" }}></div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h3 style={{ fontFamily: "var(--serif)", fontSize: "clamp(3rem, 7vw, 6rem)", fontWeight: 300, color: "var(--gold)", marginBottom: "0.8rem", lineHeight: 1, textAlign: "center", fontStyle: "italic" }}>
            Figma <span style={{ color: "var(--ink)", fontStyle: "normal" }}>Exploration</span>
          </h3>
          <p style={{ fontFamily: "var(--mono)", fontSize: "0.75rem", letterSpacing: "0.4em", color: "var(--ink3)", textTransform: "uppercase", marginBottom: "4rem", textAlign: "center" }}>
            Design Prototypes & Concepts
          </p>
        </motion.div>

        {/* 2-column Grid setup (Fixed Size) */}
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          gap: "2rem",
          alignItems: "start"
        }}>
          {FIGMA_DESIGNS.map((item, idx) => {
            const isHovered = hoveredId === item.id;

            return (
              <motion.div
                key={item.id}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                data-cur
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  opacity: { duration: 0.6, delay: Math.min(idx * 0.1, 0.6) }
                }}
                style={{
                  height: "400px",
                  background: "rgba(13,12,10,0.6)",
                  border: isHovered ? "1px solid rgba(201,168,76,0.4)" : "1px solid rgba(240,236,227,0.06)",
                  borderRadius: 16,
                  overflow: "hidden",
                  boxShadow: isHovered ? "0 20px 60px rgba(0,0,0,0.8), 0 0 40px rgba(201,168,76,0.08)" : "none",
                  display: "flex",
                  flexDirection: "column",
                  position: "relative",
                  zIndex: isHovered ? 10 : 1,
                  transition: "border-color 0.4s, box-shadow 0.4s"
                }}
              >
                {/* Scrollable Image Section */}
                <div
                  style={{
                    flex: 1,
                    width: "100%",
                    overflowY: "hidden",
                    overflowX: "hidden",
                    position: "relative"
                  }}
                  className="uiux-scroll-container"
                >
                  <img
                    src={item.img}
                    alt={item.name}
                    loading="lazy"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      filter: isHovered ? "none" : "brightness(0.7) sepia(10%)",
                      transform: isHovered ? "scale(1.03)" : "scale(1)",
                      transition: "filter 0.5s, transform 0.8s ease-out"
                    }}
                  />

                  {/* Default Tag Overlay (Visible only when NOT expanded) */}
                  <AnimatePresence>
                    {!isHovered && (
                      <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        style={{ position: "absolute", top: 16, left: 16, display: "flex", gap: "8px", flexWrap: "wrap", paddingRight: 16, zIndex: 2 }}
                      >
                         {item.tags.slice(0, 2).map((t, i) => (
                            <span key={i} style={{ fontFamily: "var(--mono)", fontSize: "0.5rem", color: "var(--gold)", border: "1px solid rgba(201,168,76,0.3)", padding: "4px 8px", borderRadius: 4, background: "rgba(13,12,10,0.75)", textTransform: "uppercase", backdropFilter: "blur(4px)" }}>
                              {t}
                            </span>
                         ))}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Default Title Header */}
                  <AnimatePresence>
                    {!isHovered && (
                      <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "linear-gradient(to top, rgba(13,12,10,0.95) 0%, transparent 100%)", padding: "40px 20px 20px", pointerEvents: "none", zIndex: 2 }}
                      >
                         <p style={{ fontFamily: "var(--serif)", fontSize: "1.4rem", color: "var(--ink)", margin: 0, fontWeight: 300, lineHeight: 1.1 }}>{item.name}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Hover Button Overlay */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      key="full-atn"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        position: "absolute", inset: 0,
                        background: "rgba(13,12,10,0.5)", backdropFilter: "blur(4px)",
                        display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10
                      }}
                    >
                       <button onClick={() => setActiveDesign(item)} data-cur
                          style={{
                            fontFamily: "var(--mono)", fontSize: "0.65rem", letterSpacing: "0.15em", color: "var(--bg)", background: "var(--gold)", padding: "14px 28px", border: "none", borderRadius: 40, textTransform: "uppercase", transition: "all 0.3s"
                          }}
                          onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = "0 8px 20px rgba(201,168,76,0.3)"; }}
                          onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}
                       >
                          Full Design
                       </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>

      {/* Design Modal */}
      <AnimatePresence>
        {activeDesign && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{
              position: "fixed", inset: 0, zIndex: 9999, background: "rgba(13,12,10,0.95)", backdropFilter: "blur(18px)",
              display: "flex", alignItems: "center", justifyContent: "center", padding: "1.5rem"
            }}
            onClick={() => setActiveDesign(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
              onClick={e => e.stopPropagation()}
              style={{
                width: "100%", maxWidth: 1000, height: "85vh", background: "var(--bg)", border: "1px solid var(--rule)", borderRadius: 16, overflow: "hidden", display: "flex", flexDirection: isMobile ? "column" : "row"
              }}
            >
              {/* Left: Scrollable Image */}
              <div className="uiux-scroll-container" style={{ flex: "1 1 60%", height: "100%", overflowY: "auto", borderRight: isMobile ? "none" : "1px solid var(--rule)", borderBottom: isMobile ? "1px solid var(--rule)" : "none", background: "var(--bg2)" }}>
                <img src={activeDesign.img} alt={activeDesign.name} style={{ width: "100%", height: "auto", display: "block" }} />
              </div>

              {/* Right: Info */}
              <div style={{ flex: "1 1 40%", padding: "2.5rem", display: "flex", flexDirection: "column", height: "100%", overflowY: "auto" }}>
                <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "1rem" }}>
                  <button data-cur onClick={() => setActiveDesign(null)}
                    style={{ fontFamily: "var(--mono)", fontSize: "0.68rem", letterSpacing: "0.14em", color: "var(--ink)", background: "rgba(240,236,227,0.06)", border: "1px solid var(--rule)", padding: "8px 16px", borderRadius: 4, transition: "background 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(240,236,227,0.1)"}
                    onMouseLeave={e => e.currentTarget.style.background = "rgba(240,236,227,0.06)"}>
                    Close ×
                  </button>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "1.5rem" }}>
                  {activeDesign.tags.map(t => (
                    <span key={t} style={{ fontFamily: "var(--mono)", fontSize: "0.6rem", color: "var(--gold)", border: "1px solid rgba(201,168,76,0.3)", padding: "6px 14px", borderRadius: 30, textTransform: "uppercase" }}>
                      {t}
                    </span>
                  ))}
                </div>

                <h2 style={{ fontFamily: "var(--serif)", fontSize: "2.5rem", fontWeight: 300, color: "var(--ink)", lineHeight: 1.1, marginBottom: "1rem" }}>{activeDesign.name}</h2>
                <p style={{ fontFamily: "var(--mono)", fontSize: "0.85rem", color: "var(--ink2)", lineHeight: 1.6, marginBottom: "2rem" }}>{activeDesign.desc}</p>

                <div style={{ marginTop: "auto", paddingTop: "2rem" }}>
                  <a href={activeDesign.link} target="_blank" rel="noreferrer" data-cur
                     style={{ display: "inline-flex", width: "100%", justifyContent: "center", fontFamily: "var(--mono)", fontSize: "0.75rem", letterSpacing: "0.15em", color: "var(--bg)", background: "var(--gold)", padding: "16px 24px", border: "none", borderRadius: 4, textTransform: "uppercase", transition: "all 0.3s", textDecoration: "none" }}
                     onMouseEnter={e => e.currentTarget.style.background = "#e0b84e"}
                     onMouseLeave={e => e.currentTarget.style.background = "var(--gold)"}
                  >
                    {activeDesign.tags.includes("Prototype") ? "View Prototype →" : "View Figma →"}
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═  SKILLS ═ ═ ═  */
function SkillCard({ skill, isRowHovered }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      data-cur
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.9rem",
        padding: "1.6rem 2rem",
        border: `1px solid ${hovered ? "var(--gold)" : "rgba(240,236,227,0.08)"}`,
        borderRadius: 12,
        background: hovered
          ? "rgba(201,168,76,0.06)"
          : "rgba(240,236,227,0.02)",
        boxShadow: hovered
          ? "0 0 20px rgba(201,168,76,0.15), inset 0 0 20px rgba(201,168,76,0.04)"
          : "none",
        transform: hovered ? "scale(1.06)" : (isRowHovered && !hovered ? "scale(0.97)" : "scale(1)"),
        opacity: isRowHovered && !hovered ? 0.5 : 1,
        transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
        minWidth: "clamp(100px, 12vw, 140px)",
        flexShrink: 0,
        cursor: "none",
        userSelect: "none",
      }}
    >
      <div style={{
        width: 44, height: 44,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "rgba(13,12,10,0.5)",
        borderRadius: 10,
        padding: 8,
        border: `1px solid ${hovered ? "rgba(201,168,76,0.3)" : "rgba(240,236,227,0.06)"}`,
        transition: "border-color 0.4s"
      }}>
        <img
          src={skill.icon}
          alt={skill.name}
          style={{
            width: 26, height: 26, objectFit: "contain",
            filter: hovered ? "none" : "brightness(0.8)",
            transition: "filter 0.4s"
          }}
          onError={e => { e.currentTarget.style.display = "none"; }}
        />
      </div>
      <div style={{ textAlign: "center" }}>
        <p style={{
          fontFamily: "var(--serif)",
          fontSize: "0.95rem",
          fontWeight: 300,
          color: hovered ? "var(--gold)" : "var(--ink)",
          transition: "color 0.4s",
          margin: 0,
          lineHeight: 1.2,
          whiteSpace: "nowrap"
        }}>{skill.name}</p>
        <p style={{
          fontFamily: "var(--mono)",
          fontSize: "0.48rem",
          letterSpacing: "0.22em",
          color: "var(--ink3)",
          textTransform: "uppercase",
          marginTop: 4,
          margin: "4px 0 0 0"
        }}>Technology</p>
      </div>
    </div>
  );
}

function SkillMarquee({ items, direction = "left", speed = 35 }) {
  const [paused, setPaused] = useState(false);
  const [isRowHovered, setIsRowHovered] = useState(false);

  // Ensure enough copies to prevent gaps at any viewport width
  // Each card ~220px wide, we need each "half" to be >= 2400px
  const repsNeeded = Math.ceil(2400 / (items.length * 220)) * 2;
  const reps = Math.max(repsNeeded, 6); // at least 6x
  const repeated = Array.from({ length: reps }, () => items).flat();

  return (
    <div
      className="skill-row"
      onMouseEnter={() => { setPaused(true); setIsRowHovered(true); }}
      onMouseLeave={() => { setPaused(false); setIsRowHovered(false); }}
      style={{
        overflow: "hidden", width: "100%", position: "relative",
        // Vertical padding so scaled cards (1.06x) aren't clipped
        paddingTop: 20, paddingBottom: 20
      }}
    >
      {/* Fade edges */}
      <div style={{
        position: "absolute", left: 0, top: 0, bottom: 0, width: 120,
        background: "linear-gradient(to right, var(--bg2), transparent)",
        zIndex: 2, pointerEvents: "none"
      }} />
      <div style={{
        position: "absolute", right: 0, top: 0, bottom: 0, width: 120,
        background: "linear-gradient(to left, var(--bg2), transparent)",
        zIndex: 2, pointerEvents: "none"
      }} />

      <div className="skill-track" style={{
        display: "flex",
        gap: "1.2rem",
        paddingRight: "1.2rem",
        width: "max-content",
        animation: `marquee-${direction} ${speed}s linear infinite`,
        animationPlayState: paused ? "paused" : "running",
      }}>
        {repeated.map((skill, i) => (
          <SkillCard key={`${skill.name}-${i}`} skill={skill} isRowHovered={isRowHovered} />
        ))}
      </div>

      <style>{`
        @keyframes marquee-left {
          from { transform: translateX(0%); }
          to   { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0%); }
        }
      `}</style>
    </div>
  );
}

function Skills() {
  const directions = ["left", "right", "left"];

  return (
    <Card id="skills" label="Skills" index={2}>
      <div style={{
        padding: "clamp(4rem,10vw,8rem) 0",
        display: "flex",
        flexDirection: "column",
        gap: "clamp(4rem, 8vw, 7rem)"
      }}>
        <div style={{ padding: "0 clamp(1.5rem,6vw,5rem)" }}>
          <SLabel n="03" text="Skills" />
        </div>

        {D.skills.map((cat, ci) => (
          <div key={cat.cat}>
            {/* Category heading */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{
                padding: "0 clamp(1.5rem,6vw,5rem)",
                marginBottom: "2.5rem",
                display: "flex",
                alignItems: "baseline",
                gap: "1.2rem"
              }}
            >
              <span style={{
                fontFamily: "var(--mono)",
                fontSize: "0.65rem",
                letterSpacing: "0.3em",
                color: "var(--gold)",
                textTransform: "uppercase"
              }}>{String(ci + 1).padStart(2, "0")} —</span>
              <h3 style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                fontWeight: 300,
                color: "var(--ink)",
                lineHeight: 1,
                margin: 0
              }}>{cat.cat}</h3>
            </motion.div>

            {/* Marquee row */}
            <SkillMarquee
              items={cat.items}
              direction={directions[ci]}
              speed={ci === 1 ? 30 : 38}
            />
          </div>
        ))}
      </div>
    </Card>
  );
}

/* ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═  HACKATHON CHALLENGE BOARD ═ ═ ═  */
function Hackathons() {
  const isMobile = useMobile();
  const reducedMotion = useReducedMotion();
  const boardRef = useRef(null);
  const footerRef = useRef(null);

  const { scrollYProgress: boardProgress } = useScroll({
    target: boardRef,
    offset: ["start 0.85", "end 0.25"],
  });
  const spineScaleY = useTransform(boardProgress, [0, 1], [0, 1]);

  const { scrollYProgress: footerProgress } = useScroll({
    target: footerRef,
    offset: ["start 0.98", "start 0.72"],
  });
  const footerOpacity = useTransform(footerProgress, [0, 1], [0, 1]);
  const footerY = useTransform(footerProgress, [0, 1], [20, 0]);

  return (
    <Card id="hackathons" label="Hackathons" index={3}>
      <div style={{ padding: "clamp(2rem,5vw,4rem) clamp(1.5rem,6vw,5rem)", minHeight: "100vh" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "4rem" }}>
          <SLabel n="04" text="Hackathon Challenge Board" />
          <span style={{ fontFamily: "var(--mono)", fontSize: "0.7rem", letterSpacing: "0.4em", color: "var(--ink3)", textTransform: "uppercase", marginTop: "-2.5rem", marginBottom: "2rem" }}>Innovation • Code • Challenges</span>
        </div>

        <div
          ref={boardRef}
          style={{
            position: "relative",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: isMobile ? "2.6rem" : "3.6rem",
            maxWidth: isMobile ? "100%" : 1100,
            margin: "0 auto",
          }}
        >
          {/* Scroll-driven golden progress spine */}
          {!isMobile && !reducedMotion && (
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                left: -22,
                top: 16,
                bottom: 16,
                width: 1,
                background: "rgba(240,236,227,0.08)",
                pointerEvents: "none",
              }}
            >
              <motion.div
                style={{
                  width: "100%",
                  height: "100%",
                  background: "linear-gradient(to bottom, var(--gold), rgba(201,168,76,0.35))",
                  transformOrigin: "top",
                  scaleY: spineScaleY,
                }}
              />
            </div>
          )}

          {D.hackathons.map((hack, i) => (
            <ChallengeCard key={i} hack={hack} index={i} isMobile={isMobile} />
          ))}
        </div>

        <div ref={footerRef}>
          <motion.p
            style={{
              opacity: reducedMotion ? 1 : footerOpacity,
              y: reducedMotion ? 0 : footerY,
              textAlign: "center",
              marginTop: "4rem",
              fontFamily: "var(--serif)",
              fontSize: "1.2rem",
              fontStyle: "italic",
              color: "var(--ink2)",
            }}
          >
            More challenges ahead.
          </motion.p>
        </div>
      </div>
    </Card>
  );
}

function ChallengeCard({ hack, index, isMobile }) {
  const [hover, setHover] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [imgHover, setImgHover] = useState(false);
  const cardRef = useRef(null);
  const inView = useInView(cardRef);
  const reducedMotion = useReducedMotion();
  const [imgIndex] = useSlideshow(hack.imgs, inView && !showModal && !reducedMotion);

  // 100% scroll-linked progress — zero time delays, deterministic at any scroll speed
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 0.98", "end 0.02"],
  });

  const side = index % 2 === 0 ? 1 : -1;
  const slideDist = isMobile ? 34 : 78;

  const cardOpacity = useTransform(scrollYProgress, [0, 0.1, 0.19, 0.81, 0.9, 1], [0.06, 0.72, 1, 1, 0.72, 0.06]);
  const cardScale = useTransform(scrollYProgress, [0, 0.19, 0.81, 1], [0.92, 1, 1, 0.93]);
  const cardY = useTransform(scrollYProgress, [0, 0.19, 0.81, 1], [46, 0, 0, -46]);
  const cardRotateX = useTransform(scrollYProgress, [0, 0.19, 0.81, 1], [isMobile ? 4 : 7, 0, 0, isMobile ? -4 : -7]);

  const imgX = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [-side * slideDist, 0, 0, side * (slideDist * 0.55)]);
  const imgParallaxY = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  const contentX = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [side * slideDist, 0, 0, -side * (slideDist * 0.55)]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.12, 0.2, 0.8, 0.88, 1], [0.05, 0.75, 1, 1, 0.75, 0.05]);
  const traceScaleX = useTransform(scrollYProgress, [0.04, 0.35, 0.85], [0, 1, 1]);

  return (
    <>
      <div
        ref={cardRef}
        style={{
          perspective: 1100,
          width: "100%",
        }}
      >
        <motion.div
          style={{
            opacity: reducedMotion ? 1 : cardOpacity,
            scale: reducedMotion ? 1 : cardScale,
            y: reducedMotion ? 0 : cardY,
            rotateX: reducedMotion ? 0 : cardRotateX,
            position: "relative",
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
            gap: isMobile ? "1.4rem" : "3rem",
            alignItems: "center",
            background: "var(--bg3)",
            border: "1px solid var(--rule)",
            borderRadius: 12,
            padding: isMobile ? "0" : "2rem",
            overflow: "hidden",
            minHeight: isMobile ? "auto" : 280,
            willChange: "transform, opacity",
          }}
        >
          {/* Scroll-driven top gold trace line */}
          {!reducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 1.5,
                background: "linear-gradient(90deg, transparent, var(--gold), transparent)",
                transformOrigin: side > 0 ? "left" : "right",
                scaleX: traceScaleX,
                pointerEvents: "none",
                zIndex: 3,
              }}
            />
          )}

          {/* IMAGE CONTAINER - Left side (or top on mobile) */}
          <motion.div
            style={{
              x: reducedMotion ? 0 : imgX,
              position: "relative",
              borderRadius: isMobile ? "12px 12px 0 0" : 8,
              overflow: "hidden",
              cursor: "pointer",
              aspectRatio: isMobile ? "16/10" : "4/3",
              background: "var(--bg2)",
              willChange: "transform",
            }}
            onMouseEnter={() => { setHover(true); setImgHover(true); }}
            onMouseLeave={() => { setHover(false); setImgHover(false); }}
            onClick={() => setShowModal(true)}
          >
            <motion.div
              style={{
                width: "100%",
                height: "100%",
                y: reducedMotion ? 0 : imgParallaxY,
                scale: 1.07,
              }}
            >
              <AnimatedImage
                key={imgIndex}
                initial={hack.imgs?.length > 1 ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                src={hack.imgs ? hack.imgs[imgIndex] : hack.img}
                alt={hack.name}
                loading="lazy"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: imgHover ? "blur(8px) brightness(0.5)" : "blur(0px) brightness(0.9)",
                  transition: "filter 0.5s, transform 0.5s",
                  transform: imgHover ? "scale(1.05)" : "scale(1)",
                }}
              />
            </motion.div>

            {/* Hover overlay with text */}
            <motion.div
              initial={false}
              animate={{ opacity: imgHover ? 1 : 0 }}
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(13,12,10,0.4)",
                backdropFilter: "blur(4px)",
              }}
            >
              <span style={{
                fontFamily: "var(--mono)",
                fontSize: "0.75rem",
                letterSpacing: "0.2em",
                color: "var(--ink)",
                textTransform: "uppercase",
                border: "1px solid var(--gold)",
                padding: "12px 24px",
                borderRadius: 4,
              }}>
                Click to View
              </span>
            </motion.div>
          </motion.div>

          {/* CONTENT CONTAINER - Right side (or bottom on mobile) */}
          <motion.div
            style={{
              x: reducedMotion ? 0 : contentX,
              opacity: reducedMotion ? 1 : contentOpacity,
              display: "flex",
              flexDirection: "column",
              gap: isMobile ? "0.8rem" : "1rem",
              padding: isMobile ? "0 1.15rem 1.25rem" : "0",
              willChange: "transform, opacity",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
              <h3 style={{
                fontFamily: "var(--serif)",
                fontSize: isMobile ? "1.3rem" : "1.5rem",
                fontWeight: 400,
                color: "var(--gold)",
                lineHeight: 1.1
              }}>{hack.name}</h3>
              <span style={{
                fontFamily: "var(--mono)",
                fontSize: "0.58rem",
                letterSpacing: "0.1em",
                color: "var(--ink3)",
                textTransform: "uppercase",
                border: "1px solid var(--rule)",
                padding: "4px 8px",
                borderRadius: 4,
                flexShrink: 0,
              }}>{hack.year}</span>
            </div>

            <p style={{
              fontFamily: "var(--mono)",
              fontSize: "0.68rem",
              letterSpacing: "0.08em",
              color: "var(--ink2)",
            }}>{hack.issuer}</p>

            <p style={{
              fontFamily: "var(--serif)",
              fontStyle: "italic",
              fontSize: isMobile ? "0.85rem" : "0.9rem",
              lineHeight: 1.6,
              color: "var(--ink2)",
              fontWeight: 300,
            }}>{hack.desc}</p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {hack.tags.map(tag => (
                <span key={tag} style={{
                  fontFamily: "var(--mono)",
                  fontSize: "0.52rem",
                  letterSpacing: "0.08em",
                  color: "var(--gold)",
                  background: "rgba(201,168,76,0.08)",
                  border: "1px solid rgba(201,168,76,0.2)",
                  padding: "3px 8px",
                  borderRadius: 4,
                  textTransform: "uppercase"
                }}>{tag}</span>
              ))}
            </div>

            <button
              type="button"
              data-cur
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
              onClick={() => setShowModal(true)}
              style={{
                marginTop: isMobile ? "0.5rem" : "0.8rem",
                alignSelf: "flex-start",
                fontFamily: "var(--mono)",
                fontSize: "0.65rem",
                letterSpacing: "0.15em",
                color: hover ? "var(--bg)" : "var(--ink)",
                background: hover ? "var(--gold)" : "transparent",
                border: "1px solid var(--gold)",
                padding: "10px 20px",
                borderRadius: 4,
                textTransform: "uppercase",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.3s cubic-bezier(0.16,1,0.3,1)",
              }}
            >
              View Credential →
            </button>
          </motion.div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showModal && (
          <ChallengeModal hack={hack} isMobile={isMobile} onClose={() => setShowModal(false)} />
        )}
      </AnimatePresence>
    </>
  );
}

function ChallengeModal({ hack, isMobile, onClose }) {
  const [imgIndex] = useSlideshow(hack.imgs);
  useModalScrollLock(onClose);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99990,
        background: "rgba(13,12,10,0.94)",
        backdropFilter: "blur(14px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem"
      }}>
      <motion.div 
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        style={{ 
          width: "90%", 
          maxWidth: 800, 
          background: "var(--bg)", 
          border: "1px solid var(--rule)", 
          borderRadius: 8, 
          overflow: "hidden" 
        }}
      >
        <div style={{ display: "flex", justifyContent: "flex-end", padding: "10px 14px", borderBottom: "1px solid var(--rule)" }}>
          <button data-cur onClick={onClose}
            style={{ 
              fontFamily: "var(--mono)", 
              fontSize: "0.68rem", 
              letterSpacing: "0.14em", 
              color: "var(--ink3)", 
              background: "none", 
              border: "1px solid var(--rule)", 
              padding: "4px 12px", 
              borderRadius: 3, 
              transition: "color 0.2s",
              cursor: "pointer"
            }}
            onMouseEnter={e => e.currentTarget.style.color = "var(--ink)"}
            onMouseLeave={e => e.currentTarget.style.color = "var(--ink3)"}>
            Close ×
          </button>
        </div>
        <div style={{ padding: isMobile ? "1rem" : "2rem", display: "flex", justifyContent: "center", background: "var(--bg2)" }}>
          <AnimatedImage
            key={imgIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            src={hack.imgs ? hack.imgs[imgIndex] : hack.img}
            alt={hack.name}
            style={{
              maxWidth: "100%",
              maxHeight: "70vh",
              objectFit: "contain",
              borderRadius: 4,
              boxShadow: "0 20px 40px rgba(0,0,0,0.4)"
            }}
          />
        </div>
      </motion.div>
    </div>,
    document.body
  );
}

/* ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═  ACTIVITIES · GITHUB + LEETCODE ═ ═ ═  */
function fromGraphql(d) {
  const mu = d.data && d.data.matchedUser;
  if (!mu || !mu.submitStats) return null;
  const get = (arr, diff) => (arr || []).find(x => x.difficulty === diff) || {};
  const ac = mu.submitStats.acSubmissionNum;
  const tot = mu.submitStats.totalSubmissionNum;
  const aqc = d.data.allQuestionsCount;
  let cal = {};
  try { cal = JSON.parse((mu.userCalendar && mu.userCalendar.submissionCalendar) || "{}"); } catch { cal = {}; }
  const acAll = get(ac, "All"), totAll = get(tot, "All");
  return {
    totalSolved: acAll.count,
    totalQuestions: get(aqc, "All").count,
    easySolved: get(ac, "Easy").count,
    totalEasy: get(aqc, "Easy").count,
    mediumSolved: get(ac, "Medium").count,
    totalMedium: get(aqc, "Medium").count,
    hardSolved: get(ac, "Hard").count,
    totalHard: get(aqc, "Hard").count,
    streak: mu.userCalendar ? mu.userCalendar.streak : null,
    acceptanceRate: totAll.submissions > 0 ? (acAll.submissions / totAll.submissions) * 100 : null,
    rating: d.data.userContestRanking ? d.data.userContestRanking.rating : null,
    submissionCalendar: cal,
  };
}

function normalizeLc(raw) {
  const d = raw && raw.data && raw.data.matchedUser ? fromGraphql(raw) : raw;
  if (!d || typeof d.totalSolved !== "number") return null;
  let calendar = null, submissions = null, activeDays = null, maxStreak = null, streak = typeof d.streak === "number" ? d.streak : null;
  if (d.submissionCalendar && typeof d.submissionCalendar === "object") {
    const DAY = 24 * 3600 * 1000;
    const yearAgo = Date.now() - 365 * DAY;
    const keyOf = dt => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
    const byDate = {};
    Object.entries(d.submissionCalendar).forEach(([ts, count]) => {
      const t = Number(ts) * 1000;
      if (t < yearAgo || !(count > 0)) return;
      const key = keyOf(new Date(t));
      byDate[key] = (byDate[key] || 0) + count;
    });
    calendar = Object.entries(byDate).map(([date, count]) => ({ date, count }));
    submissions = calendar.reduce((s, e) => s + e.count, 0);
    activeDays = calendar.length;
    const times = calendar.map(e => new Date(e.date + "T00:00:00").getTime()).sort((a, b) => a - b);
    let run = 0;
    times.forEach((t, i) => {
      run = i > 0 && t - times[i - 1] === DAY ? run + 1 : 1;
      if (run > (maxStreak || 0)) maxStreak = run;
    });
    if (streak === null) {
      const today = new Date(); today.setHours(0, 0, 0, 0);
      let cursor = today;
      if (!byDate[keyOf(cursor)]) cursor = new Date(cursor.getTime() - DAY);
      streak = 0;
      while (byDate[keyOf(cursor)]) { streak += 1; cursor = new Date(cursor.getTime() - DAY); }
    }
  }
  let acceptance = d.acceptanceRate;
  const ms = d.matchedUserStats;
  if (typeof acceptance !== "number" && ms && Array.isArray(ms.acSubmissionNum) && Array.isArray(ms.totalSubmissionNum)) {
    const ac = ms.acSubmissionNum.find(x => x.difficulty === "All");
    const tot = ms.totalSubmissionNum.find(x => x.difficulty === "All");
    if (ac && tot && tot.submissions > 0) acceptance = (ac.submissions / tot.submissions) * 100;
  }
  return {
    total: d.totalSolved,
    totalQuestions: d.totalQuestions || 0,
    easy: d.easySolved,
    easyTotal: d.totalEasy || 0,
    medium: d.mediumSolved,
    mediumTotal: d.totalMedium || 0,
    hard: d.hardSolved,
    hardTotal: d.totalHard || 0,
    streak,
    maxStreak,
    rating: d.rating || d.contestRating || (d.userContestRankingInfo && d.userContestRankingInfo.rating),
    acceptance,
    calendar,
    submissions,
    activeDays,
  };
}

function useLcStats() {
  const [stats, setStats] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let on = true;
    const CACHE_KEY = "lc-stats-cache";
    const endpoints = D.leetcode.apis && D.leetcode.apis.length ? D.leetcode.apis : [D.leetcode.api];

    const apply = raw => {
      if (!on) return false;
      const s = normalizeLc(raw);
      if (!s) return false;
      try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), d: raw })); } catch { /* ignore */ }
      setStats(s);
      return true;
    };

    const tryFetch = async i => {
      if (i >= endpoints.length) {
        try {
          const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
          if (cached && cached.d && apply(cached.d)) return;
        } catch { /* ignore */ }
        if (on) setFailed(true);
        return;
      }
      try {
        const r = await fetch(endpoints[i]);
        const d = r.ok ? await r.json() : null;
        if (apply(d)) return;
        tryFetch(i + 1);
      } catch {
        tryFetch(i + 1);
      }
    };

    tryFetch(0);
    return () => { on = false; };
  }, []);
  return { stats, failed };
}

function CountUp({ value, duration = 1.1, size }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || typeof value !== "number") return;
    let raf;
    const t0 = performance.now();
    const tick = t => {
      const p = Math.min(1, (t - t0) / (duration * 1000));
      const eased = 1 - Math.pow(2, -10 * p);
      setDisplay(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  return (
    <span ref={ref} style={{ fontFamily: "var(--serif)", fontSize: size || "clamp(1.1rem,2.4vw,1.5rem)", color: "var(--gold)", letterSpacing: "0.02em", fontWeight: 400 }}>
      {typeof value === "number" ? display : value}
    </span>
  );
}

function MiniStat({ value, label, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ display: "flex", alignItems: "baseline", gap: 10 }}
    >
      <CountUp value={value} size="1.35rem" />
      <span style={{ fontFamily: "var(--mono)", fontSize: "0.52rem", letterSpacing: "0.16em", color: "var(--ink3)", textTransform: "uppercase" }}>{label}</span>
    </motion.div>
  );
}

function SolvedRing({ solved, total }) {
  const pct = total > 0 ? Math.min(1, solved / total) : 0;
  const R = 66, C = 2 * Math.PI * R;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{ position: "relative", width: 176, height: 176, flexShrink: 0, alignSelf: "center" }}
    >
      <svg width="176" height="176" viewBox="0 0 176 176">
        <circle cx="88" cy="88" r={R} fill="none" stroke="rgba(240,236,227,0.06)" strokeWidth="2" />
        <motion.circle
          cx="88" cy="88" r={R} fill="none"
          stroke="var(--gold)" strokeWidth="2.5" strokeLinecap="round"
          strokeDasharray={C}
          initial={{ strokeDashoffset: C }}
          whileInView={{ strokeDashoffset: C * (1 - pct) }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          transform="rotate(-90 88 88)"
        />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div>
          <CountUp value={solved} size="1.7rem" />
          {total > 0 && <span style={{ fontFamily: "var(--mono)", fontSize: "0.85rem", color: "var(--ink3)" }}> / {total}</span>}
        </div>
        <span style={{ fontFamily: "var(--mono)", fontSize: "0.5rem", letterSpacing: "0.28em", color: "var(--ink3)", marginTop: 4, textTransform: "uppercase" }}>Solved</span>
      </div>
    </motion.div>
  );
}

function DiffBar({ name, value, total, delay = 0 }) {
  const pct = total > 0 ? Math.min(1, value / total) : 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ width: "100%" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontFamily: "var(--mono)", fontSize: "0.6rem", letterSpacing: "0.16em", color: "var(--ink2)", textTransform: "uppercase", marginBottom: 6 }}>
        <span>{name}</span>
        <CountUp value={value} size="0.8rem" />
      </div>
      <div style={{ height: 3, background: "rgba(240,236,227,0.06)", borderRadius: 2, overflow: "hidden" }}>
        <motion.div
          style={{ height: "100%", background: "var(--gold)", borderRadius: 2, transformOrigin: "left" }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: pct }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </motion.div>
  );
}

function LcHeatmap({ data, isMobile }) {
  const cell = isMobile ? 12 : 15;
  const gap = 4;

  const weeks = useMemo(() => {
    const map = {};
    const hasData = Array.isArray(data);
    if (hasData) data.forEach(e => { map[e.date] = (map[e.date] || 0) + (e.count || 0); });
    const out = [];
    const end = new Date(); end.setHours(0, 0, 0, 0);
    const start = new Date(end);
    start.setDate(start.getDate() - (53 * 7 - 1));
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      out.push({ date: new Date(d), key, count: hasData ? (map[key] || 0) : 0, hasData });
    }
    const cols = [];
    for (let i = 0; i < out.length; i += 7) cols.push(out.slice(i, i + 7));
    return cols;
  }, [data]);

  const monthLabels = useMemo(() => {
    const labels = [];
    let last = null;
    const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    weeks.forEach((col, i) => {
      const m = col[0].date.getMonth();
      if (m !== last) { labels.push({ i, label: M[m] }); last = m; }
    });
    return labels;
  }, [weeks]);

  const level = c => c <= 0 ? 0 : c <= 3 ? 1 : c <= 6 ? 2 : c <= 9 ? 3 : 4;
  const shades = ["rgba(240,236,227,0.05)", "rgba(201,168,76,0.2)", "rgba(201,168,76,0.4)", "rgba(201,168,76,0.7)", "#c9a84c"];

  return (
    <div style={{ width: "100%" }}>
      <div style={{ overflowX: "auto", paddingBottom: 4 }}>
        <div style={{ position: "relative", height: 14, marginBottom: 4, minWidth: weeks.length * (cell + gap) }}>
          {monthLabels.map(m => (
            <span key={m.i} style={{ position: "absolute", left: m.i * (cell + gap), fontFamily: "var(--mono)", fontSize: "0.5rem", letterSpacing: "0.1em", color: "var(--ink3)", textTransform: "uppercase" }}>{m.label}</span>
          ))}
        </div>
        <div style={{ display: "flex", gap }}>
          {weeks.map((col, ci) => (
            <div key={ci} style={{ display: "flex", flexDirection: "column", gap }}>
              {col.map((d, di) => (
                <div
                  key={di}
                  data-tooltip-id="lc-tooltip"
                  data-tooltip-content={d.hasData ? `${d.count} submissions on ${d.key}` : `No submission data for ${d.key}`}
                  style={{ width: cell, height: cell, borderRadius: 2, background: shades[level(d.count)] }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10, fontFamily: "var(--mono)", fontSize: "0.5rem", letterSpacing: "0.12em", color: "var(--ink3)", textTransform: "uppercase" }}>
        <span>Less</span>
        <div style={{ display: "flex", gap: 3 }}>
          {shades.map((s, i) => <div key={i} style={{ width: 8, height: 8, borderRadius: 2, background: s }} />)}
        </div>
        <span>More</span>
      </div>
      <Tooltip id="lc-tooltip" style={{ fontSize: '0.65rem', fontFamily: 'var(--mono)', borderRadius: '4px', background: 'var(--bg3)', color: 'var(--gold)', border: '1px solid var(--rule)' }} />
    </div>
  );
}

const ActivityCTA = ({ href, children }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noreferrer"
    data-cur
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: 0.25 }}
    style={{
      marginTop: "auto",
      display: "inline-flex",
      alignItems: "center",
      gap: "1.2rem",
      fontFamily: "var(--mono)",
      fontSize: "0.66rem",
      letterSpacing: "0.2em",
      color: "var(--gold)",
      textDecoration: "none",
      textTransform: "uppercase",
      transition: "color 0.3s, letter-spacing 0.3s",
    }}
    onMouseEnter={e => { e.currentTarget.style.color = "var(--ink)"; e.currentTarget.style.letterSpacing = "0.26em"; }}
    onMouseLeave={e => { e.currentTarget.style.color = "var(--gold)"; e.currentTarget.style.letterSpacing = "0.2em"; }}
  >
    {children}
    <div style={{ height: 1, width: 24, background: "currentColor" }} />
  </motion.a>
);

function Activities() {
  const isMobile = useMobile();
  const { stats: lc, failed: lcFailed } = useLcStats();

  const panelStyle = {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: "1.8rem",
    background: "var(--bg3)",
    border: "1px solid var(--rule)",
    borderRadius: 12,
    padding: isMobile ? "1.75rem 1.25rem" : "2.5rem",
    overflow: "hidden",
  };

  const ghostStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    fontFamily: "var(--serif)",
    fontSize: "clamp(6rem,18vw,12rem)",
    fontWeight: 300,
    color: "var(--gold)",
    opacity: 0.05,
    letterSpacing: "-0.02em",
    pointerEvents: "none",
    userSelect: "none",
    whiteSpace: "nowrap",
  };

  return (
    <Card id="activities" label="Activities" index={4}>
      <div style={{ padding: "clamp(2rem,5vw,4rem) clamp(1.5rem,6vw,5rem)", minHeight: "100vh" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", marginBottom: "4rem" }}>
          <SLabel n="05" text="Activities" />
          <h2 style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
            color: "var(--ink)",
            lineHeight: 1.1,
            fontWeight: 300,
            marginBottom: "1rem"
          }}>
            Powered by <i style={{ color: "var(--gold)", fontFamily: "inherit" }}>Code & Challenges</i>
          </h2>
          <p style={{
            fontFamily: "var(--mono)",
            fontSize: "0.75rem",
            letterSpacing: "0.4em",
            color: "var(--ink3)",
            textTransform: "uppercase"
          }}>
            A chronicle of building, solving, and persistence.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: isMobile ? "2.5rem" : "3rem", maxWidth: 1000, margin: "0 auto" }}>

          {/* ═══ GITHUB — BUILD ═══ */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={panelStyle}
          >
            <span style={ghostStyle}>BUILD</span>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
              <div>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.8rem", fontWeight: 400, color: "var(--ink)", marginBottom: "0.3rem" }}>GitHub</h3>
                <p style={{ fontFamily: "var(--mono)", fontSize: "0.58rem", letterSpacing: "0.2em", color: "var(--ink3)", textTransform: "uppercase" }}>Building & contributing</p>
              </div>
              <span style={{ fontFamily: "var(--mono)", fontSize: "0.55rem", letterSpacing: "0.2em", color: "var(--gold)", border: "1px solid rgba(201,168,76,0.2)", background: "rgba(201,168,76,0.08)", padding: "4px 10px", borderRadius: 4, textTransform: "uppercase" }}>
                BUILD · CONTRIBUTE · SHIP
              </span>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              style={{ overflowX: "auto", maxWidth: "100%", paddingBottom: 4, display: "flex", justifyContent: "center" }}
            >
              <GitHubCalendar
                username="jaintulya"
                theme={ghTheme}
                fontSize={12}
                blockSize={isMobile ? 10 : 12}
                blockMargin={4}
                colorScheme="dark"
                renderBlock={(block, activity) => (
                  React.cloneElement(block, {
                    'data-tooltip-id': 'github-tooltip',
                    'data-tooltip-content': `${activity.count} contributions on ${activity.date}`,
                  })
                )}
                style={{ color: "var(--ink2)", fontFamily: "var(--mono)" }}
              />
              <Tooltip id="github-tooltip" style={{ fontSize: '0.65rem', fontFamily: 'var(--mono)', borderRadius: '4px', background: 'var(--bg3)', color: 'var(--gold)', border: '1px solid var(--rule)' }} />
            </motion.div>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <ActivityCTA href="https://github.com/jaintulya">Visit GitHub Profile →</ActivityCTA>
            </div>
          </motion.div>

          {/* ═══ TRANSITION — BUILD → SOLVE ═══ */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.8 }}
            style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, padding: isMobile ? "0.5rem 0" : "1rem 0" }}
          >
            <div style={{ height: 1, width: 64, background: "var(--rule)" }} />
            <span style={{ fontFamily: "var(--mono)", fontSize: "0.52rem", letterSpacing: "0.32em", color: "var(--ink3)", textTransform: "uppercase" }}>Build → Solve</span>
            <div style={{ height: 1, width: 64, background: "var(--rule)" }} />
          </motion.div>

          {/* ═══ LEETCODE — SOLVE ═══ */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={panelStyle}
          >
            <span style={ghostStyle}>SOLVE</span>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
              <div>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.8rem", fontWeight: 400, color: "var(--ink)", marginBottom: "0.3rem" }}>LeetCode</h3>
                <p style={{ fontFamily: "var(--mono)", fontSize: "0.58rem", letterSpacing: "0.2em", color: "var(--ink3)", textTransform: "uppercase" }}>Problem solving & DSA</p>
              </div>
              <span style={{ fontFamily: "var(--mono)", fontSize: "0.55rem", letterSpacing: "0.2em", color: "var(--gold)", border: "1px solid rgba(201,168,76,0.2)", background: "rgba(201,168,76,0.08)", padding: "4px 10px", borderRadius: 4, textTransform: "uppercase" }}>
                SOLVE · PRACTICE · GROW
              </span>
            </div>

            <div style={{ display: "flex", gap: isMobile ? "1.5rem" : "3rem", alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}>
              <SolvedRing solved={lc ? lc.total : "—"} total={lc ? lc.totalQuestions : 0} />
              <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem", flex: "1 1 260px", minWidth: isMobile ? "100%" : 260 }}>
                <DiffBar name="Easy" value={lc ? lc.easy : "—"} total={lc ? lc.easyTotal : 0} delay={0.15} />
                <DiffBar name="Medium" value={lc ? lc.medium : "—"} total={lc ? lc.mediumTotal : 0} delay={0.3} />
                <DiffBar name="Hard" value={lc ? lc.hard : "—"} total={lc ? lc.hardTotal : 0} delay={0.45} />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <LcHeatmap data={lc ? lc.calendar : null} isMobile={isMobile} />
              <div style={{ display: "flex", justifyContent: "center", alignItems: "baseline", gap: isMobile ? "1.2rem" : "2.5rem", flexWrap: "wrap", marginTop: "1.4rem" }}>
                <MiniStat value={lc && typeof lc.submissions === "number" ? lc.submissions : "—"} label="Submissions / year" delay={0.1} />
                <div style={{ width: 1, height: 22, background: "var(--rule)" }} />
                <MiniStat value={lc && typeof lc.activeDays === "number" ? lc.activeDays : "—"} label="Active days" delay={0.18} />
                <div style={{ width: 1, height: 22, background: "var(--rule)" }} />
                <MiniStat value={lc && typeof lc.maxStreak === "number" ? lc.maxStreak : "—"} label="Max streak" delay={0.26} />
              </div>
            </motion.div>

            {(lc && (typeof lc.streak === "number" || typeof lc.rating === "number" || typeof lc.acceptance === "number")) && (
              <div style={{ display: "flex", justifyContent: "center", alignItems: "baseline", gap: isMobile ? "1.2rem" : "2.5rem", flexWrap: "wrap", borderTop: "1px solid var(--rule)", paddingTop: "1.4rem" }}>
                {typeof lc.streak === "number" && <MiniStat value={lc.streak} label="Current streak" delay={0.1} />}
                {typeof lc.streak === "number" && (typeof lc.rating === "number" || typeof lc.acceptance === "number") && <div style={{ width: 1, height: 22, background: "var(--rule)" }} />}
                {typeof lc.rating === "number" && <MiniStat value={lc.rating} label="Contest rating" delay={0.18} />}
                {typeof lc.rating === "number" && typeof lc.acceptance === "number" && <div style={{ width: 1, height: 22, background: "var(--rule)" }} />}
                {typeof lc.acceptance === "number" && <MiniStat value={`${Math.round(lc.acceptance)}%`} label="Acceptance" delay={0.26} />}
              </div>
            )}

            {lcFailed && (
              <p style={{ fontFamily: "var(--mono)", fontSize: "0.55rem", letterSpacing: "0.08em", color: "var(--ink3)", lineHeight: 1.6, textAlign: "center" }}>
                Live stats pending — connect your LeetCode data source in the D.leetcode configuration.
              </p>
            )}

            <div style={{ display: "flex", justifyContent: "center" }}>
              <ActivityCTA href={D.leetcode.profile}>Visit LeetCode Profile →</ActivityCTA>
            </div>
          </motion.div>

        </div>
      </div>
    </Card>
  );
}

/* ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═  CREDENTIALS ═ ═ ═  */
function PillFilter({ cats, active, onSelect }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
      <div
        className="no-scrollbar"
        style={{
          display: "flex",
          flexWrap: "wrap",
          background: "rgba(240,236,227,0.02)",
          border: "1px solid rgba(240,236,227,0.08)",
          borderRadius: 50,
          padding: "6px",
          gap: "8px",
          justifyContent: "center",
          maxWidth: "100%",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
        }}>
        {cats.map(c => {
          const isActive = active === c;
          return (
            <button
              key={c}
              onClick={() => onSelect(c)}
              data-cur
              style={{
                background: isActive ? "var(--gold)" : "transparent",
                border: "none",
                fontFamily: "var(--mono)",
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                color: isActive ? "var(--bg)" : "var(--ink2)",
                padding: "14px 28px",
                borderRadius: 40,
                textTransform: "uppercase",
                transition: "all 0.3s cubic-bezier(0.16,1,0.3,1)",
                fontWeight: isActive ? 700 : 400,
                boxShadow: "none",
                whiteSpace: "nowrap",
                flexShrink: 0,
                cursor: "pointer",
              }}
            >
              {c}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Coverflow({ cats, active, onSelect }) {
  const activeIndex = Math.max(0, cats.indexOf(active));
  const N = cats.length;
  const compact = N > 3;
  const spacing = compact ? 74 : 92;
  const btnW = compact ? 92 : 104;
  const btnH = 40;
  const dragMoved = useRef(false);

  const handleDragEnd = (e, info) => {
    const threshold = 40;
    if (info.offset.x < -threshold) onSelect(cats[(activeIndex + 1) % N]);
    else if (info.offset.x > threshold) onSelect(cats[(activeIndex - 1 + N) % N]);
    setTimeout(() => { dragMoved.current = false; }, 80);
  };

  return (
    <div style={{ perspective: 900, perspectiveOrigin: "50% 50%", display: "flex", justifyContent: "center", width: "100%" }}>
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.25}
        onDragStart={() => { dragMoved.current = false; }}
        onDrag={(e, info) => { if (Math.abs(info.offset.x) > 6) dragMoved.current = true; }}
        onDragEnd={handleDragEnd}
        whileTap={{ cursor: "grabbing" }}
        style={{
          position: "relative",
          width: 300,
          height: 64,
          transformStyle: "preserve-3d",
          cursor: "grab",
          outline: "none",
        }}
      >
        {cats.map((c, i) => {
          let offset = i - activeIndex;
          if (offset > N / 2) offset -= N;
          if (offset < -N / 2) offset += N;
          const isActive = offset === 0;
          const hidden = Math.abs(offset) > 2;
          return (
            <motion.button
              key={c}
              onClick={() => { if (!dragMoved.current) onSelect(c); }}
              data-cur
              aria-pressed={isActive}
              tabIndex={hidden ? -1 : 0}
              initial={false}
              animate={{
                x: offset * spacing,
                z: isActive ? 40 : -80,
                rotateY: Math.max(-32, Math.min(32, offset * -26)),
                scale: isActive ? 1.08 : 0.86,
                opacity: hidden ? 0 : isActive ? 1 : 0.55,
              }}
              transition={{ type: "spring", stiffness: 230, damping: 26, mass: 0.9 }}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                marginLeft: -btnW / 2,
                marginTop: -btnH / 2,
                width: btnW,
                height: btnH,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
                zIndex: isActive ? 3 : 1,
                pointerEvents: hidden ? "none" : "auto",
                fontFamily: "var(--mono)",
                fontSize: "0.52rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                fontWeight: isActive ? 700 : 400,
                whiteSpace: "nowrap",
                color: isActive ? "var(--gold)" : "var(--ink3)",
                background: isActive ? "rgba(201,168,76,0.08)" : "rgba(240,236,227,0.02)",
                border: `1px solid ${isActive ? "rgba(201,168,76,0.55)" : "var(--rule)"}`,
                borderRadius: 8,
                boxShadow: isActive ? "0 6px 16px rgba(0,0,0,0.3)" : "0 6px 14px rgba(0,0,0,0.25)",
                cursor: "pointer",
              }}
            >
              {c}
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}

function Credentials() {
  const [activeCat, setActiveCat] = useState("All");
  const [autoOrbit, setAutoOrbit] = useState(true);
  const isMobile = useMobile();

  const cats = ["All", "Courses", "Hackathons"];

  const allCreds = useMemo(() => {
    const courseCerts = D.certs.map(c => ({ ...c, cat: "Courses" }));
    const hackCerts = D.hackathons
      .map(h => ({
        name: h.name,
        org: h.issuer,
        year: h.year,
        desc: h.desc,
        img: h.img || (h.imgs ? h.imgs[0] : null),
        imgs: h.imgs,
        cat: "Hackathons"
      }));
    return [...courseCerts, ...hackCerts];
  }, []);

  const filtered = useMemo(() => {
    if (activeCat === "All") return allCreds;
    return allCreds.filter(c => c.cat === activeCat);
  }, [activeCat, allCreds]);

  return (
    <Card id="credentials" label="Credentials" index={5}>
      <style>{`
        @keyframes credOrbitSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .cred-bar-btn {
          font-synthesis: none;
        }
        .cred-bar-btn:hover {
          opacity: 1 !important;
          transform: none !important;
        }
      `}</style>
      <div style={{ padding: "clamp(2rem,5vw,4rem) clamp(1rem,5vw,4.5rem)", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <SLabel n="06" text="Credentials" />

        {/* UNIFIED CATEGORY FILTER + AESTHETIC AUTO-ORBIT CAPSULE */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: isMobile ? "1.3rem" : "2rem",
          width: "100%",
        }}>
          <div
            className="no-scrollbar"
            style={{
              display: "flex",
              alignItems: "center",
              flexWrap: "nowrap",
              overflowX: "auto",
              background: "rgba(22,20,16,0.72)",
              border: "1px solid rgba(240,236,227,0.09)",
              borderRadius: 999,
              padding: isMobile ? "4px" : "6px",
              gap: isMobile ? "3px" : "6px",
              maxWidth: "100%",
              boxShadow: "0 12px 32px rgba(0,0,0,0.28)",
            }}
          >
            {cats.map((c) => {
              const isActive = activeCat === c;
              return (
                <button
                  key={c}
                  type="button"
                  className="cred-bar-btn"
                  onClick={() => setActiveCat(c)}
                  data-cur
                  style={{
                    background: isActive ? "var(--gold)" : "transparent",
                    border: "none",
                    fontFamily: "var(--mono)",
                    fontSize: isMobile ? "0.55rem" : "0.68rem",
                    letterSpacing: isMobile ? "0.11em" : "0.18em",
                    color: isActive ? "var(--bg)" : "var(--ink2)",
                    padding: isMobile ? "9px 12px" : "11px 24px",
                    borderRadius: 999,
                    textTransform: "uppercase",
                    transition: "background 0.28s ease, color 0.28s ease",
                    fontWeight: isActive ? 500 : 400,
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                    cursor: "pointer",
                  }}
                >
                  {c}
                </button>
              );
            })}

            {/* Subtle architectural divider */}
            <div
              aria-hidden="true"
              style={{
                width: 1,
                height: isMobile ? 18 : 22,
                background: "rgba(240,236,227,0.12)",
                margin: isMobile ? "0 2px" : "0 4px",
                flexShrink: 0,
              }}
            />

            {/* Aesthetic Auto-Orbit Toggle Button */}
            <button
              type="button"
              className="cred-bar-btn"
              aria-pressed={autoOrbit}
              title={autoOrbit ? "Pause automatic 3D orbit" : "Resume automatic 3D orbit"}
              onClick={() => setAutoOrbit((v) => !v)}
              data-cur
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: isMobile ? 6 : 8,
                background: autoOrbit
                  ? "linear-gradient(135deg, rgba(201,168,76,0.14) 0%, rgba(201,168,76,0.05) 100%)"
                  : "rgba(240,236,227,0.02)",
                border: `1px solid ${autoOrbit ? "rgba(201,168,76,0.38)" : "rgba(240,236,227,0.08)"}`,
                fontFamily: "var(--mono)",
                fontSize: isMobile ? "0.55rem" : "0.66rem",
                letterSpacing: isMobile ? "0.11em" : "0.16em",
                color: autoOrbit ? "var(--gold)" : "var(--ink3)",
                padding: isMobile ? "8px 11px" : "10px 18px",
                borderRadius: 999,
                textTransform: "uppercase",
                fontWeight: 400,
                whiteSpace: "nowrap",
                flexShrink: 0,
                cursor: "pointer",
                transition: "all 0.28s ease",
              }}
            >
              <svg
                width={isMobile ? "13" : "15"}
                height={isMobile ? "13" : "15"}
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                style={{
                  flexShrink: 0,
                  display: "block",
                  animation: autoOrbit ? "credOrbitSpin 7s linear infinite" : "none",
                }}
              >
                <ellipse
                  cx="8"
                  cy="8"
                  rx="6.2"
                  ry="3.1"
                  transform="rotate(-24 8 8)"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeOpacity={autoOrbit ? "0.9" : "0.55"}
                />
                <circle
                  cx="8"
                  cy="8"
                  r="1.45"
                  fill="currentColor"
                  fillOpacity={autoOrbit ? "1" : "0.45"}
                />
                {autoOrbit && (
                  <circle cx="13.4" cy="5.6" r="1.15" fill="currentColor" />
                )}
              </svg>
              <span>{isMobile ? "Auto" : "Auto Orbit"}</span>
            </button>
          </div>
        </div>

        <CredentialVault3D
          key={activeCat}
          certs={filtered}
          isMobile={isMobile}
          autoOrbit={autoOrbit}
        />
      </div>
    </Card>
  );
}


/* ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═ ═  CONTACT ═ ═ ═  */
function Contact() {
  const isMobile = useMobile();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const [focus, setFocus] = useState(null);

  const send = async e => {
    e.preventDefault(); setStatus("sending");
    try {
      const r = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: D.ejs.svc, template_id: D.ejs.tpl, user_id: D.ejs.key,
          template_params: { from_name: form.name, from_email: form.email, message: form.message, to_name: "Tulya Jain" }
        }),
      });
      setStatus(r.ok ? "sent" : "error");
      if (r.ok) setForm({ name: "", email: "", message: "" });
    } catch { setStatus("error"); }
  };

  return (
    <Card id="contact" label="Contact" index={6}>
      <div style={{ padding: "clamp(2rem,5vw,4rem) clamp(1.5rem,6vw,5rem)", minHeight: "100vh" }}>
        <SLabel n="07" text="Contact" />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "3rem 4rem", alignItems: "start" }}>
          {/* Left — big text + links */}
          <div>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(3.2rem,8.5vw,7.4rem)", fontWeight: 300, lineHeight: 0.9, letterSpacing: "-0.04em", color: "var(--gold)", marginBottom: "2.2rem" }}>
              Let's <span style={{ color: "var(--ink)" }}>Build.</span>
            </h2>

            <a href={`mailto:${D.email}`} data-cur
              style={{ fontFamily: "var(--mono)", fontSize: "clamp(0.65rem,1.2vw,0.85rem)", letterSpacing: "0.06em", color: "var(--ink2)", textDecoration: "none", borderBottom: "1px solid var(--rule)", paddingBottom: 2, display: "inline-block", marginBottom: "2.5rem", transition: "all 0.25s" }}>
              {D.email}
            </a>

            <div>
              <p style={{ fontFamily: "var(--mono)", fontSize: "0.58rem", letterSpacing: "0.24em", color: "var(--ink3)", textTransform: "uppercase", marginBottom: "1.2rem" }}>Elsewhere</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
                {[...D.socials, { label: "WhatsApp", href: D.whatsapp, icon: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/whatsapp.svg" }].map(s => {
                  const icons = {
                    GitHub: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/github.svg",
                    LinkedIn: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/linkedin.svg",
                    LeetCode: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/leetcode.svg",
                    YouTube: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/youtube.svg",
                    WhatsApp: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/whatsapp.svg"
                  };
                  return (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer" data-cur title={s.label}
                      style={{
                        width: 44, height: 44, borderRadius: "50%", border: "1px solid var(--rule)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        background: "rgba(240,236,227,0.03)", transition: "all 0.3s"
                      }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.background = "rgba(201,168,76,0.08)"; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--rule)"; e.currentTarget.style.background = "rgba(240,236,227,0.03)"; }}>
                      <img src={icons[s.label] || s.icon} alt={s.label}
                        style={{ width: 20, height: 20, filter: "brightness(0) invert(1) sepia(100%) saturate(200%) hue-rotate(10deg) brightness(0.9)" }} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div style={{ paddingLeft: isMobile ? 0 : "3rem", borderLeft: isMobile ? "none" : "1px solid var(--rule)" }}>
            <p style={{ fontFamily: "var(--mono)", fontSize: "0.8rem", fontWeight: 900, letterSpacing: "0.26em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "2rem" }}>
              Send a message
            </p>

            {status === "sent" ? (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: "2.5rem", fontWeight: 300, color: "var(--ink)", lineHeight: 1.1, marginBottom: "0.8rem" }}>
                  Message<br /><em>received.</em>
                </h3>
                <p style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: "1rem", color: "var(--ink2)", fontWeight: 300, marginBottom: "1.5rem" }}>I'll respond within 24 hours.</p>
                <button data-cur onClick={() => setStatus("idle")}
                  style={{ fontFamily: "var(--mono)", fontSize: "0.65rem", letterSpacing: "0.12em", color: "var(--ink3)", background: "none", border: "none", borderBottom: "1px solid var(--rule)", paddingBottom: 1 }}>
                  Send another →
                </button>
              </motion.div>
            ) : (
              <form onSubmit={send} style={{ display: "flex", flexDirection: "column", gap: "1.8rem" }}>
                {[{ k: "name", l: "Name", t: "text", p: "Your name" }, { k: "email", l: "Email", t: "email", p: "your@email.com" }].map(f => (
                  <div key={f.k}>
                    <label style={{ fontFamily: "var(--mono)", fontSize: "0.57rem", letterSpacing: "0.24em", color: focus === f.k ? "var(--gold)" : "var(--ink3)", display: "block", marginBottom: 6, textTransform: "uppercase", transition: "color 0.3s" }}>{f.l}</label>
                    <input type={f.t} value={form[f.k]} placeholder={f.p} required
                      onFocus={() => setFocus(f.k)} onBlur={() => setFocus(null)}
                      onChange={e => setForm(prev => ({ ...prev, [f.k]: e.target.value }))} />
                  </div>
                ))}
                <div>
                  <label style={{ fontFamily: "var(--mono)", fontSize: "0.57rem", letterSpacing: "0.24em", color: focus === "message" ? "var(--gold)" : "var(--ink3)", display: "block", marginBottom: 6, textTransform: "uppercase", transition: "color 0.3s" }}>Message</label>
                  <textarea rows={3} value={form.message} placeholder="What are we building?" required
                    onFocus={() => setFocus("message")} onBlur={() => setFocus(null)}
                    onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))} />
                </div>
                <button type="submit" data-cur disabled={status === "sending"}
                  style={{ display: "inline-flex", alignItems: "center", gap: 12, fontFamily: "var(--sans)", fontSize: "0.72rem", fontWeight: 900, letterSpacing: "0.14em", textTransform: "uppercase", color: status === "sending" ? "var(--ink3)" : "var(--ink)", background: "none", border: "none", transition: "color 0.2s" }}>
                  <span>{status === "sending" ? "Sending..." : "Send message"}</span>
                  <div style={{ height: 1, width: 36, background: "currentColor" }} />
                </button>
                {status === "error" && <p style={{ fontFamily: "var(--mono)", fontSize: "0.62rem", color: "#c0392b", letterSpacing: "0.1em" }}>Failed to send. Try again.</p>}
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Footer inside last card */}
      <div style={{ padding: "2.5rem clamp(1.5rem,6vw,5rem)", borderTop: "1px solid var(--rule)", display: "flex", justifyContent: "center", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <span style={{ fontFamily: "var(--mono)", fontSize: "0.62rem", letterSpacing: "0.2em", color: "var(--ink3)", textTransform: "uppercase" }}>TULYA JAIN © {new Date().getFullYear()} — Built with Passion</span>
      </div>
    </Card>
  );
}


function PageHead() {
  const { pathname } = useLocation();
  const titles = {
    "/": "Tulya Jain — Full Stack Developer",
    "/about": "About — Tulya Jain",
    "/work": "Selected Work — Tulya Jain",
    "/skills": "Tech Stack — Tulya Jain",
    "/hackathons": "Hackathons — Tulya Jain",
    "/activities": "Activities — Tulya Jain",
    "/credentials": "Credentials — Tulya Jain",
    "/contact": "Contact — Tulya Jain"
  };
  const descriptions = {
    "/": "Portfolio of Tulya Jain, a Full Stack Developer from Ahmedabad, India. MERN stack projects, hackathons, certifications, and coding activity on GitHub & LeetCode.",
    "/about": "About Tulya Jain — Computer Engineering student and Full Stack Developer specializing in the MERN stack, responsive web apps, and UI/UX design.",
    "/work": "Selected work by Tulya Jain — full-stack platforms, mobile apps, frontend builds, freelance client work, clones, and UI/UX experiments.",
    "/skills": "Tech stack of Tulya Jain — Next.js, React, Angular, React Native, Expo, Node.js, Express, PostgreSQL, MongoDB, MySQL, Redis, REST APIs, and more.",
    "/hackathons": "Hackathon journey of Tulya Jain — CRAFTATHON, Hack Aarambh, Adivya 2.0, and more innovation challenges.",
    "/activities": "Coding activity of Tulya Jain — GitHub contributions and LeetCode problem solving. A chronicle of building, solving, and persistence.",
    "/credentials": "Credentials of Tulya Jain — course certifications and hackathon certificates.",
    "/contact": "Contact Tulya Jain — Full Stack Developer open to opportunities and collaborations."
  };

  return (
    <Helmet>
      <title>{titles[pathname] || "Tulya Jain"}</title>
      <meta name="description" content={descriptions[pathname] || descriptions["/"]} />
      <meta property="og:title" content={titles[pathname] || "Tulya Jain"} />
      <meta property="og:description" content={descriptions[pathname] || descriptions["/"]} />
      <meta property="og:url" content={`https://tulya-portfolio.vercel.app${pathname === "/" ? "" : pathname}`} />
      <link rel="canonical" href={`https://tulya-portfolio.vercel.app${pathname === "/" ? "" : pathname}`} />
    </Helmet>
  );
}

function RouterSync() {
  const { pathname, key } = useLocation();
  const navigate = useNavigate();
  const scrollPath = useRef(null);
  const lenisRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.12 });
    lenisRef.current = lenis;
    registerLenis(lenis);
    return () => {
      registerLenis(null);
      lenisRef.current = null;
      lenis.destroy();
    };
  }, [reducedMotion]);

  useEffect(() => {
    // A URL update from scrolling must not pull the viewport back to a heading.
    if (scrollPath.current === pathname) {
      scrollPath.current = null;
      return;
    }
    const target = document.getElementById(pathname === "/" ? "home" : pathname.slice(1));
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        duration: 0.95,
        easing: t => 1 - (1 - t) ** 4,
        userData: { navigating: true },
      });
    } else {
      target.scrollIntoView({ behavior: "instant" });
    }
  }, [pathname, key]);

  useEffect(() => {
    const sections = NAVS.map(name => document.getElementById(name.toLowerCase())).filter(Boolean);
    let timer;
    const updatePath = () => {
      timer = null;
      const lenis = lenisRef.current;
      if (lenis?.isScrolling === "smooth" && lenis.userData.navigating) return;
      const section = sections.findLast(el => el.getBoundingClientRect().top <= 160);
      const path = !section || section.id === "home" ? "/" : "/" + section.id;
      if (path !== window.location.pathname) {
        scrollPath.current = path;
        navigate(path, { replace: true });
      }
    };
    const onScroll = () => {
      if (!timer) timer = setTimeout(updatePath, 80);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, [navigate]);

  return null;
}

function SignatureIntro({ onOpenStart, onOpenComplete }) {
  const [finished, setFinished] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [fillOrigin, setFillOrigin] = useState({ x: "50%", y: "50%" });
  const [ringOrigin, setRingOrigin] = useState({ x: 0, y: 0 });

  const btnRef = useRef(null);
  const reducedMotion = useReducedMotion();

  // Magnetic pull springs for View Portfolio button
  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const smoothMagX = useSpring(magX, { stiffness: 220, damping: 18, mass: 0.6 });
  const smoothMagY = useSpring(magY, { stiffness: 220, damping: 18, mass: 0.6 });
  const labelParallaxX = useTransform(smoothMagX, (v) => v * 0.35);
  const labelParallaxY = useTransform(smoothMagY, (v) => v * 0.35);

  // Expanding circular iris portal punched directly through the preloader veil from button coordinates
  const apertureR = useMotionValue(0);
  const originX = useMotionValue(0);
  const originY = useMotionValue(0);

  const maskGradient = useTransform(
    [apertureR, originX, originY],
    ([r, ox, oy]) =>
      r <= 0.5
        ? "none"
        : `radial-gradient(circle at ${ox.toFixed(1)}px ${oy.toFixed(1)}px, transparent ${Math.max(0, r - 28).toFixed(1)}px, #000 ${(r + 28).toFixed(1)}px)`
  );

  const ringDiameter = useTransform(apertureR, (r) => Math.max(0, r * 2));
  const ringOpacity = useTransform(apertureR, [0, 60, 900, 1800], [0, 0.85, 0.45, 0]);

  const updateFillPoint = (e) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    setFillOrigin({
      x: `${(e.clientX - rect.left).toFixed(1)}px`,
      y: `${(e.clientY - rect.top).toFixed(1)}px`,
    });
  };

  const handleBtnMouseEnter = (e) => {
    setHovered(true);
    updateFillPoint(e);
  };

  const handleBtnMouseMove = (e) => {
    if (reducedMotion || isOpening || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = Math.max(-10, Math.min(10, (e.clientX - cx) * 0.22));
    const dy = Math.max(-8, Math.min(8, (e.clientY - cy) * 0.28));
    magX.set(dx);
    magY.set(dy);
  };

  const handleBtnMouseLeave = (e) => {
    setHovered(false);
    updateFillPoint(e);
    magX.set(0);
    magY.set(0);
  };

  const handleEnterClick = (e) => {
    if (isOpening) return;

    let cx = typeof window !== "undefined" ? window.innerWidth / 2 : 500;
    let cy = typeof window !== "undefined" ? window.innerHeight * 0.72 : 500;

    if (btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      cx = e?.clientX && e.clientX > 0 ? e.clientX : rect.left + rect.width / 2;
      cy = e?.clientY && e.clientY > 0 ? e.clientY : rect.top + rect.height / 2;
    }

    if (reducedMotion) {
      onOpenStart?.();
      onOpenComplete?.();
      return;
    }

    originX.set(cx);
    originY.set(cy);
    setRingOrigin({ x: cx, y: cy });
    setIsOpening(true);
    magX.set(0);
    magY.set(0);

    onOpenStart?.();

    const maxR =
      typeof window !== "undefined"
        ? Math.hypot(
            Math.max(cx, window.innerWidth - cx),
            Math.max(cy, window.innerHeight - cy)
          ) * 1.12
        : 1600;

    animate(apertureR, maxR, {
      duration: 0.96,
      ease: [0.76, 0, 0.24, 1],
      onComplete: () => {
        onOpenComplete?.();
      },
    });
  };

  const nameStyle = {
    fontFamily: "var(--signature, 'Segoe Script', 'Brush Script MT', Georgia, serif)",
    fontSize: "min(clamp(4rem, 11vw, 9.5rem), 22svh)",
    fontWeight: 700,
    lineHeight: 1.05,
    display: "block",
    willChange: finished ? "auto" : "clip-path",
  };

  const afterV = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 10001,
        pointerEvents: isOpening ? "none" : "auto",
        overflow: "hidden",
      }}
    >
      <style>{`
        .intro-portal-btn {
          font-synthesis: none;
        }
        .intro-portal-btn:hover {
          opacity: 1 !important;
          transform: none !important;
        }
      `}</style>

      {/* Masked Dark Preloader Veil (punched open radially from the clicked button!) */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          background: "var(--bg)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          WebkitMaskImage: maskGradient,
          maskImage: maskGradient,
        }}
      >
        {/* Vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)",
            pointerEvents: "none",
          }}
        />

        {/* 3D Fly-Through Content Wrapper (zooms forward past camera on click instead of sliding up!) */}
        <motion.div
          animate={
            isOpening
              ? { scale: 1.24, opacity: 0, filter: "blur(8px)" }
              : { scale: 1, opacity: 1, filter: "blur(0px)" }
          }
          transition={{ duration: 0.54, ease: [0.32, 0, 0.67, 0] }}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* NAMES */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", lineHeight: 1 }}>
            {/* TULYA — smooth wipe: left → right */}
            <motion.div
              initial={{ clipPath: "inset(-15% 115% -15% -15%)" }}
              animate={{ clipPath: "inset(-15% -15% -15% -15%)" }}
              transition={{ duration: reducedMotion ? 0 : 2, ease: "easeInOut" }}
              style={{ ...nameStyle, color: "var(--gold)" }}
            >
              Tulya
            </motion.div>

            {/* JAIN — smooth wipe: right → left */}
            <motion.div
              initial={{ clipPath: "inset(-15% -15% -15% 115%)" }}
              animate={{ clipPath: "inset(-15% -15% -15% -15%)" }}
              transition={{
                duration: reducedMotion ? 0 : 2,
                ease: "easeInOut",
                delay: reducedMotion ? 0 : 0.05,
              }}
              onAnimationComplete={() => setFinished(true)}
              style={{ ...nameStyle, color: "var(--ink)", marginTop: "-0.15rem" }}
            >
              Jain
            </motion.div>

            {/* UNDERLINE */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={finished || reducedMotion ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{
                width: "65%",
                height: 1,
                background: "var(--gold)",
                marginTop: "1rem",
                transformOrigin: "left",
              }}
            />
          </div>

          <motion.div
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.2, delayChildren: 0 } },
            }}
            initial="hidden"
            animate={finished || reducedMotion ? "visible" : "hidden"}
            style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
          >
            <motion.p
              variants={afterV}
              style={{
                fontFamily: "var(--mono)",
                fontSize: "0.68rem",
                fontSynthesis: "none",
                letterSpacing: "0.44em",
                color: "var(--ink3)",
                textTransform: "uppercase",
                margin: "2rem 0 2.6rem",
              }}
            >
              Full Stack Developer
            </motion.p>

            {/* Magnetic + Liquid Gold Entry-Fill Button */}
            <motion.div
              variants={afterV}
              style={{
                position: "relative",
                x: smoothMagX,
                y: smoothMagY,
              }}
            >
              {/* Subtle outer breathing halo on hover */}
              <motion.div
                aria-hidden="true"
                animate={
                  hovered && !isOpening
                    ? { opacity: 1, scale: 1.045 }
                    : { opacity: 0, scale: 0.96 }
                }
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  position: "absolute",
                  inset: -6,
                  borderRadius: 999,
                  border: "1px solid rgba(201,168,76,0.28)",
                  pointerEvents: "none",
                }}
              />

              <motion.button
                ref={btnRef}
                type="button"
                className="intro-portal-btn"
                disabled={!finished && !reducedMotion}
                whileTap={{ scale: 0.94 }}
                onClick={handleEnterClick}
                onMouseEnter={handleBtnMouseEnter}
                onMouseMove={handleBtnMouseMove}
                onMouseLeave={handleBtnMouseLeave}
                data-cur
                style={{
                  position: "relative",
                  overflow: "hidden",
                  background: "rgba(240,236,227,0.015)",
                  border: `1px solid ${hovered || isOpening ? "var(--gold)" : "rgba(240,236,227,0.22)"}`,
                  color: hovered || isOpening ? "#0d0c0a" : "var(--ink)",
                  fontFamily: "var(--mono)",
                  fontSize: "0.68rem",
                  fontWeight: 500,
                  letterSpacing: "0.28em",
                  textTransform: "uppercase",
                  padding: "1.05rem 3.2rem",
                  borderRadius: 999,
                  cursor: "pointer",
                  boxShadow: hovered
                    ? "0 10px 32px rgba(201,168,76,0.2)"
                    : "0 4px 18px rgba(0,0,0,0.25)",
                  transition: "color 0.32s ease, border-color 0.32s ease, box-shadow 0.32s ease",
                }}
              >
                {/* Liquid Gold Radial Flood from exact cursor entry/exit point */}
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ scale: hovered || isOpening ? 1 : 0 }}
                  transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    position: "absolute",
                    left: fillOrigin.x,
                    top: fillOrigin.y,
                    width: 380,
                    height: 380,
                    marginLeft: -190,
                    marginTop: -190,
                    borderRadius: "50%",
                    background:
                      "linear-gradient(135deg, #dfc06d 0%, #c9a84c 55%, #b38f36 100%)",
                    pointerEvents: "none",
                    zIndex: 0,
                  }}
                />

                <motion.span
                  style={{
                    position: "relative",
                    zIndex: 1,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    x: labelParallaxX,
                    y: labelParallaxY,
                  }}
                >
                  <span>View Portfolio</span>
                </motion.span>
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Unmasked Luminous Gold Shockwave Ring Riding the Expanding Iris Portal Edge */}
      {isOpening && (
        <>
          <motion.div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: ringOrigin.x,
              top: ringOrigin.y,
              width: ringDiameter,
              height: ringDiameter,
              transform: "translate(-50%, -50%)",
              borderRadius: "50%",
              border: "1px solid rgba(201,168,76,0.7)",
              boxShadow: "0 0 36px rgba(201,168,76,0.22), inset 0 0 24px rgba(201,168,76,0.12)",
              opacity: ringOpacity,
              pointerEvents: "none",
            }}
          />
          <motion.div
            aria-hidden="true"
            initial={{ width: 20, height: 20, opacity: 0.7 }}
            animate={{ width: 520, height: 520, opacity: 0 }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "absolute",
              left: ringOrigin.x,
              top: ringOrigin.y,
              transform: "translate(-50%, -50%)",
              borderRadius: "50%",
              border: "1px solid rgba(201,168,76,0.4)",
              pointerEvents: "none",
            }}
          />
        </>
      )}
    </div>
  );
}

export default function App() {
  const isMobile = useMobile();
  const isBot =
    typeof navigator !== "undefined" &&
    /Lighthouse|Googlebot|Chrome-Lighthouse|PTST|PageSpeed/i.test(navigator.userAgent);
  const [introPhase, setIntroPhase] = useState(isBot ? "done" : "active");

  const reducedMotion = useReducedMotion();
  const heroActive = introPhase !== "active";

  // Lock background scroll while preloader is covering the screen
  useEffect(() => {
    if (introPhase !== "active") return;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    window.scrollTo(0, 0);
    return () => {
      html.style.overflow = prevOverflow;
    };
  }, [introPhase]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="pg" style={{ position: "relative", background: "var(--bg)" }}>
        <style>{G}</style>
        {/* Cursor rendered globally so it shows on the intro screen too */}
        {!isMobile && !reducedMotion && <Cursor />}

        <PageHead />
        {heroActive && <RouterSync />}
        <Nav />
        <FlowContours />
        <main style={{ position: "relative", zIndex: 1 }}>
          <Hero active={heroActive} />
          <About />
          <SkillStrip />
          <Work />
          <Skills />
          <Hackathons />
          <Activities />
          <Credentials />
          <Contact />
        </main>

        {introPhase !== "done" && (
          <SignatureIntro
            onOpenStart={() => setIntroPhase("opening")}
            onOpenComplete={() => setIntroPhase("done")}
          />
        )}
      </div>
    </MotionConfig>
  );
}
