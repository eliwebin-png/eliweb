import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
      console.log("Starting database seed...");

      await prisma.post.deleteMany();
      await prisma.contactSubmission.deleteMany();
      await prisma.enquirySubmission.deleteMany();
      await prisma.footerLink.deleteMany();
      await prisma.siteSettings.deleteMany();
      await prisma.value.deleteMany();
      await prisma.aboutContent.deleteMany();
      await prisma.techTool.deleteMany();
      await prisma.stat.deleteMany();
      await prisma.teamMember.deleteMany();
      await prisma.faq.deleteMany();
      await prisma.testimonial.deleteMany();
      await prisma.caseStudy.deleteMany();
      await prisma.project.deleteMany();
      await prisma.service.deleteMany();
      await prisma.heroContent.deleteMany();
      await prisma.adminUser.deleteMany();

      const hashedPassword = await bcrypt.hash("eliweb@admin2024", 10);

      await prisma.adminUser.create({
            data: {
                  email: "admin@eliweb.in",
                  password: hashedPassword,
            },
      });

      await prisma.heroContent.create({
            data: {
                  "headline": "We Build Software. / We Craft Videos. / We Grow Brands.",
                  "subtitle": "EliWeb.in is your end-to-end digital partner — building powerful software products and growing your brand with data-driven digital marketing.",
                  "cta1Label": "Start Your Project",
                  "cta1Url": "/contact",
                  "cta2Label": "Watch Our Projects",
                  "cta2Url": "/portfolio",
                  "trustPills": [
                        "10+ Projects Delivered",
                        "100% Client Satisfaction",
                        "5★ Rated Agency"
                  ],
                  "tickerItems": [
                        "Software Development",
                        "Digital Marketing",
                        "Website Development",
                        "Brand Building",
                        "SEO , GEO, AEO & Search Visibility",
                        "Paid Ads & Promotion",
                        "Content Strategy",
                        "Graphic Designing",
                        "Android App Development",
                        "iOS App Development",
                        "Website Redesign"
                  ]
            },
      });

      await prisma.service.createMany({
            data: [
                  {
                        "title": "Software Development",
                        "description": "We build powerful, scalable digital products — from stunning websites to full-featured web and mobile apps. Our team works across modern technologies to deliver solutions tailored to your business needs.",
                        "category": "software",
                        "imageUrl": "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80&fm=webp",
                        "tags": [
                              "Web Development",
                              "App Development",
                              "Next.js",
                              "WordPress",
                              "Shopify",
                              "API Integration"
                        ],
                        "items": [
                              "Web Development",
                              "App Development",
                              "Node.js & Next.js",
                              "WordPress & Webflow",
                              "Shopify & eCommerce",
                              "API Integration",
                              "Backend Systems"
                        ],
                        "steps": [
                              "Discovery",
                              "Design",
                              "Develop",
                              "Test",
                              "Launch"
                        ],
                        "ctaLabel": "Start Your Software Project",
                        "order": 0
                  },
                  {
                        "title": "Digital Marketing",
                        "description": "Grow your brand online with data-driven strategies that get real results. We manage your entire digital presence — from social media to search visibility — so you can focus on running your business.",
                        "category": "marketing",
                        "imageUrl": "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80&fm=webp",
                        "tags": [
                              "Social Media",
                              "Brand Building",
                              "Paid Ads",
                              "SEO",
                              "Content Strategy",
                              "Email Marketing"
                        ],
                        "items": [
                              "Social Media Management",
                              "Brand Building",
                              "Online Promotion & Paid Ads",
                              "SEO & Search Visibility",
                              "Content Strategy & Creation",
                              "Email Marketing Campaigns"
                        ],
                        "steps": [
                              "Audit",
                              "Strategy",
                              "Execute",
                              "Optimize",
                              "Report"
                        ],
                        "ctaLabel": "Start Growing Your Brand",
                        "order": 1
                  },
                  {
                        "title": "Cinematic Media & Brand Storytelling",
                        "description": "High-retention commercial video production, brand architecture, and interactive design systems built to turn audiences into evangelists.",
                        "category": "creative",
                        "imageUrl": "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80&fm=webp",
                        "tags": [
                              "Brand Video",
                              "Storytelling",
                              "Commercials"
                        ],
                        "items": [
                              "Commercial Video Production",
                              "Motion Graphics",
                              "Brand Identity"
                        ],
                        "steps": [
                              "Scripting",
                              "Production",
                              "Editing",
                              "Mastering"
                        ],
                        "ctaLabel": "Explore Creative Scope",
                        "order": 2
                  },
                  {
                        "title": "Brand Management & Social Growth",
                        "description": "Daily management of million-follower Instagram and brand pages, with paid promotion creatives and AI-driven workflows built to grow reach and sales.",
                        "category": "Marketing",
                        "imageUrl": "https://www.idfoods.com/files/pages/BRAND-MANAGEMENT-info.jpg",
                        "tags": [
                              "Instagram Growth",
                              "Brand Pages",
                              "Paid Promotions"
                        ],
                        "items": [
                              "Page Management (1M+ followers)",
                              "Paid Promotion",
                              "Post Design",
                              "Static Ad Design",
                              "AI Content & Automation"
                        ],
                        "steps": [
                              "Audit",
                              "Design",
                              "Promote",
                              "Optimize"
                        ],
                        "ctaLabel": "Get a Free Audit →",
                        "order": 3
                  },
                  {
                        "title": "E-Learning & Internships",
                        "description": "Skill-based online courses from eliwebskillsolution.in in graphic design, software development, AI integration and more, followed by a hands-on internship. Trainees who perform well get offered a full-time remote or onsite job.",
                        "category": "Internship",
                        "imageUrl": "https://www.eliweb.in/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fyx07crww%2Fimage%2Fupload%2Ff_auto%2Cq_auto%2FEliWeb_Skill_Solution_Learning_Banner&w=750&q=75",
                        "tags": [
                              "Graphic Design",
                              "Software Development",
                              "AI Integration",
                              "Internship"
                        ],
                        "items": [
                              "Onsite Job Offers",
                              "Remote Job Offers",
                              "Portfolio Building",
                              "Internship Certificate",
                              "Live Projects & Mentorship",
                              "Courses in Design",
                              "Courses in Development & AI"
                        ],
                        "steps": [
                              "Learn",
                              "Intern",
                              "Perform",
                              "Get Hired"
                        ],
                        "ctaLabel": "Eliweb skill solution",
                        "order": 4
                  }
            ],
      });

      await prisma.project.createMany({
            data: [
                  {
                        "name": "Moving & Storage Website",
                        "category": "Website Project",
                        "tags": [
                              "Website",
                              "Small Business",
                              "Responsive Design",
                              "Modern Web Design",
                              "UI/UX Design"
                        ],
                        "description": "Designed and developed a modern, professional, and fully responsive website for MoveAus, an Australian removals and storage company.",
                        "imageUrl": "https://i.pinimg.com/736x/92/90/e1/9290e110eaf4e2e5e24eda311a43ed72.jpg",
                        "featured": false,
                        "homepageTeaser": false,
                        "order": 0
                  },
                  {
                        "name": "SaaS Landing Page",
                        "category": "Web Projects",
                        "tags": [
                              "Web App",
                              "SaaS"
                        ],
                        "description": "Conversion-first SaaS landing page with crisp storytelling and fast load times.",
                        "imageUrl": "https://i.pinimg.com/1200x/a0/a0/7e/a0a07ee03d04c3371714a48f5b226a7e.jpg",
                        "featured": true,
                        "homepageTeaser": true,
                        "order": 1
                  },
                  {
                        "name": "Brand Story Film",
                        "category": "Video Projects",
                        "tags": [
                              "Brand Video",
                              "Story"
                        ],
                        "description": "A cinematic brand film structured for emotion, trust, and audience retention.",
                        "imageUrl": "https://i.pinimg.com/1200x/8f/6e/3e/8f6e3ed0aac3df5ca508ea54a1ad5f39.jpg",
                        "featured": true,
                        "homepageTeaser": true,
                        "order": 2
                  },
                  {
                        "name": "UX/UI Animal Shelter mobile app",
                        "category": "App Projects",
                        "tags": [
                              "UX/UI ",
                              "Animal Shelter mobile app",
                              "Mobile App"
                        ],
                        "description": "A sharp developer portfolio designed around clarity, credibility, and speed.",
                        "imageUrl": "https://i.pinimg.com/1200x/b9/44/ac/b944ac1bf1d2b645e03aab882d24cc28.jpg",
                        "featured": true,
                        "homepageTeaser": true,
                        "order": 3
                  },
                  {
                        "name": "Business Website",
                        "category": "Website project ",
                        "tags": [
                              "eCommerce",
                              "Landing Page Inspiration"
                        ],
                        "description": "Modern Furniture Website UI Design | eCommerce Landing Page Inspiration",
                        "imageUrl": "https://i.pinimg.com/736x/e6/8c/42/e68c42c5a2de16c8388891247d98e103.jpg",
                        "featured": true,
                        "homepageTeaser": true,
                        "order": 4
                  },
                  {
                        "name": "Product Launch Reel",
                        "category": "Video Projects",
                        "tags": [
                              "Instagram Reel",
                              "Launch"
                        ],
                        "description": "High-impact launch cuts optimized for paid social and audience retention.",
                        "imageUrl": "https://cdn.corenexis.com/f/ygFYLNVA.png",
                        "featured": false,
                        "homepageTeaser": false,
                        "order": 5
                  },
                  {
                        "name": "Landing Page UI ",
                        "category": "Web project",
                        "tags": [
                              "Landing Page",
                              "UI/UX"
                        ],
                        "description": "Modern Architectural Landing Page UI | ARCHITEQ Hero Section",
                        "imageUrl": "https://i.pinimg.com/736x/dc/d9/4f/dcd94f15aef9103cdcc8192c1efb7fc6.jpg",
                        "featured": false,
                        "homepageTeaser": false,
                        "order": 6
                  },
                  {
                        "name": "Analytics Dashboard",
                        "category": "Web Projects",
                        "tags": [
                              "E-Commerce",
                              "React"
                        ],
                        "description": "A premium storefront redesigned for faster browsing and stronger conversion.",
                        "imageUrl": "https://i.pinimg.com/1200x/74/8e/bd/748ebd50a2558ca51fc5fa2bbf587132.jpg",
                        "featured": false,
                        "homepageTeaser": false,
                        "order": 7
                  },
                  {
                        "name": "Language learning App UI",
                        "category": "Modern App Design",
                        "tags": [
                              "Learning Management System",
                              "Modern App Design",
                              "UI/UX Design",
                              "Mobile App Design",
                              "iOS App",
                              "EdTech"
                        ],
                        "description": "A modern Japanese language learning mobile app featuring daily lessons, vocabulary practice, speaking exercises, grammar quizzes, progress tracking, and a personalized learning schedule.",
                        "imageUrl": "https://i.pinimg.com/1200x/07/e7/a5/07e7a55a4464f53f66a5e131e0f095c6.jpg",
                        "featured": true,
                        "homepageTeaser": true,
                        "order": 8
                  },
                  {
                        "name": "Restaurant Website",
                        "category": "Web Projects",
                        "tags": [
                              "Business Site",
                              "UI/UX"
                        ],
                        "description": "A warm, polished business site built to drive bookings and local trust.",
                        "imageUrl": "https://i.pinimg.com/736x/b7/49/62/b749626184fff1e21877d282452f83cb.jpg",
                        "featured": false,
                        "homepageTeaser": false,
                        "order": 9
                  },
                  {
                        "name": "Real Estate Website",
                        "category": "Web Project",
                        "tags": [
                              "Real estate Website",
                              "Ui/Ux"
                        ],
                        "description": "Luxury real estate website hero design featuring premium property imagery, elegant typography and a modern layout. Inspiration for property listing websites, real estate agencies and high-end landing pages",
                        "imageUrl": "https://i.pinimg.com/736x/82/ea/62/82ea6202940f240ff736b50709b4d624.jpg",
                        "featured": false,
                        "homepageTeaser": false,
                        "order": 10
                  }
            ],
      });

      await prisma.testimonial.createMany({
            data: [
                  {
                        "quote": "EliWeb.in transformed our landing page — leads doubled in 3 weeks!",
                        "name": "Ravi S.",
                        "role": "Founder",
                        "avatarUrl": "https://i.pravatar.cc/80?img=32",
                        "order": 0
                  },
                  {
                        "quote": "The reel they edited went viral. Insane quality and speed.",
                        "name": "Priya M.",
                        "role": "Content Creator",
                        "avatarUrl": "https://i.pravatar.cc/80?img=44",
                        "order": 1
                  },
                  {
                        "quote": "Professional, fast, and creative. Best agency decision we made.",
                        "name": "Amandeep K.",
                        "role": "E-Commerce Brand Owner",
                        "avatarUrl": "https://i.pravatar.cc/80?img=15",
                        "order": 2
                  }
            ],
      });

      await prisma.faq.createMany({
            data: [
                  {
                        "question": "What services does EliWeb.in offer?",
                        "answer": "We offer end-to-end digital services: web development (React, Next.js, WordPress, Shopify), mobile app development, UI/UX design, SEO, social media marketing, paid advertising, content strategy, and brand building.",
                        "page": "homepage",
                        "order": 0
                  },
                  {
                        "question": "How long does a website take?",
                        "answer": "Most projects ship within 2–6 weeks depending on scope, with a clear timeline confirmed before kickoff.",
                        "page": "contact",
                        "order": 0
                  },
                  {
                        "question": "What's included in your video editing package?",
                        "answer": "Our video editing packages include concept review, rough cut, colour grading, sound design, motion graphics, and platform-optimised exports for Reels, YouTube, and ads — with two revision rounds included.",
                        "page": "contact",
                        "order": 1
                  },
                  {
                        "question": "How much does a website cost?",
                        "answer": "Pricing depends on project scope. We serve startups to enterprises with competitive packages. Book a free call for a custom quote.",
                        "page": "homepage",
                        "order": 1
                  },
                  {
                        "question": "Do you work with international clients?",
                        "answer": "Yes! While based in India, we work with clients across the US, UK, UAE, Australia, and beyond.",
                        "page": "homepage",
                        "order": 2
                  },
                  {
                        "question": "Do you work with international clients?",
                        "answer": "Yes — we are a remote-first team and work with clients across the world.",
                        "page": "contact",
                        "order": 2
                  },
                  {
                        "question": "Can I see samples before starting?",
                        "answer": "Absolutely — see our portfolio for recent web and video work, and request samples relevant to your industry.",
                        "page": "contact",
                        "order": 3
                  },
                  {
                        "question": "How long does a website take to build?",
                        "answer": "Most projects are delivered in 2–6 weeks. We prioritise speed without sacrificing quality.",
                        "page": "homepage",
                        "order": 3
                  },
                  {
                        "question": "What are your payment terms?",
                        "answer": "Typically 50% upfront and 50% on delivery; milestone-based billing is available for larger projects.",
                        "page": "contact",
                        "order": 4
                  }
            ],
      });

      await prisma.teamMember.createMany({
            data: [
                  {
                        "name": "Rachit",
                        "role": "Founder & CEO",
                        "imageUrl": "https://i.pinimg.com/736x/89/cc/3e/89cc3ebc310f73a6e24f3802caf8a7b2.jpg",
                        "order": 0
                  },
                  {
                        "name": "Himanshu",
                        "role": "CBO",
                        "imageUrl": "https://i.pinimg.com/736x/5b/ba/d7/5bbad7a9c58728957824ad9b683a00ab.jpg",
                        "order": 1
                  },
                  {
                        "name": "Swastika",
                        "role": "Creative Lead",
                        "imageUrl": "https://i.pinimg.com/736x/53/6e/a2/536ea2ce7cf42fddc7ada24bcd8f699e.jpg",
                        "order": 2
                  },
                  {
                        "name": "Aman",
                        "role": "Senior SDE",
                        "imageUrl": "https://i.pinimg.com/1200x/33/68/c4/3368c4cf650b851ed3f13b87bc882db9.jpg",
                        "order": 3
                  }
            ],
      });

      await prisma.stat.createMany({
            data: [
                  {
                        "value": "20+",
                        "label": "Projects Delivered",
                        "order": 0
                  },
                  {
                        "value": "20+",
                        "label": "Global Clients",
                        "order": 1
                  },
                  {
                        "value": "3+",
                        "label": "Years Experience",
                        "order": 2
                  },
                  {
                        "value": "100%",
                        "label": "Retention Rate",
                        "order": 3
                  }
            ],
      });

      await prisma.techTool.createMany({
            data: [
                  {
                        "name": "Figma",
                        "logoUrl": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
                        "order": 0
                  },
                  {
                        "name": "Photoshop",
                        "logoUrl": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-original.svg",
                        "order": 1
                  },
                  {
                        "name": "Illustrator",
                        "logoUrl": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg",
                        "order": 2
                  },
                  {
                        "name": "Canva",
                        "logoUrl": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg",
                        "order": 3
                  },
                  {
                        "name": "HTML",
                        "logoUrl": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
                        "order": 4
                  },
                  {
                        "name": "CSS",
                        "logoUrl": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
                        "order": 5
                  },
                  {
                        "name": "JavaScript",
                        "logoUrl": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
                        "order": 6
                  },
                  {
                        "name": "React",
                        "logoUrl": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
                        "order": 7
                  },
                  {
                        "name": "WordPress",
                        "logoUrl": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg",
                        "order": 8
                  },
                  {
                        "name": "After Effects",
                        "logoUrl": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/aftereffects/aftereffects-original.svg",
                        "order": 9
                  },
                  {
                        "name": "claude",
                        "logoUrl": "https://media.licdn.com/dms/image/v2/D4E0BAQFko-zWIZk_pw/company-logo_200_200/B4EZhiRWKvHgAI-/0/1753995371543/claude_logo?e=2147483647&v=beta&t=CVNmFKyWig0Uo78oAr3II6KVLu_o0aXPtnt4S6XgOr8",
                        "order": 10
                  },
                  {
                        "name": "Lovable",
                        "logoUrl": "https://tse4.mm.bing.net/th/id/OIP.olyKsyIGi8ofGs-eVGVBDgHaHa?r=0&pid=Api&h=220&P=0",
                        "order": 11
                  },
                  {
                        "name": "Replit",
                        "logoUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/New_Replit_Logo.svg/1280px-New_Replit_Logo.svg.png",
                        "order": 12
                  },
                  {
                        "name": "Shopify",
                        "logoUrl": "https://tse3.mm.bing.net/th/id/OIP.vTAHYPeLEe8WzfcZyndQugHaEK?r=0&pid=Api&h=220&P=0",
                        "order": 13
                  }
            ],
      });

      await prisma.aboutContent.createMany({
            data: [
                  {
                        "key": "mission",
                        "value": "To empower brands with world-class digital experiences."
                  },
                  {
                        "key": "vision",
                        "value": "To be India's most trusted creative agency for web and video."
                  },
                  {
                        "key": "story_heading",
                        "value": "Born From Passion. Built for Performance."
                  },
                  {
                        "key": "story_body",
                        "value": "EliWeb.in started with a simple belief — that every business, big or small, deserves a powerful digital presence. We're a team of designers, developers, and video editors obsessed with craft, strategy, and results."
                  }
            ],
      });

      await prisma.value.createMany({
            data: [
                  {
                        "icon": "✨",
                        "label": "Passion",
                        "order": 0
                  },
                  {
                        "icon": "🎯",
                        "label": "Precision",
                        "order": 1
                  },
                  {
                        "icon": "⚡",
                        "label": "Speed",
                        "order": 2
                  },
                  {
                        "icon": "🤝",
                        "label": "Transparency",
                        "order": 3
                  }
            ],
      });

      await prisma.siteSettings.createMany({
            data: [
                  {
                        "key": "clients_badge",
                        "value": "Trusted by Leading Organizations"
                  },
                  {
                        "key": "clients_title_prefix",
                        "value": "Our"
                  },
                  {
                        "key": "clients_title_gradient",
                        "value": "Clients"
                  },
                  {
                        "key": "phone",
                        "value": "+91 79 7385 1691"
                  },
                  {
                        "key": "location",
                        "value": "India (Remote-First)"
                  },
                  {
                        "key": "response_time",
                        "value": "Reply within 24 hours"
                  },
                  {
                        "key": "brand_tagline",
                        "value": "We Build. We Edit. We Elevate. Premium websites and cinematic video content for ambitious brands."
                  },
                  {
                        "key": "copyright_year",
                        "value": "2027"
                  },
                  {
                        "key": "hello_email",
                        "value": "eliweb.in@gmail.com"
                  },
                  {
                        "key": "email",
                        "value": "eliweb.in@gmail.com"
                  },
                  {
                        "key": "linkedin_url",
                        "value": "https://www.linkedin.com/company/eliwebin/home/"
                  },
                  {
                        "key": "youtube_url",
                        "value": "https://www.youtube.com/@Eliweb-in"
                  },
                  {
                        "key": "whatsapp_url",
                        "value": "https://wa.me/917973851691"
                  },
                  {
                        "key": "instagram_handle",
                        "value": "@eliweb.in on Instagram"
                  },
                  {
                        "key": "instagram_title",
                        "value": "Stories, Reels & Studio Craft"
                  },
                  {
                        "key": "instagram_url",
                        "value": "https://www.instagram.com/eliweb.in/"
                  },
                  {
                        "key": "instagram_posts",
                        "value": "[{\"url\":\"https://www.instagram.com/reel/DffpRfnTzkB/\",\"imageUrl\":\"/uploads/insta-DffpRfnTzkB.webp\",\"videoUrl\":\"\",\"tag\":\"App\",\"duration\":\"0:20\",\"caption\":\"We Turn Ideas Into Apps - EliWeb Reel\"},{\"url\":\"https://www.instagram.com/reel/DfdtOFfhDC8/?cplk=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==\",\"imageUrl\":\"/uploads/insta-DfdtOFfhDC8.webp\",\"videoUrl\":\"\",\"tag\":\"Website\",\"duration\":\"0:19\",\"caption\":\"Cold Call Client Acquisition Strategy\"},{\"url\":\"https://www.instagram.com/reel/Dfi2NkSSEkb/\",\"imageUrl\":\"/uploads/insta-Dfi2NkSSEkb.webp\",\"videoUrl\":\"\",\"tag\":\"Social Media\",\"duration\":\"0:26\",\"caption\":\"Agency Growth & Sales Tips\"}]"
                  },
                  {
                        "key": "client_partners",
                        "value": "[{\"id\":\"7\",\"name\":\"Gidhaur Central School\",\"logoUrl\":\"https://gcs-dusky.vercel.app/images/gidhaur-logo.png\",\"website\":\"https://gcs-dusky.vercel.app/\"},{\"id\":\"8\",\"name\":\"Gaharwar Global\",\"logoUrl\":\"https://gglobal-beta.vercel.app/logo.png\",\"website\":\"https://gglobal-beta.vercel.app/#home\"},{\"id\":\"6\",\"name\":\"Shaktisudha Gorgonnut\",\"logoUrl\":\"/clients/shaktisudha.webp\",\"website\":\"\"},{\"id\":\"1795641116707\",\"name\":\"Seed to Success Startup\",\"logoUrl\":\"https://scontent.fixc1-8.fna.fbcdn.net/v/t39.30808-6/921117793_122094485283565574_4808493006771476978_n.jpg?stp=dst-jpg_tt6&cstp=mx1254x1254&ctp=s1254x1254&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=0MEpN5F4R-wQ7kNvwHn8Iaj&_nc_oc=Adp_ncurAjOtImc7iR8FpHDWUwo6Vj3auy3xAfBydpcNkLxGYMYllo_WZfasWZxGfdI&_nc_zt=23&_nc_ht=scontent.fixc1-8.fna&_nc_gid=A0asGVmCYWEs1nsAEqmhfQ&_nc_ss=7b3a8&oh=00_AQW3aN5HoKmjftmcpRC34BJJ_9NGZjMgomIsl_1uVHNzYQ&oe=6B1B98AD\",\"website\":\"https://www.instagram.com/seedsuccessstartup/\"},{\"id\":\"1795641221774\",\"name\":\"India brief\",\"logoUrl\":\"https://instagram.fixc1-10.fna.fbcdn.net/v/t51.82787-19/926873512_17867350410692734_4270414496658303523_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=104&_nc_map=urlgen_bucketless&ig_cache_key=GKj3Pjd_iE6yQno-ACMq-_xbj0M7bmNDAQAB1501500j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=Hp0VNITyg3AQ7kNvwHqTcNn&_nc_oc=AdoYcEwxr52YgJaS575TTV8Mk_93gMuXG2NYEvNDDZHQj_gJxF4r9KVTGAQJZyFKx3M&_nc_zt=24&_nc_ht=instagram.fixc1-10.fna&_nc_gid=UYxmcDIgMMqMW9L6o2AuqA&_nc_ss=7b7a8&_nc_ct=FQQ1Ciw8FQIVAgAAAA&oh=00_AQWM6Yz5qWqWSS8n7OejxhlZ8PDYguA87zUHHGPyK7P7rg&oe=6B1BA54F\",\"website\":\"https://www.instagram.com/indiabrief.24hrss/\"},{\"id\":\"1795641277838\",\"name\":\"Bharat Law Maker\",\"logoUrl\":\"https://scontent.fixc1-6.fna.fbcdn.net/v/t39.30808-6/932874655_122096544333568443_287764831770801930_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1080&ctp=s1080x1080&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=N2nRRQO5MhwQ7kNvwEGouUK&_nc_oc=AdrvFq_WunN7Og06WHwrcl_SbV8P70uEcSVGPwsCfgx8P0tVmCTBITYZ7yTSLdP6BaM&_nc_zt=23&_nc_ht=scontent.fixc1-6.fna&_nc_gid=5hnJINfI2X8wlMJqQh-Lkw&_nc_ss=7b3a8&oh=00_AQW_6p3cJ_HAK-HKxM8aoTSqGQpEAdE_zaNqonwiEJuNVA&oe=6B1BA9EC\",\"website\":\"https://www.instagram.com/bharat.lawmaker/\"}]"
                  },
                  {
                        "key": "og_image",
                        "value": "/og-image.webp"
                  }
            ],
      });

      await prisma.footerLink.createMany({
            data: [
                  {
                        "column": "company",
                        "label": "About",
                        "url": "#approach",
                        "order": 0
                  },
                  {
                        "column": "services",
                        "label": "Website Development",
                        "url": "#services",
                        "order": 0
                  },
                  {
                        "column": "company",
                        "label": "Portfolio",
                        "url": "#portfolio",
                        "order": 1
                  },
                  {
                        "column": "services",
                        "label": "Video & Motion Editing",
                        "url": "#services",
                        "order": 1
                  },
                  {
                        "column": "company",
                        "label": "Contact",
                        "url": "#contact",
                        "order": 2
                  },
                  {
                        "column": "services",
                        "label": "UI/UX Design & Brand",
                        "url": "#services",
                        "order": 2
                  }
            ],
      });

      await prisma.post.createMany({
            data: [
                  {
                        "slug": "architecting-for-speed",
                        "title": "Architecting for Speed: How Next.js App Router & Serverless Postgres Power Modern Applications",
                        "excerpt": "A comprehensive exploration of streaming SSR, server components, and connection pooler optimization for sub-100ms global response times.",
                        "content": "Modern web architecture requires uncompromising performance. When latency rises, user engagement drops and conversion rates plummet.\n\nAt EliWeb, we optimize every layer of the technology stack: from Next.js server components streaming HTML directly from the edge, to Neon Serverless PostgreSQL instances with pooled transaction caching.\n\nBy decoupling data hydration from client-side bundle execution, applications render within single-digit milliseconds globally. Combined with intelligent revalidation and automated static fallbacks, your platform stays resilient even during multi-region traffic spikes.\n\nKey architectural takeaways:\n1. Stream server components to eliminate client-side JavaScript waterfalls.\n2. Utilize connection pooling at the edge to prevent database saturation.\n3. Cache warm data paths with automated background revalidation (ISR).",
                        "coverImageUrl": "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80&fm=webp",
                        "published": true
                  },
                  {
                        "slug": "editorial-web-design",
                        "title": "Editorial Web Design: Moving Beyond Generic Framework Templates in 2026",
                        "excerpt": "Why leading tech enterprises are abandoning cookie-cutter CSS kits in favor of custom design systems with bespoke typography and atmospheric lighting.",
                        "content": "Every brand wants to stand out, yet most commercial websites today look identical. Generic CSS component kits have democratized web development at the cost of brand identity.\n\nEditorial web design reclaims individuality. By pairing bespoke serif typography with atmospheric background gradients and fluid layouts, digital atelier experiences create memorable impressions that elevate customer perception and establish market authority.\n\nBespoke typography combined with deliberate whitespace communicates quality far more effectively than standardized template blocks.",
                        "coverImageUrl": "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80&fm=webp",
                        "published": true
                  },
                  {
                        "slug": "psychology-of-video-conversion",
                        "title": "The Psychology of Video Conversion: Crafting Cinematic Brand Stories that Drive Pipeline",
                        "excerpt": "How 4K high-definition video production combined with narrative pacing converts curious visitors into long-term enterprise clients.",
                        "content": "Visual storytelling is the most potent conversion medium available today. A compelling 60-second video conveys technical architecture, executive ethos, and customer trust faster than pages of technical documentation.\n\nBy structuring high-retention video arcs around problem identification, structural resolution, and measurable outcomes, brand videos become self-sustaining acquisition engines across organic search and paid campaigns.\n\nWhen viewers see the craftsmanship behind your digital platform through cinematic video, confidence converts directly into enterprise revenue.",
                        "coverImageUrl": "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80&fm=webp",
                        "published": true
                  },
                  {
                        "slug": "is-ai-good-or-bad-for-software-development",
                        "title": "Is AI Good or Bad for Software Development? The Truth Behind AI-Powered Coding",
                        "excerpt": "AI is transforming software development by making coding faster, improving productivity, and simplifying complex tasks. But does it make developers better, or does it create new challenges? Explore the advantages, disadvantages, and future impact of AI in software development.",
                        "content": "Is AI Good or Bad for Software Development?\n\nArtificial Intelligence (AI) is changing the way software is designed, developed, tested, and maintained. From generating code and fixing bugs to building complete applications, AI-powered tools are becoming an important part of modern software development.\n\nTools like ChatGPT, GitHub Copilot, Cursor, and other AI coding assistants are helping developers complete tasks faster and explore new possibilities.\n\nBut an important question remains: Is AI actually good for software development, or is it making developers too dependent on technology?\n\nThe answer is not simply good or bad. AI offers significant advantages, but it also introduces challenges that developers and businesses need to understand.\n\nHow AI Is Changing Software Development\n\nTraditionally, software development required developers to write code manually, research solutions, debug errors, and spend considerable time testing applications.\n\nAI is changing this process by assisting developers at different stages of development.\n\nToday, AI can help with:\n\nGenerating code from simple text instructions.\n\nFinding and fixing programming errors.\n\nWriting test cases and documentation.\n\nExplaining complex code and programming concepts.\n\nSuggesting better coding approaches.\n\nAutomating repetitive development tasks.\n\nHelping developers build prototypes faster.\n\nThis doesn't mean AI has replaced software developers. Instead, it has introduced a new way of working.\n\nAdvantages of AI in Software Development\n\n1. Faster Development Process\n\nOne of the biggest advantages of AI is speed.\n\nDevelopers can use AI tools to generate boilerplate code, create components, write API functions, and handle repetitive tasks. This allows them to spend more time on important parts of a project, such as architecture, functionality, and user experience.\n\nTasks that previously required hours of manual work can sometimes be completed in minutes with AI assistance.\n\n2. Improved Productivity\n\nAI coding assistants can act like an additional team member.\n\nThey can suggest code improvements, explain unfamiliar functions, generate documentation, and help developers understand existing codebases.\n\nThis is particularly useful when working with unfamiliar technologies or learning a new programming language.\n\n3. Easier Learning for Beginners\n\nAI has made programming more accessible to beginners.\n\nSomeone learning JavaScript, Python, React, or Node.js can ask AI to explain concepts, provide examples, and identify mistakes in their code.\n\nInstead of spending hours searching through different tutorials, beginners can receive explanations based on their specific questions.\n\nHowever, understanding the code is still essential. Copying AI-generated solutions without learning how they work can create problems later.\n\n4. Faster Debugging and Problem Solving\n\nDebugging is an important but sometimes time-consuming part of software development.\n\nAI can analyze error messages, review code, identify potential problems, and suggest possible solutions.\n\nAlthough developers still need to verify the suggested fixes, AI can significantly reduce the time spent investigating common errors.\n\n5. Reduced Development Costs\n\nFor startups and small businesses, development costs can be a major challenge.\n\nAI tools can help development teams work more efficiently, reduce repetitive tasks, and build prototypes with fewer resources.\n\nThis can make software development more accessible to businesses with limited budgets.\n\nDisadvantages of AI in Software Development\n\nDespite its benefits, AI also comes with certain risks.\n\n1. Developers May Become Too Dependent on AI\n\nOne of the biggest concerns is overdependence.\n\nSome developers rely heavily on AI to write code without understanding the underlying logic.\n\nThis can become a serious problem when the generated code fails, produces unexpected results, or needs to be modified.\n\nA developer should understand programming fundamentals rather than depending entirely on AI-generated solutions.\n\n2. AI Can Generate Incorrect Code\n\nAI is not perfect.\n\nIt can generate code that looks correct but contains logical errors, security vulnerabilities, outdated methods, or inefficient implementations.\n\nIf developers blindly trust AI-generated code, these mistakes can reach production applications.\n\nEvery AI-generated solution should be reviewed, tested, and validated before being used in a real project.\n\n3. Security and Privacy Concerns\n\nDevelopers sometimes work with confidential business information, API keys, database credentials, and proprietary source code.\n\nSharing sensitive information with AI tools without understanding their privacy policies and organizational rules can create security risks.\n\nBusinesses need clear guidelines about how developers can safely use AI tools.\n\n4. Reduced Problem-Solving Skills\n\nProgramming is not just about writing code. It also involves logical thinking, understanding problems, and developing solutions.\n\nIf beginners use AI for every programming challenge, they may miss opportunities to develop these important skills.\n\nAI should support learning, not replace the thinking process.\n\n5. Job Market Uncertainty\n\nAI is changing the demand for certain software development tasks.\n\nSome repetitive coding activities are becoming easier to automate, while expectations for developers are evolving.\n\nHowever, software development involves much more than writing code. System architecture, business understanding, security, collaboration, decision-making, and maintaining complex applications still require strong human involvement.\n\nDevelopers who continuously learn and adapt will be better positioned for this changing industry.\n\nAI vs Human Developers: Who Is Better?\n\nAI and human developers have different strengths.\n\nAI\n\nHuman Developers\n\nGenerates code quickly\n\nUnderstand business requirements\n\nAutomates repetitive tasks\n\nMake architectural decisions\n\nSuggests debugging solutions\n\nValidate complex solutions\n\nExplains programming concepts\n\nApply real-world experience\n\nHelps build prototypes\n\nTake responsibility for the final product\n\nThe strongest approach is not choosing one over the other.\n\nIt is combining AI's speed with human creativity, experience, and decision-making.\n\nWill AI Replace Software Developers?\n\nThis is one of the most common questions in the technology industry.\n\nAI is becoming increasingly capable of generating applications, writing functions, and automating development workflows. However, building reliable software requires more than generating code.\n\nDevelopers must understand what users actually need, choose the right technologies, design scalable systems, protect sensitive data, and ensure that everything works together.\n\nAI can assist with these responsibilities, but human judgment remains important.\n\nInstead of focusing only on whether AI will replace developers, developers should focus on learning how to work effectively with AI.\n\nHow Developers Should Use AI the Right Way\n\nTo get the maximum benefit from AI without becoming dependent on it, developers should follow a balanced approach:\n\nUnderstand before implementing: Never use generated code without understanding what it does.\n\nUse AI for repetitive tasks: Let AI handle boilerplate code, documentation, and routine development work.\n\nReview every solution: Check generated code for errors, performance issues, and security risks.\n\nKeep improving programming fundamentals: Continue learning data structures, algorithms, databases, APIs, and system design.\n\nUse AI as a learning partner: Ask AI to explain concepts and guide you through problems instead of simply asking for complete solutions.\n\nTake responsibility: The developer remains responsible for the quality, security, and reliability of the final software.\n\nThe Future of AI in Software Development\n\nThe future of software development will likely involve even closer collaboration between developers and AI systems.\n\nAI agents, automated testing, intelligent code assistants, and AI-powered development environments are already changing how teams approach software projects.\n\nDevelopers may spend less time writing repetitive code and more time defining requirements, designing systems, reviewing solutions, and solving complex problems.\n\nThe ability to understand technology and use AI effectively will become an increasingly valuable skill.\n\nFinal Thoughts: Is AI Good or Bad for Software Development?\n\nAI is neither completely good nor completely bad for software development. Its impact depends on how developers and businesses choose to use it.\n\nWhen used correctly, AI can improve productivity, simplify complex tasks, reduce development time, and make programming more accessible.\n\nWhen used carelessly, it can introduce security risks, incorrect code, overdependence, and gaps in technical knowledge.\n\nAI will not make good software developers unnecessary. But developers who know how to use AI effectively may have an advantage over those who refuse to adapt.\n\nThe real future of software development is not AI versus developers. It is AI working alongside developers to build better, faster, and more reliable software.",
                        "coverImageUrl": "https://res.cloudinary.com/yx07crww/image/upload/f_webp,q_auto/AI__Good_or_Bad_",
                        "published": true
                  },
                  {
                        "slug": "eliweb-skill-solution",
                        "title": "Learn the Technology of Tomorrow, Today – Welcome to EliWeb Skill Solution",
                        "excerpt": "## Empowering the Next Generation with Modern Technology and Digital Skills\n\nTechnology is evolving faster than ever. Artificial Intelligence, Machine Learning, Web Development, Cloud Computing, Cybersecurity, and Automation are transforming the way businesses operate and people work. In this rapidly changing digital world, learning modern technologies is no longer just an option — it is a necessity.",
                        "content": "\n\nAt **EliWeb**, we believe that everyone deserves access to quality technology education and the opportunity to build a successful future in the digital industry. That's why we created **[EliWeb Skill Solution](https://eliwebskillsolution.in/)**, a learning platform designed to help students, beginners, professionals, and aspiring developers learn modern technologies through practical, industry-relevant education.\n\nOur mission is simple: Make modern technology easier to understand, accessible to everyone, and practical enough to use in the real world.\n\n## What Do We Teach at EliWeb Skill Solution?\n\nWe focus on the latest technologies and in-demand digital skills that are shaping the future of the IT industry.\n\n### 1. Artificial Intelligence (AI) & Machine Learning\n\nArtificial Intelligence is changing almost every industry. We help learners understand how intelligent systems work and how they can build AI-powered solutions.\n\nTopics include:\n- Artificial Intelligence (AI)\n- Generative AI\n- Machine Learning (ML)\n- Deep Learning\n- Natural Language Processing (NLP)\n- Large Language Models (LLMs)\n- AI Agents and Agentic AI\n- Prompt Engineering\n- AI Automation\n- Computer Vision\n- AI-powered Chatbots\n- Retrieval-Augmented Generation (RAG)\n\n### 2. Web Development & Full-Stack Development\n\nWeb development remains one of the most valuable skills in the digital economy. We teach learners how to build modern, responsive, scalable websites and web applications.\n\nTopics include:\n- HTML5, CSS3 and JavaScript\n- TypeScript\n- React.js\n- Next.js\n- Vue.js and Angular\n- Node.js and Express.js\n- Python and Django\n- PHP and Laravel\n- REST APIs and GraphQL\n- Tailwind CSS and Bootstrap\n- Full-Stack Development\n- Progressive Web Applications (PWA)\n\n### 3. Mobile App Development\n\nMobile applications are an essential part of modern business and everyday life. We introduce learners to technologies used to create powerful Android and iOS applications.\n\nTopics include:\n- React Native\n- Flutter\n- Android Development\n- iOS Development\n- Kotlin\n- Swift\n- Expo\n- Cross-Platform App Development\n- Mobile App APIs\n- Firebase Integration\n\n### 4. Cloud Computing & DevOps\n\nCloud technology enables businesses to build, deploy, and scale applications efficiently. Our learning areas introduce learners to modern infrastructure and deployment practices.\n\nTopics include:\n- Amazon Web Services (AWS)\n- Microsoft Azure\n- Google Cloud Platform (GCP)\n- Docker\n- Kubernetes\n- CI/CD Pipelines\n- Git and GitHub\n- Linux\n- Infrastructure as Code\n- Serverless Computing\n- Cloud Deployment\n- DevOps Automation\n\n### 5. Cybersecurity & Ethical Hacking\n\nAs digital platforms grow, protecting data and systems becomes increasingly important. We cover foundational and advanced concepts in digital security.\n\nTopics include:\n- Cybersecurity Fundamentals\n- Ethical Hacking\n- Network Security\n- Web Application Security\n- Information Security\n- Penetration Testing\n- Cryptography\n- Security Operations\n- OWASP Top 10\n- Data Protection\n\n### 6. Data Science, Analytics & Big Data\n\nData is one of the most valuable resources for modern businesses. Learn how to collect, process, analyze, and interpret data to make better decisions.\n\nTopics include:\n- Python for Data Science\n- Data Analytics\n- Data Visualization\n- SQL and Database Management\n- Power BI\n- Tableau\n- NumPy and Pandas\n- Statistics\n- Big Data Technologies\n- Apache Spark\n- Data Engineering\n\n### 7. Blockchain & Web3 Technologies\n\nDecentralized technologies are creating new opportunities in finance, digital ownership, and software development.\n\nTopics include:\n- Blockchain Fundamentals\n- Web3 Development\n- Smart Contracts\n- Solidity\n- Ethereum\n- Decentralized Applications (dApps)\n- Cryptocurrency Fundamentals\n- NFTs\n- DeFi Concepts\n- Distributed Ledger Technology\n\n### 8. Modern Software Development & Programming\n\nStrong programming fundamentals help learners adapt to new technologies and solve real-world problems.\n\nTopics include:\n- Python\n- Java\n- C and C++\n- C#\n- JavaScript\n- TypeScript\n- Data Structures and Algorithms\n- Object-Oriented Programming\n- Software Engineering\n- API Development\n- Database Design\n- System Design\n- Software Testing and Automation\n\n### 9. UI/UX Design & Creative Technologies\n\nBuilding successful digital products requires more than just coding. Great design creates meaningful user experiences.\n\nTopics include:\n- UI/UX Design\n- Figma\n- Adobe Photoshop\n- Adobe Illustrator\n- Responsive Web Design\n- Wireframing and Prototyping\n- Design Systems\n- User Research\n- Motion Graphics\n- Video Editing\n- 3D Design Fundamentals\n\n### 10. Digital Marketing & Business Technology\n\nTechnology and marketing work together to help businesses grow. We also focus on modern digital marketing tools and strategies.\n\nTopics include:\n- Search Engine Optimization (SEO)\n- Social Media Marketing\n- Google Ads\n- Meta Ads\n- Content Marketing\n- Email Marketing\n- Marketing Automation\n- Google Analytics\n- Conversion Rate Optimization\n- AI-powered Marketing\n- E-commerce Technologies\n\n## Why Choose EliWeb Skill Solution?\n\nAt EliWeb, we understand that simply learning a programming language or watching tutorials is not enough. The real goal is to develop skills that can be applied in practical situations.\n\nOur approach focuses on:\n\n**Industry-Relevant Learning:** Explore technologies and tools that are actively shaping the IT industry.\n\n**Practical Knowledge:** Understand concepts through examples, exercises, and real-world applications.\n\n**Beginner-Friendly Education:** Start learning even if you have no previous technical experience.\n\n**Future-Focused Skills:** Stay updated with emerging technologies and changing industry requirements.\n\n**Career-Oriented Development:** Build technical knowledge that can support your journey toward becoming a developer, designer, data analyst, AI engineer, or technology professional.\n\n## Technology Is the Future. Start Building Yours Today.\n\nThe future belongs to people who continuously learn, adapt, and innovate. Whether you want to become a full-stack developer, explore Artificial Intelligence, build mobile applications, understand cloud computing, or start your journey in cybersecurity, the right knowledge can open new opportunities.\n\nAt **EliWeb**, we are committed to making modern technology education accessible through **EliWeb Skill Solution**.\n\nWe don't just want people to learn technology. We want them to understand it, experiment with it, build with it, and use it to solve real-world problems.\n\n**Learn. Build. Innovate. Grow.**\n\nVisit us today: https://eliwebskillsolution.in/\n\n**EliWeb – Building Digital Skills for a Smarter Future.**",
                        "coverImageUrl": "https://res.cloudinary.com/yx07crww/image/upload/f_webp,q_auto/EliWeb_Skill_Solution_Learning_Banner",
                        "published": true
                  },
                  {
                        "slug": "core-web-vitals-complete-guide-2024",
                        "title": "Core Web Vitals: The Complete Guide to Improving Website Performance (2027)",
                        "excerpt": "A fast website is more than just a good-looking website.\n It creates a better user experience, keeps visitors engaged, improves accessibility, and supports your search engine optimization (SEO) efforts. Google's Core Web Vitals help website owners understand how well their websites perform from a real user's perspective.",
                        "content": "Whether you own a business website, an eCommerce store, or a personal portfolio, understanding Core Web Vitals can help you build a faster, smoother, and more reliable online presence.\n\nIn this complete guide, we'll explain what Core Web Vitals are, why they matter, how to measure them, and the practical steps you can take to improve your website performance.\n\n## What Are Core Web Vitals?\n\nCore Web Vitals are a set of performance metrics introduced by Google to measure the overall user experience of a website.\n\nThey focus on three important aspects:\n\n- **Loading Performance:** How quickly the main content appears.\n- **Interactivity:** How quickly a website responds when users interact with it.\n- **Visual Stability:** How stable the website layout remains while loading.\n\nGoogle currently uses three primary Core Web Vitals metrics: Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS).\n\n## 1. Largest Contentful Paint (LCP)\n\nLargest Contentful Paint measures how long it takes for the largest visible content element on a webpage to load.\n\nThis element is usually a large image, video, banner, or heading.\n\nFor example, when someone visits your business website, they expect the main banner and important information to appear quickly. If the page takes too long to display its main content, visitors may leave before exploring your services.\n\n**Google's recommended LCP scores:**\n\n- Good: 2.5 seconds or less.\n- Needs Improvement: Between 2.5 and 4 seconds.\n- Poor: More than 4 seconds.\n\n### How to Improve LCP\n\nHere are some practical ways to improve your website's loading performance:\n\n- Compress large images without compromising quality.\n- Use modern image formats such as WebP or AVIF.\n- Choose reliable and fast web hosting.\n- Use a Content Delivery Network (CDN).\n- Reduce unnecessary CSS and JavaScript.\n- Optimize server response time.\n- Preload important resources, especially the main banner image when appropriate.\n\n**Tip:** Your website's most important visual content should load as quickly as possible, especially on mobile devices.\n\n## 2. Interaction to Next Paint (INP)\n\nInteraction to Next Paint measures how quickly a webpage responds visually to user interactions, including clicks, taps, and keyboard inputs.\n\nImagine a visitor clicking the Contact Us button on your website. If nothing happens immediately, the visitor may think the website is broken.\n\nA responsive website makes every interaction feel smooth and natural.\n\n**Google's recommended INP scores:**\n\n- Good: 200 milliseconds or less.\n- Needs Improvement: Between 200 and 500 milliseconds.\n- Poor: More than 500 milliseconds.\n\n### How to Improve INP\n\nYou can improve website responsiveness through these techniques:\n\n- Reduce unnecessary JavaScript execution.\n- Break long JavaScript tasks into smaller tasks.\n- Avoid excessive third-party scripts.\n- Optimize event handlers.\n- Reduce unnecessary React component re-renders.\n- Use code splitting and lazy loading where appropriate.\n- Keep animations and interactive elements lightweight.\n\n**Tip:** Focus on making important website interactions, such as navigation, form submissions, search, and buttons, respond without noticeable delays.\n\n## 3. Cumulative Layout Shift (CLS)\n\nCumulative Layout Shift measures unexpected movement of website elements while a page is loading.\n\nHave you ever tried clicking a button, only for an advertisement or image to suddenly appear and move the entire page?\n\nThat's an example of poor visual stability.\n\nA website with a good CLS score provides a consistent browsing experience without unexpected layout changes.\n\n**Google's recommended CLS scores:**\n\n- Good: 0.1 or less.\n- Needs Improvement: Between 0.1 and 0.25.\n- Poor: More than 0.25.\n\n### How to Improve CLS\n\nFollow these practices to maintain a stable website layout:\n\n- Specify width and height for images and videos.\n- Reserve space for advertisements and embedded content.\n- Avoid inserting new content above existing content.\n- Use appropriate font-loading strategies.\n- Avoid animations that trigger unnecessary layout changes.\n- Design responsive layouts that work across different screen sizes.\n\n**Tip:** Always plan the space required by images, banners, fonts, and other dynamic elements before they appear.\n\n## Why Are Core Web Vitals Important for SEO?\n\nWebsite performance plays an important role in creating a positive user experience.\n\nGoogle considers Core Web Vitals as part of its broader page experience signals. However, having excellent Core Web Vitals scores does not guarantee higher search rankings. Relevant, useful, high-quality content remains essential.\n\nHere are some reasons why website performance matters:\n\n**1. Better User Experience**\n\nVisitors are more likely to enjoy browsing a website that loads quickly and responds smoothly.\n\n**2. Improved Mobile Experience**\n\nA large percentage of website traffic comes from smartphones. Optimizing performance helps create a smoother experience for mobile users.\n\n**3. Reduced Frustration**\n\nSlow-loading pages, unresponsive buttons, and unexpected layout shifts can discourage visitors from exploring your website.\n\n**4. Better Conversion Opportunities**\n\nA smooth browsing experience makes it easier for potential customers to explore services, submit enquiries, and complete purchases.\n\n**5. Supports SEO Efforts**\n\nGood Core Web Vitals contribute to Google's page experience signals and can support your overall SEO strategy.\n\n## Best Tools to Measure Core Web Vitals\n\nYou don't have to guess whether your website is performing well. Several free tools can help you identify performance issues and understand what needs improvement.\n\n### 1. Google PageSpeed Insights\n\nOne of the most useful tools for checking website performance.\n\nIt provides mobile and desktop performance reports, Core Web Vitals data, and suggestions for improvement.\n\nWebsite: https://pagespeed.web.dev/\n\n### 2. Google Search Console\n\nGoogle Search Console includes a Core Web Vitals report based on real-world user experience data.\n\nIt helps identify groups of URLs that need performance improvements.\n\nWebsite: https://search.google.com/search-console/\n\n### 3. Lighthouse\n\nLighthouse is an open-source auditing tool available through Chrome DevTools. It helps developers evaluate performance, accessibility, SEO, and other website quality factors.\n\n### 4. Chrome User Experience Report (CrUX)\n\nCrUX provides real-user experience data collected from Chrome users. It helps developers understand how websites perform under real browsing conditions.\n\n## Core Web Vitals Optimization Checklist\n\nBefore launching your website or publishing major updates, use this checklist:\n\n- [ ] Compress and optimize website images.\n- [ ] Use modern image formats such as WebP.\n- [ ] Minimize unnecessary JavaScript and CSS.\n- [ ] Improve server response time.\n- [ ] Implement browser caching.\n- [ ] Use a reliable hosting provider.\n- [ ] Optimize mobile responsiveness.\n- [ ] Specify image and video dimensions.\n- [ ] Reduce unnecessary third-party scripts.\n- [ ] Test website performance using PageSpeed Insights.\n- [ ] Monitor Core Web Vitals through Google Search Console.\n\n## Common Core Web Vitals Mistakes to Avoid\n\nEven professionally designed websites can have performance issues. Some common mistakes include:\n\n- Uploading oversized images.\n- Using too many plugins and third-party scripts.\n- Adding unnecessary animations.\n- Ignoring mobile performance.\n- Loading excessive JavaScript on every page.\n- Choosing slow or unreliable hosting.\n- Not testing performance after website updates.\n\nAvoiding these mistakes can make a noticeable difference in your website's overall performance.\n\n## Final Thoughts: Build a Faster Website with EliWeb.in\n\nYour website is often the first impression potential customers have of your business. A visually attractive website is important, but speed, responsiveness, and stability are equally essential.\n\nCore Web Vitals provide a practical way to understand your website's performance and identify areas that need improvement.\n\nAt **EliWeb.in**, we believe that a successful website should combine modern design, smooth functionality, mobile responsiveness, and optimized performance.\n\nWhether you need a brand-new business website, an eCommerce store, or improvements to your existing website, our goal is to help you establish a stronger digital presence.\n\n**Ready to improve your website?**\n\nVisit https://www.eliweb.in/ and let's build a website that looks great, performs smoothly, and helps your business grow.\n\n---\n\n**Frequently Asked Questions (FAQs)**\n\n**1. What are the three Core Web Vitals?**\n\nThe three Core Web Vitals are Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS). They measure loading performance, responsiveness, and visual stability.\n\n**2. What is a good Core Web Vitals score?**\n\nA good result means an LCP of 2.5 seconds or less, an INP of 200 milliseconds or less, and a CLS score of 0.1 or less.\n\n**3. Do Core Web Vitals affect Google rankings?**\n\nYes. Core Web Vitals are part of Google's page experience signals. However, good scores alone do not guarantee higher rankings.\n\n**4. How can I check my website's Core Web Vitals?**\n\nYou can use Google PageSpeed Insights and Google Search Console to measure performance and identify issues.\n\n**5. Are Core Web Vitals important for mobile websites?**\n\nAbsolutely. Google evaluates Core Web Vitals separately for mobile and desktop experiences, making mobile optimization particularly important.\n\n**6. Can WordPress websites achieve good Core Web Vitals scores?**\n\nYes. WordPress websites can achieve good scores with optimized themes, lightweight plugins, image compression, caching, and reliable hosting.\n\n**7. How often should I check Core Web Vitals?**\n\nMonitor performance regularly, especially after major design changes, plugin updates, new features, or website migrations.",
                        "coverImageUrl": "https://i.pinimg.com/736x/db/18/8b/db188bfcf3ca1424f9568ed3c93d6292.jpg",
                        "published": true
                  },
                  {
                        "slug": "designing-for-accessibility-more-than-a-checkbox",
                        "title": "Designing for Accessibility: Why It’s More Than Just a Checkbox",
                        "excerpt": "A beautiful website is important, but is it accessible to everyone?\n\nImagine visiting a website where you cannot read the text because of poor color contrast, navigate the menu without a mouse, or understand an image because it has no alternative text. For many people, these are everyday challenges when browsing the internet.",
                        "content": "Website accessibility is not simply about adding a few features or checking a box during development. It is about creating digital experiences that everyone can use, regardless of their abilities, devices, or individual needs.\n\nIn this guide, we'll explore what web accessibility means, why it matters, the essential principles of accessible website design, and how businesses can create more inclusive digital experiences.\n\n## What Is Website Accessibility?\n\nWebsite accessibility refers to designing and developing websites that can be used by people with different abilities, including people with visual, hearing, physical, speech, and cognitive disabilities.\n\nAn accessible website allows users to interact with content through different methods, such as:\n\n- Screen readers that convert text into speech.\n- Keyboard navigation instead of mouse interaction.\n- Screen magnification for users with low vision.\n- Captions and transcripts for audio and video content.\n- Voice recognition and other assistive technologies.\n\nThe goal is simple: make information and website functionality available to as many people as possible.\n\n## Why Is Website Accessibility Important?\n\nAccessibility benefits more than just people with disabilities. It improves the overall usability and experience of a website for everyone.\n\nHere are some important reasons why businesses should prioritize accessible website design.\n\n### 1. Creates an Inclusive User Experience\n\nEvery visitor should have the opportunity to explore your website, understand your services, and interact with your business.\n\nAccessible design removes unnecessary barriers and makes your digital presence more welcoming.\n\n### 2. Improves Website Usability\n\nFeatures such as clear navigation, readable typography, descriptive buttons, and properly structured content make websites easier to use for everyone.\n\nEven users without disabilities benefit from these improvements.\n\n### 3. Supports SEO Performance\n\nMany accessibility practices also support search engine optimization.\n\nFor example:\n- Descriptive image alt text helps search engines understand image content.\n- Proper heading structures organize information.\n- Meaningful link text provides context.\n- Clear page titles improve content understanding.\n\nAccessibility does not guarantee higher Google rankings, but it supports better content structure and usability.\n\n### 4. Reaches a Wider Audience\n\nAn accessible website helps businesses connect with more potential customers.\n\nWhen people can comfortably navigate your website and understand your services, they have a better opportunity to become customers.\n\n### 5. Supports Accessibility Standards\n\nFollowing recognized accessibility guidelines helps businesses identify and reduce barriers in their digital products.\n\nThe Web Content Accessibility Guidelines (WCAG) provide an internationally recognized framework for making websites more accessible.\n\n## Understanding the Four Principles of WCAG\n\nThe Web Content Accessibility Guidelines (WCAG) are based on four fundamental principles, commonly known as POUR.\n\n### 1. Perceivable\n\nWebsite information should be presented in ways users can perceive.\n\nFor example:\n- Add descriptive alt text to meaningful images.\n- Provide captions for videos.\n- Maintain sufficient text and background contrast.\n- Avoid using color as the only way to communicate information.\n- Make text readable and scalable.\n\nA user who cannot see an image should still be able to understand its purpose through an appropriate text alternative.\n\n### 2. Operable\n\nWebsite functionality should be accessible through different interaction methods.\n\nFor example:\n- Ensure menus and buttons work with a keyboard.\n- Provide visible keyboard focus indicators.\n- Avoid keyboard traps.\n- Give users enough time to complete tasks.\n- Provide alternatives to complicated gestures.\n\nA visitor should be able to navigate your entire website using the Tab, Enter, Space, and arrow keys wherever appropriate.\n\n### 3. Understandable\n\nWebsite content and functionality should be easy to understand.\n\nFor example:\n- Use simple and clear language.\n- Create descriptive headings.\n- Provide clear instructions for forms.\n- Display helpful error messages.\n- Maintain consistent navigation across pages.\n\nUsers should not have to guess what a button does or how to complete a form.\n\n### 4. Robust\n\nWebsite content should work reliably with different browsers, devices, and assistive technologies.\n\nFor example:\n- Use semantic HTML elements.\n- Implement accessible form controls.\n- Provide meaningful names and roles for interactive elements.\n- Test compatibility with screen readers.\n- Avoid unnecessary or incorrect ARIA attributes.\n\nFollowing these principles creates a stronger foundation for accessible website development.\n\n## 8 Essential Accessibility Practices Every Website Should Follow\n\nAccessibility should be considered during the design and development process, not added as an afterthought.\n\nHere are eight important practices to implement.\n\n### 1. Use Proper Color Contrast\n\nText should be easy to read against its background.\n\nFor WCAG 2.2 Level AA, the recommended minimum contrast ratios are:\n- Normal text: 4.5:1.\n- Large text: 3:1.\n\nAvoid combinations such as light grey text on a white background.\n\n### 2. Add Meaningful Image Alt Text\n\nImages often communicate important information, but screen readers cannot automatically understand their visual meaning.\n\nUse descriptive alternative text for meaningful images.\n\nFor example:\n\nPoor alt text: `image123.jpg`\n\nBetter alt text: `A team collaborating around a table in an office.`\n\nDecorative images should generally have empty alt text so assistive technologies can ignore them.\n\n### 3. Make Your Website Keyboard-Friendly\n\nNot everyone uses a mouse to browse the internet.\n\nEnsure users can:\n- Navigate links and buttons using the keyboard.\n- Open and close menus.\n- Complete forms.\n- Access interactive elements.\n- Clearly identify the currently focused element.\n\nNever remove keyboard focus indicators without providing a visible alternative.\n\n### 4. Use Clear and Readable Typography\n\nTypography directly affects how easily users consume information.\n\nFollow these practices:\n- Choose readable fonts.\n- Maintain appropriate font sizes.\n- Use sufficient line spacing.\n- Avoid unnecessarily long paragraphs.\n- Allow users to resize text without breaking the layout.\n\nGood typography makes content more comfortable to read across different devices.\n\n### 5. Design Accessible Forms\n\nForms are essential for contact enquiries, registrations, bookings, and online purchases.\n\nMake them easier to use by:\n- Providing clear labels for every input.\n- Identifying required fields.\n- Displaying understandable validation errors.\n- Avoiding placeholder-only labels.\n- Explaining how users can correct mistakes.\n\nAn accessible form helps more visitors successfully complete important actions.\n\n### 6. Provide Captions and Transcripts\n\nVideos and audio content should not depend entirely on sound.\n\nProvide synchronized captions for prerecorded videos and transcripts where appropriate.\n\nThis supports people who are deaf or hard of hearing and also helps visitors watching videos in noisy or quiet environments.\n\n### 7. Create Accessible Navigation\n\nWebsite navigation should be predictable and consistent.\n\nUse descriptive menu labels, logical page structures, and clear navigation patterns.\n\nAvoid hiding important information behind complicated interactions that only work with a mouse.\n\n### 8. Make Websites Mobile Accessible\n\nResponsive design and accessibility should work together.\n\nMake sure:\n- Content adapts to different screen sizes.\n- Buttons have sufficiently large interaction areas.\n- Text remains readable without excessive zooming.\n- Horizontal scrolling is avoided where it is not necessary.\n- Interactive elements do not overlap.\n\nA mobile-friendly website should also be accessible to users with different abilities.\n\n## Best Tools to Test Website Accessibility\n\nYou don't have to identify every accessibility issue manually. Several tools can help developers and designers evaluate their websites.\n\n**1. WAVE Accessibility Tool**\n\nWAVE identifies accessibility issues such as missing alternative text, contrast problems, and structural errors.\n\nWebsite: https://wave.webaim.org/\n\n**2. Google Lighthouse**\n\nLighthouse includes an accessibility audit that helps identify common accessibility problems.\n\nIt is available through Chrome DevTools.\n\n**3. axe DevTools**\n\naxe DevTools helps developers identify accessibility issues during website development and testing.\n\nWebsite: https://www.deque.com/axe/devtools/\n\n**4. WebAIM Contrast Checker**\n\nThis tool helps designers check whether text and background colors",
                        "coverImageUrl": "https://i.pinimg.com/736x/54/02/52/540252c2f5c173fc848ffff75af6b29d.jpg",
                        "published": true
                  }
            ],
      });

      console.log("Seed completed successfully.");
}

main()
      .catch((error) => {
            console.error(error);
            process.exit(1);
      })
      .finally(async () => {
            await prisma.$disconnect();
      });
