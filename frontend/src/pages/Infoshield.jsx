import { useState } from "react";
import { FaShieldAlt, FaVideo, FaGraduationCap, FaLink, FaExternalLinkAlt, FaCheckCircle, FaSearch, FaInfoCircle, FaTimesCircle } from "react-icons/fa";

export default function Infoshield() {
    const [activeTab, setActiveTab] = useState("video");
    const [activeModule, setActiveModule] = useState(null);
    const [safeLinkCategory, setSafeLinkCategory] = useState("All");
    const [searchUrl, setSearchUrl] = useState("");
    const [urlResult, setUrlResult] = useState(null);

    const [gatewaySearch, setGatewaySearch] = useState("");

    const safelinkCategories = ["All", "Education & Exams", "Government Jobs", "Scholarships", "Welfare & Government Schemes", "Health & Public Alerts", "Legal & Complaint Portals", "Financial & Tax Services"];

    const safelinks = [
        // --- EDUCATION & EXAMS ---
        // School Education Boards
        {
            name: "CBSE (Central Board of Secondary Education)",
            description: "Official portal for curriculum, results, and board exam updates.",
            url: "https://www.cbse.gov.in",
            category: "Education & Exams",
            subCategory: "School Education Boards",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "CISCE (ICSE/ISC)",
            description: "Council for the Indian School Certificate Examinations portal.",
            url: "https://cisce.org",
            category: "Education & Exams",
            subCategory: "School Education Boards",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "NIOS (National Institute of Open Schooling)",
            description: "Official portal for open and distance schooling in India.",
            url: "https://nios.ac.in",
            category: "Education & Exams",
            subCategory: "School Education Boards",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "NCERT Official Portal",
            description: "Resource for school textbooks, educational research, and training.",
            url: "https://ncert.nic.in",
            category: "Education & Exams",
            subCategory: "School Education Boards",
            verified: true,
            lastVerification: "Feb 2026"
        },

        // Higher Education & Universities
        {
            name: "UGC (University Grants Commission)",
            description: "Main body for maintaining standards of university education in India.",
            url: "https://www.ugc.gov.in",
            category: "Education & Exams",
            subCategory: "Higher Education & Universities",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "AICTE",
            description: "All India Council for Technical Education official portal.",
            url: "https://aicte-india.org",
            category: "Education & Exams",
            subCategory: "Higher Education & Universities",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "NAAC",
            description: "National Assessment and Accreditation Council portal.",
            url: "https://naac.gov.in",
            category: "Education & Exams",
            subCategory: "Higher Education & Universities",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "NIRF Rankings",
            description: "National Institutional Ranking Framework for higher education institutes.",
            url: "https://nirfindia.org",
            category: "Education & Exams",
            subCategory: "Higher Education & Universities",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "IGNOU Official Website",
            description: "Portal for Indira Gandhi National Open University distance learning.",
            url: "https://ignou.ac.in",
            category: "Education & Exams",
            subCategory: "Higher Education & Universities",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "SWAYAM Portal",
            description: "Free online courses and certification from India's best instructors.",
            url: "https://swayam.gov.in",
            category: "Education & Exams",
            subCategory: "Higher Education & Universities",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "National Digital Library",
            description: "Educational repository for all academic levels and subjects.",
            url: "https://ndl.iitkgp.ac.in",
            category: "Education & Exams",
            subCategory: "Higher Education & Universities",
            verified: true,
            lastVerification: "Feb 2026"
        },

        // National Level Exams
        {
            name: "UPSC Official Portal",
            description: "Central agency for recruiting Civil Servants and Defense personnel.",
            url: "https://upsc.gov.in",
            category: "Education & Exams",
            subCategory: "National Level Exams",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "SSC Portal",
            description: "Staff Selection Commission official recruitment and results portal.",
            url: "https://ssc.nic.in",
            category: "Education & Exams",
            subCategory: "National Level Exams",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "NTA (JEE, NEET, CUET)",
            description: "Official agency for conducting national level entrance exams.",
            url: "https://nta.ac.in",
            category: "Education & Exams",
            subCategory: "National Level Exams",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "GATE Official Portal",
            description: "Graduate Aptitude Test in Engineering gateway.",
            url: "https://gate.iitk.ac.in",
            category: "Education & Exams",
            subCategory: "National Level Exams",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "CAT (Common Admission Test)",
            description: "Official gateway for IIM and major management school admissions.",
            url: "https://iimcat.ac.in",
            category: "Education & Exams",
            subCategory: "National Level Exams",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "CLAT (Common Law Admission)",
            description: "Consortium of National Law Universities official entrance portal.",
            url: "https://consortiumofnlus.ac.in",
            category: "Education & Exams",
            subCategory: "National Level Exams",
            verified: true,
            lastVerification: "Feb 2026"
        },

        // State PSC
        {
            name: "TNPSC Official Portal",
            description: "Tamil Nadu Public Service Commission official state portal.",
            url: "https://tnpsc.gov.in",
            category: "Education & Exams",
            subCategory: "State Public Service Commissions",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "APPSC Official Portal",
            description: "Andhra Pradesh Public Service Commission official state portal.",
            url: "https://psc.ap.gov.in",
            category: "Education & Exams",
            subCategory: "State Public Service Commissions",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "KPSC Official Portal",
            description: "Karnataka Public Service Commission official state portal.",
            url: "https://kpsc.kar.nic.in",
            category: "Education & Exams",
            subCategory: "State Public Service Commissions",
            verified: true,
            lastVerification: "Feb 2026"
        },

        // Results & Verification
        {
            name: "DigiLocker",
            description: "Access marksheets, certificates, and academic records digitally.",
            url: "https://digilocker.gov.in",
            category: "Education & Exams",
            subCategory: "Results & Verification Portals",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "Academic Bank of Credits (ABC)",
            description: "Digital storehouse of credit database for higher education students.",
            url: "https://abc.gov.in",
            category: "Education & Exams",
            subCategory: "Results & Verification Portals",
            verified: true,
            lastVerification: "Feb 2026"
        },

        // Skill & Certification
        {
            name: "Skill India Portal",
            description: "National skill development mission official flagship portal.",
            url: "https://skillindia.gov.in",
            category: "Education & Exams",
            subCategory: "Skill & Certification Portals",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "NSDC (Skill Development)",
            description: "National Skill Development Corporation official website.",
            url: "https://nsdcindia.org",
            category: "Education & Exams",
            subCategory: "Skill & Certification Portals",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "Apprenticeship India",
            description: "Official portal for apprenticeship opportunities and certifications.",
            url: "https://apprenticeshipindia.gov.in",
            category: "Education & Exams",
            subCategory: "Skill & Certification Portals",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "NPTEL Online Courses",
            description: "Online courses and certificates from IITs and IISc.",
            url: "https://nptel.ac.in",
            category: "Education & Exams",
            subCategory: "Skill & Certification Portals",
            verified: true,
            lastVerification: "Feb 2026"
        },

        // --- GOVERNMENT JOBS ---
        {
            name: "Employment News",
            description: "Official weekly journal providing information about job vacancies.",
            url: "https://employmentnews.gov.in",
            category: "Government Jobs",
            subCategory: "Recruitment Journals",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "Staff Selection Commission (SSC)",
            description: "Official portal for recruitment to central government ministries.",
            url: "https://ssc.nic.in",
            category: "Government Jobs",
            subCategory: "National Recruitment",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "Railway Recruitment",
            description: "Official portal for Indian Railways career opportunities and RRB.",
            url: "https://indianrailways.gov.in",
            category: "Government Jobs",
            subCategory: "National Recruitment",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "IBPS",
            description: "Institute of Banking Personnel Selection for public sector bank jobs.",
            url: "https://ibps.in",
            category: "Government Jobs",
            subCategory: "Banking Jobs",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "SBI Careers",
            description: "Official recruitment portal for State Bank of India positions.",
            url: "https://sbi.co.in/web/careers",
            category: "Government Jobs",
            subCategory: "Banking Jobs",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "DRDO Careers",
            description: "Career opportunities at the Defence Research and Development Organisation.",
            url: "https://drdo.gov.in",
            category: "Government Jobs",
            subCategory: "Technical & Science",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "ISRO Careers",
            description: "Official job portal for the Indian Space Research Organisation.",
            url: "https://isro.gov.in",
            category: "Government Jobs",
            subCategory: "Technical & Science",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "Indian Army Recruitment",
            description: "Official portal for joining the Indian Army as an officer or soldier.",
            url: "https://joinindianarmy.nic.in",
            category: "Government Jobs",
            subCategory: "Defence Services",
            verified: true,
            lastVerification: "Feb 2026"
        },

        // --- SCHOLARSHIPS ---
        {
            name: "National Scholarship Portal",
            description: "Official government portal for all central and state scholarships.",
            url: "https://scholarships.gov.in",
            category: "Scholarships",
            subCategory: "Central Portals",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "AICTE Scholarship Schemes",
            description: "Official schemes for technical education students across India.",
            url: "https://aicte-india.org/schemes",
            category: "Scholarships",
            subCategory: "Technical Scholarships",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "Ministry of Minority Affairs",
            description: "Scholarship schemes for students from minority communities.",
            url: "https://www.minorityaffairs.gov.in",
            category: "Scholarships",
            subCategory: "Departmental Scholarships",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "PM Scholarship (KSB)",
            description: "Kendriya Sainik Board portal for PMSS for wards of Ex-Servicemen.",
            url: "https://ksb.gov.in",
            category: "Scholarships",
            subCategory: "Defence Scholarships",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "UGC Scholarships",
            description: "Fellowships and scholarships provided by University Grants Commission.",
            url: "https://ugc.gov.in",
            category: "Scholarships",
            subCategory: "Higher Education",
            verified: true,
            lastVerification: "Feb 2026"
        },

        // --- WELFARE & SCHEMES ---
        {
            name: "National Portal of India",
            description: "The single window access to information and services of the Government.",
            url: "https://india.gov.in",
            category: "Welfare & Government Schemes",
            subCategory: "Official Portals",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "MyGov Portal",
            description: "Citizen engagement platform for governance and policy making.",
            url: "https://mygov.in",
            category: "Welfare & Government Schemes",
            subCategory: "Citizen Portals",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "PM India Official",
            description: "Information about the Prime Minister's Office and national initiatives.",
            url: "https://pmindia.gov.in",
            category: "Welfare & Government Schemes",
            subCategory: "Leader Portals",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "PM Kisan Samman Nidhi",
            description: "Income support scheme for small and marginal farmers.",
            url: "https://pmkisan.gov.in",
            category: "Welfare & Government Schemes",
            subCategory: "Agriculture Welfare",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "Ayushman Bharat (PMJAY)",
            description: "Official portal for the National Health Protection Scheme.",
            url: "https://pmjay.gov.in",
            category: "Welfare & Government Schemes",
            subCategory: "Health Welfare",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "NSAP Official Portal",
            description: "National Social Assistance Programme for old age, widow, and disability pension.",
            url: "https://nsap.nic.in",
            category: "Welfare & Government Schemes",
            subCategory: "Social Security",
            verified: true,
            lastVerification: "Feb 2026"
        },

        // --- HEALTH & PUBLIC ALERTS ---
        {
            name: "Ministry of Health (MoHFW)",
            description: "Apex body for health sector policy and medical alerts.",
            url: "https://mohfw.gov.in",
            category: "Health & Public Alerts",
            subCategory: "Official Portals",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "ICMR Official",
            description: "Indian Council of Medical Research - biomedical research and guidelines.",
            url: "https://icmr.gov.in",
            category: "Health & Public Alerts",
            subCategory: "Research & Data",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "CoWIN Portal",
            description: "Official portal for COVID-19 vaccination registration and certificates.",
            url: "https://cowin.gov.in",
            category: "Health & Public Alerts",
            subCategory: "Public Services",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "NDMA Official",
            description: "National Disaster Management Authority for alerts and guidelines.",
            url: "https://ndma.gov.in",
            category: "Health & Public Alerts",
            subCategory: "Public Alerts",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "WHO India",
            description: "World Health Organization's official country office for India.",
            url: "https://who.int/india",
            category: "Health & Public Alerts",
            subCategory: "International Partners",
            verified: true,
            lastVerification: "Feb 2026"
        },

        // --- LEGAL & COMPLAINT PORTALS ---
        {
            name: "Cyber Crime Reporting",
            description: "Official portal to report online financial frauds and cyber crimes.",
            url: "https://cybercrime.gov.in",
            category: "Legal & Complaint Portals",
            subCategory: "Cyber Security",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "National Consumer Helpline",
            description: "Redressal portal for consumer grievances and complaints.",
            url: "https://consumerhelpline.gov.in",
            category: "Legal & Complaint Portals",
            subCategory: "Consumer Rights",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "RTI Online Portal",
            description: "Official portal to file Right to Information applications.",
            url: "https://rtionline.gov.in",
            category: "Legal & Complaint Portals",
            subCategory: "Information Rights",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "NALSA Official",
            description: "National Legal Services Authority for free legal aid and Lok Adalats.",
            url: "https://nalsa.gov.in",
            category: "Legal & Complaint Portals",
            subCategory: "Legal Aid",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "eCourts Services",
            description: "Tracking case status, court orders, and judgments online.",
            url: "https://ecourts.gov.in",
            category: "Legal & Complaint Portals",
            subCategory: "Judiciary Services",
            verified: true,
            lastVerification: "Feb 2026"
        },

        // --- FINANCIAL & TAX SERVICES ---
        {
            name: "Reserve Bank of India (RBI)",
            description: "India's central bank portal for financial policies and alerts.",
            url: "https://rbi.org.in",
            category: "Financial & Tax Services",
            subCategory: "Banking Regulator",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "SEBI Official",
            description: "Market regulator for securities and commodity investment.",
            url: "https://sebi.gov.in",
            category: "Financial & Tax Services",
            subCategory: "Market Regulator",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "Income Tax Department",
            description: "E-filing of tax returns, refunds, and PAN services.",
            url: "https://incometax.gov.in",
            category: "Financial & Tax Services",
            subCategory: "Taxation",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "GST Portal Official",
            description: "Official portal for Goods and Services Tax compliance.",
            url: "https://gst.gov.in",
            category: "Financial & Tax Services",
            subCategory: "Taxation",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "EPFO Portal",
            description: "Employees' Provident Fund portal for PF balance and withdrawals.",
            url: "https://epfindia.gov.in",
            category: "Financial & Tax Services",
            subCategory: "Social Security",
            verified: true,
            lastVerification: "Feb 2026"
        },
        {
            name: "MCA (Min. of Corporate Affairs)",
            description: "Official portal for company registration and corporate compliance.",
            url: "https://mca.gov.in",
            category: "Financial & Tax Services",
            subCategory: "Business Services",
            verified: true,
            lastVerification: "Feb 2026"
        }
    ];

    const checkUrlAuthenticity = () => {
        if (!searchUrl) return;

        try {
            let domain = searchUrl.toLowerCase();
            if (domain.includes("://")) {
                domain = domain.split("://")[1];
            }
            domain = domain.split("/")[0];

            const officialSuffixes = [".gov.in", ".nic.in", ".ac.in", ".edu.in", ".gov", ".mil.in"];
            const isOfficial = officialSuffixes.some(suffix => domain.endsWith(suffix));

            if (isOfficial) {
                setUrlResult({
                    status: "safe",
                    message: "Official Indian Government or Institutional Domain recognized.",
                    domain: domain
                });
            } else {
                setUrlResult({
                    status: "warning",
                    message: "Non-official domain detected. Please verify before sharing sensitive data.",
                    domain: domain
                });
            }
        } catch (e) {
            setUrlResult({
                status: "error",
                message: "Please enter a valid URL.",
                domain: searchUrl
            });
        }
    };

    const videos = [
        {
            id: 1,
            title: "How Fake News Spreads",
            description: "Understanding the viral nature of misinformation and how to stop it.",
            url: "https://www.youtube.com/embed/cSKGa_7XJkg",
        },
        {
            id: 2,
            title: "Media Literacy 101",
            description: "Critical thinking skills for the digital age: How to analyze media messages.",
            url: "https://www.youtube.com/embed/AD7N-1Mj-DU",
        },
        {
            id: 3,
            title: "Check Yourself with Lateral Reading",
            description: "Crash Course: Learn the superpower of lateral reading to verify information.",
            url: "https://www.youtube.com/embed/GoQG6Tin-1E",
        },
        {
            id: 4,
            title: "How Filter Bubbles Isolate You",
            description: "TED-Ed: How algorithms isolate you from opposing viewpoints.",
            url: "https://www.youtube.com/embed/pT-k1kDIRnw",
        },
        {
            id: 5,
            title: "This Is Not Morgan Freeman",
            description: "Deep Fake: A startling demonstration of how realistic deepfakes have become.",
            url: "https://www.youtube.com/embed/oxXpB9pSETo",
        },
        {
            id: 6,
            title: "The Facts about Fact Checking",
            description: "Essential tools and techniques for verifying online information.",
            url: "https://www.youtube.com/embed/EZsaA0w_0z0",
        }
    ];

    const learningModules = [
        {
            title: "Clickbait Tactics",
            icon: "🎣",
            content: "Sensationalist headlines designed to get clicks at the expense of accuracy.",
            details: [
                "**What is Clickbait?**",
                "Clickbait represents a genre of web content that is universally disparaged but incredibly effective. Its primary goal is not to inform, but to attract attention and encourage visitors to click on a link to a particular web page.",
                "**The Curiosity Gap:**",
                "This is the core psychological trick. George Loewenstein's information gap theory suggests that when we feel a gap between what we know and what we want to know, it produces a feeling of deprivation. Clickbait promises to relieve that deprivation.",
                "**Deceptive Patterns:**",
                "• **The Teaser:** 'You won't believe what happens next...' implies a payout that rarely exists.",
                "• **Forward Referencing:** Referring to an element in the story without naming it ('This one weird trick').",
                "• **Hyperbolic Claims:** Using extreme adjectives like 'Mind-blowing', 'Life-changing', or 'Shattering'.",
                "• **Piggybacking:** Mentioning a celebrity or trending topic that has nothing to do with the actual content.",
                "**Visual Clickbait:**",
                "• **Red Arrows/Circles:** Pointing at random background details to suggest something hidden.",
                "• **Sexualized Thumbnails:** Using unrelated provocative imagery to grab attention.",
                "• **Morphing:** Photoshopping features to look grotesque or impossible.",
                "**The Economic Incentive:**",
                "Publishers are paid by the impression (CPM). More clicks = more money. Quality is irrelevant to this business model.",
                "**Defense Mechanism:**",
                "**Betteridge's Law:** Any headline that ends in a question mark can be answered by the word no.",
                "**The Hover Test:** Hover over the link to see the actual URL. If it looks like 'viral-nova-buzz.xyz', stay away."
            ],
            category: "Analysis",
            color: "from-slate-600/20 to-slate-800/20",
            border: "border-slate-500/30"
        },
        {
            title: "Emotional Manipulation",
            icon: "😢",
            content: "Content designed to trigger intense emotions to bypass critical thinking.",
            details: [
                "**The Amygdala Hijack:**",
                "When you are highly emotional (angry, scared, or ecstatic), your prefrontal cortex—the part of the brain responsible for logic and reasoning—effectively shuts down. Propagandists know this.",
                "**The 'Outrage Economy':**",
                "Social media platforms optimize for 'Time on Site'. Anger is the highest-arousal emotion, meaning it keeps people clicking and scrolling longer than happiness or sadness.",
                "**Dark Tactics:**",
                "• **Gaslighting:** Making you question your own perception of reality ('Everyone knows that X is happening...').",
                "• **Astroturfing:** Creating the illusion of widespread grassroots support for a policy, individual, or product, where little such support exists.",
                "• **Catastrophizing:** Framing every minor political disagreement as the 'End of the Country' or 'Destruction of Values'.",
                "• **Dehumanization:** Using animalistic or parasitic language (rats, swarm, infestation) to describe groups of people.",
                "**The Bandwagon Effect:**",
                "We are social creatures. If we see a post with 10k likes (even if bought from a bot farm), we assume it must be true or valid.",
                "**Defense Strategy:**",
                "**The 2-Minute Rule:** If a post makes you want to scream, cry, or immediately share it to 'warn others', STOP. Put your phone down for 2 minutes. Let your logic brain catch up to your lizard brain."
            ],
            category: "Psychology",
            color: "from-slate-600/20 to-slate-800/20",
            border: "border-slate-500/30"
        },
        {
            title: "Source Credibility",
            icon: "🏛️",
            content: "Always check the domain name, 'About Us' section, and other articles.",
            details: [
                "**Verification Baseline:**",
                "Skepticism is not about disbelieving everything; it's about asking for evidence. Credibility is hard to earn and easy to lose.",
                "**Extended IMVAIN Framework:**",
                "• **I - Independent:** Is it state-media? Corporate-owned? Who signs the paychecks?",
                "• **M - Multiple:** The 'Rule of Three'. Can you find this story on BBC, AP, and Reuters?",
                "• **V - Verifiable:** Does it link to primary sources like PDF reports, raw video, or unedited transcripts?",
                "• **A - Authoritative:** Is a medical article written by a doctor or a 'wellness blogger'?",
                "• **I - Informed:** Does the source seem to know the nuance, or are they generalizing?",
                "• **N - Named:** Anonymous sources should be rare and handled with extreme caution.",
                "**Zombie Claims:**",
                "Lies that have been debunked years ago but keep coming back (e.g., 'NASA confirms 6 days of darkness'). Check the date!",
                "**Toolbox:**",
                "• **Snopes & PolitiFact:** Use them for political/urban legend checks.",
                "• **Wayback Machine:** See if a page was edited or deleted.",
                "• **Media Bias/Fact Check:** A great resource to see the leaning and accuracy history of a specific site."
            ],
            category: "Verification",
            color: "from-slate-600/20 to-slate-800/20",
            border: "border-slate-500/30"
        },
        {
            title: "Deepfake Detection",
            icon: "🤖",
            content: "Identify synthetically generated audio and video used to spread false narratives.",
            details: [
                "**The Technology:**",
                "Generative Adversarial Networks (GANs) pit two neural models against each other: one creates a forgery, the other tries to spot it. They learn until the forgery is perfect.",
                "**Visual Artifacts (The 'Tell'):**",
                "• **The Uncanny Valley:** Eyes that look 'dead' or don't move in sync with facial muscles.",
                "• **Teeth & Tongue:** The system struggles to render individual teeth or the inside of a mouth naturally.",
                "• **Accessories:** Look for warping in glasses frames, jewelry, or collars.",
                "• **Background Warping:** As the person moves, does the wall behind them shift or blur?",
                "**Cheapfakes vs Deepfakes:**",
                "Most misinformation isn't high-tech synthetic media. It's 'Cheapfakes'—slowing down a video to make someone sound drunk (Nancy Pelosi case) or cropping a photo to change the context.",
                "**The Liar's Dividend:**",
                "The danger isn't just believing fakes, it's not believing real things. Politicians can now dismiss real scandals by claiming 'It's a deepfake!'.",
                "**Forensic Tools:**",
                "• **Reverse Image Search:** Upload a screenshot to Google/Yandex. Is it an old photo labeled as 'New War Footage'?",
                "• **Metadata Analysis:** Tools like ExifTool can sometimes show if an image was edited in Photoshop."
            ],
            category: "Technology",
            color: "from-slate-600/20 to-slate-800/20",
            border: "border-slate-500/30"
        },
        {
            title: "Filter Bubbles",
            icon: "🫧",
            content: "How algorithms isolate you from opposing viewpoints and reinforce biases.",
            details: [
                "**Personalization Algorithms:**",
                "Platforms like TikTok, Facebook, and Google don't show you 'The World'. They show you 'Your World'. They track your clicks, hover times, and geographic location to build a mirror that reflects your own biases back at you.",
                "**Intellectual Isolation:**",
                "Living in a bubble means you stop understanding *why* other people think the way they do. You begin to view them not as people with different experiences, but as enemies or idiots.",
                "**The Rabbit Hole Effect:**",
                "Recommendation engines tend to push users toward more extreme content over time. Watch one video on 'mild skepticism', get recommended 'conspiracy theories'.",
                "**Breaking Out:**",
                "• **The 'Opposite' Routine:** Once a week, deliberately read a news source from the other side of the political spectrum without judging it immediately.",
                "• **Turn Off Customization:** In Google/Facebook settings, turn off 'Personalized Results' where possible.",
                "• **Diversify Your Feed:** Follow scientists, historians, and experts, not just influencers and meme pages."
            ],
            category: "Sociology",
            color: "from-slate-600/20 to-slate-800/20",
            border: "border-slate-500/30"
        },
        {
            title: "Logical Fallacies",
            icon: "🧠",
            content: "Common errors in reasoning that can make weak arguments look strong.",
            details: [
                "**A Toolkit for Your Brain:**",
                "Understanding fallacies helps you take apart a manipulator's argument like a mechanic taking apart an engine.",
                "**1. Ad Hominem:** Attacking the person ('He's a crook') instead of the argument ('His tax plan is flawed because...').",
                "**2. Straw Man:** Exaggerating an opponent's position to make it easier to attack. ('They want to ban all cars!' vs 'They want emissions standards').",
                "**3. False Equivalent:** Comparing two things that share one trait but are otherwise totally different ('A knife can kill, a nuke can kill, so they are the same').",
                "**4. Red Herring:** Throwing in a distraction to derail the conversation. ('You ask about the budget, but what about the email scandal from 2012?').",
                "**5. Gish Gallop:** Overwhelming an opponent with so many weak arguments that they can't address them all in time.",
                "**6. Sunk Cost Fallacy:** Believing you must keep believing a lie because you've already spent so much time defending it.",
                "**Critical Thinking Tip:**",
                "When you hear a convincing soundbite, pause. Ask: 'Did they actually answer the question, or did they just attack the asker?'"
            ],
            category: "Logic",
            color: "from-slate-600/20 to-slate-800/20",
            border: "border-slate-500/30"
        }
    ];



    return (
        <div className="container-custom spacing-section animate-fade-in">
            {/* Header */}
            <div className="mb-16 text-left border-b border-primary-100 pb-12 animate-slide-up">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-200 mb-6 animate-scale-in">
                    <FaShieldAlt className="text-primary-600 w-4 h-4" />
                    <span className="text-sm font-semibold text-primary-700">Core Module</span>
                </div>
                <h1 className="hero-title mb-6">
                    Info<span className="text-gradient">Shield</span>
                </h1>
                <p className="hero-subtitle max-w-2xl text-[#475569]">
                    Your interactive defense against misinformation. Learn to navigate the digital world with precision and critical skepticism.
                </p>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Navigation */}
                <div className="flex flex-row md:flex-col gap-2 p-2 bg-[#FFF3E8] rounded-2xl border border-[#E8CFC0] shadow-soft md:w-64 h-fit sticky top-24">
                    {[
                        { id: "video", label: "Video Library", icon: <FaVideo /> },
                        { id: "learn", label: "Learning Modules", icon: <FaGraduationCap /> },
                        { id: "safelink", label: "SafeLink Gateway", icon: <FaLink /> }
                    ].map((tab, i) => (
                        <button
                            key={tab.id}
                            onClick={() => { setActiveTab(tab.id); setActiveModule(null); }}
                            className={`px-4 py-3 rounded-xl text-sm font-bold flex items-center gap-3 transition-all animate-fade-in relative overflow-hidden ${activeTab === tab.id
                                ? "bg-primary-50 text-primary-700 shadow-sm pl-6"
                                : "text-[#475569] hover:text-neutral-900 hover:bg-neutral-50 hover:pl-5"
                                }`}
                            style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'both' }}
                        >
                            {activeTab === tab.id && (
                                <span className="absolute left-0 top-0 bottom-0 w-1.5 bg-accent-500 rounded-r-md"></span>
                            )}
                            <span className={activeTab === tab.id ? "text-accent-500" : "text-[#475569]"}>
                                {tab.icon}
                            </span>
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Main Content Area */}
                <div className="flex-grow">


                    {activeTab === "video" && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
                            {videos.map((v, i) => (
                                <div
                                    key={v.id}
                                    className="p-0 overflow-hidden group bg-[#FFF3E8] rounded-2xl border border-[#E8CFC0] shadow-[0_4px_20px_rgba(255,140,66,0.08)] card-premium-hover animate-fade-in"
                                    style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'both' }}
                                >
                                    <div className="aspect-video bg-neutral-900 relative">
                                        <iframe
                                            src={v.url}
                                            className="w-full h-full border-none"
                                            allowFullScreen
                                            title={v.title}
                                        />
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-lg font-bold text-neutral-900 mb-2">{v.title}</h3>
                                        <p className="text-[#475569] text-sm leading-relaxed">{v.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === "learn" && (
                        <div className="animate-fade-in">
                            {!activeModule ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {learningModules.map((mod, i) => (
                                        <div key={i} onClick={() => setActiveModule(mod)}
                                            className="cursor-pointer group bg-[#FFF3E8] rounded-2xl p-6 border border-[#E8CFC0] shadow-[0_4px_20px_rgba(255,140,66,0.08)] card-premium-hover animate-fade-in"
                                            style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'both' }}
                                        >
                                            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{mod.icon}</div>
                                            <h3 className="text-xl font-bold text-neutral-900 mb-2">{mod.title}</h3>
                                            <p className="text-[#475569] text-sm leading-relaxed mb-6">{mod.content}</p>
                                            <span className="text-accent-600 text-xs font-bold uppercase tracking-wide flex items-center gap-2">
                                                Begin Module <span className="group-hover:translate-x-1 transition-transform">→</span>
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="animate-scale-in">
                                    <button
                                        onClick={() => setActiveModule(null)}
                                        className="mb-6 text-[#475569] hover:text-primary-600 flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-colors"
                                    >
                                        ← Return to modules
                                    </button>
                                    <div className="bg-[#FFF3E8] rounded-2xl p-6 border border-[#E8CFC0] shadow-[0_4px_20px_rgba(255,140,66,0.08)] border-l-4 border-l-accent-500">
                                        <div className="flex items-center gap-4 mb-8">
                                            <span className="text-5xl">{activeModule.icon}</span>
                                            <div>
                                                <div className="badge badge-accent mb-2">{activeModule.category}</div>
                                                <h2 className="text-3xl font-bold text-neutral-900">{activeModule.title}</h2>
                                            </div>
                                        </div>
                                        <div className="space-y-6">
                                            {activeModule.details.map((p, i) => (
                                                <div key={i} className="text-[#475569] leading-relaxed">
                                                    {p.startsWith('**') ?
                                                        <h4 className="text-primary-800 font-bold text-lg mb-2 mt-4 first:mt-0">{p.replace(/\*\*/g, '')}</h4> :
                                                        <p>{p}</p>}
                                                </div>
                                            ))}
                                        </div>
                                        <button onClick={() => setActiveModule(null)} className="mt-8 btn btn-primary w-full md:w-auto btn-premium">
                                            Complete Learning Scan
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                    {activeTab === "safelink" && (
                        <div className="animate-fade-in space-y-8">
                            {/* Disclaimer Banner */}
                            <div className="bg-primary-50 border-l-4 border-l-[#6B3E2E] p-4 rounded-xl flex items-center gap-4 animate-slide-up shadow-soft">
                                <FaShieldAlt className="text-primary-700 w-5 h-5 flex-shrink-0" />
                                <p className="text-primary-900 text-sm font-medium leading-relaxed">
                                    “Always verify information through official government portals. <span className="font-bold">InfoShield</span> provides direct access to trusted sources to prevent misinformation and fraud.”
                                </p>
                            </div>

                            {/* Controls Section: Search & Verify */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
                                {/* Search Gateway */}
                                <div className="bg-[#FFF3E8] rounded-2xl p-6 border border-[#E8CFC0] shadow-soft flex flex-col justify-between">
                                    <div>
                                        <h4 className="text-primary-800 text-[10px] font-black uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                                            <FaSearch className="w-3 h-3 text-accent-500" /> Search Directory
                                        </h4>
                                        <div className="relative group">
                                            <input
                                                type="text"
                                                value={gatewaySearch}
                                                onChange={(e) => setGatewaySearch(e.target.value)}
                                                placeholder="e.g., CBSE, UPSC, PM Kisan..."
                                                className="search-bar w-full py-3.5 pl-6 pr-10 text-sm bg-white border-[#E8CFC0] focus:border-primary-400 focus:ring-1 focus:ring-primary-100 transition-all font-medium"
                                            />
                                            {gatewaySearch && (
                                                <button
                                                    onClick={() => setGatewaySearch("")}
                                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-accent-600 transition-colors"
                                                >
                                                    <FaTimesCircle className="w-3.5 h-3.5" />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                    <p className="mt-3 text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Quickly find verified departmental portals</p>
                                </div>

                                {/* Check URL Authenticity Box */}
                                <div className="bg-[#FFF3E8] rounded-2xl p-6 border border-[#E8CFC0] shadow-soft flex flex-col justify-between">
                                    <div>
                                        <h4 className="text-primary-800 text-[10px] font-black uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                                            <FaShieldAlt className="w-3 h-3 text-accent-500" /> Domain Verification
                                        </h4>
                                        <div className="flex gap-2">
                                            <div className="relative flex-grow group">
                                                <input
                                                    type="text"
                                                    value={searchUrl}
                                                    onChange={(e) => setSearchUrl(e.target.value)}
                                                    placeholder="Paste link to verify..."
                                                    className="search-bar w-full py-3.5 pl-6 pr-4 text-sm bg-white border-[#E8CFC0] focus:border-primary-400 transition-all font-medium"
                                                    onKeyPress={(e) => e.key === 'Enter' && checkUrlAuthenticity()}
                                                />
                                            </div>
                                            <button
                                                onClick={checkUrlAuthenticity}
                                                className="btn btn-primary btn-premium px-5 text-[10px] font-black uppercase tracking-widest whitespace-nowrap"
                                            >
                                                Verify
                                            </button>
                                        </div>
                                        {urlResult && (
                                            <div className={`mt-3 p-3 rounded-xl flex items-center gap-3 animate-scale-in border ${urlResult.status === 'safe'
                                                ? 'bg-emerald-50 border-emerald-100 text-emerald-800'
                                                : 'bg-amber-50 border-amber-100 text-amber-800'
                                                }`}>
                                                <div className={`p-1.5 rounded-full ${urlResult.status === 'safe' ? 'bg-emerald-200' : 'bg-amber-200'}`}>
                                                    {urlResult.status === 'safe' ? <FaCheckCircle className="w-3 h-3" /> : <FaTimesCircle className="w-3 h-3" />}
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="font-black text-[9px] uppercase tracking-wider overflow-hidden text-ellipsis whitespace-nowrap">
                                                        {urlResult.status === 'safe' ? 'Secure Domain Identified' : 'Suspicious/Unknown Domain'}
                                                    </p>
                                                    <p className="text-[10px] font-medium opacity-80 leading-none mt-0.5 overflow-hidden text-ellipsis">{urlResult.domain}</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    {!urlResult && <p className="mt-3 text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Detect spoofed clones & scam sites</p>}
                                </div>
                            </div>

                            {/* Categorization Pills */}
                            <div className="flex flex-wrap gap-2 pb-2">
                                {safelinkCategories.map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => setSafeLinkCategory(cat)}
                                        className={`px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all pill-filter ${safeLinkCategory === cat
                                            ? "bg-primary-600 text-white shadow-soft-md"
                                            : "bg-white text-[#6B3E2E] border border-[#E8CFC0] hover:bg-white hover:border-primary-300"
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>


                            {/* Links Grid with Sub-Categorization and Search */}
                            <div className="space-y-12 pb-12 min-h-[300px]">
                                {(() => {
                                    const filteredLinks = safelinks.filter(link => {
                                        const matchesCategory = safeLinkCategory === "All" || link.category === safeLinkCategory;
                                        const matchesSearch = link.name.toLowerCase().includes(gatewaySearch.toLowerCase()) ||
                                            link.description.toLowerCase().includes(gatewaySearch.toLowerCase()) ||
                                            (link.subCategory && link.subCategory.toLowerCase().includes(gatewaySearch.toLowerCase()));
                                        return matchesCategory && matchesSearch;
                                    });

                                    const groupedLinks = filteredLinks.reduce((acc, link) => {
                                        const sub = link.subCategory || "General Resources";
                                        if (!acc[sub]) acc[sub] = [];
                                        acc[sub].push(link);
                                        return acc;
                                    }, {});

                                    const groupEntries = Object.entries(groupedLinks);

                                    if (groupEntries.length === 0) {
                                        return (
                                            <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in bg-[#FFF3E8]/50 rounded-3xl border-2 border-dashed border-[#E8CFC0]">
                                                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 shadow-soft text-[#6B3E2E]">
                                                    <FaSearch className="w-6 h-6 opacity-20" />
                                                </div>
                                                <h3 className="text-xl font-bold text-neutral-900 mb-2">No official links found</h3>
                                                <p className="text-[#475569] max-w-sm mx-auto">
                                                    We couldn't find any results for "<span className="font-bold text-[#6B3E2E]">{gatewaySearch}</span>" in this category.
                                                </p>
                                                <button
                                                    onClick={() => { setGatewaySearch(""); setSafeLinkCategory("All"); }}
                                                    className="mt-6 text-primary-600 font-bold hover:underline"
                                                >
                                                    Clear all filters
                                                </button>
                                            </div>
                                        );
                                    }

                                    return groupEntries.map(([subCat, links], groupIdx) => (
                                        <div key={subCat} className="animate-fade-in" style={{ animationDelay: `${groupIdx * 150}ms` }}>
                                            <h4 className="text-primary-800 text-sm font-black uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                                                <span className="w-8 h-[2px] bg-accent-500 rounded-full"></span>
                                                {subCat}
                                            </h4>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                {links.map((link, i) => (
                                                    <div
                                                        key={i}
                                                        className="card-premium-hover bg-[#FFF3E8] rounded-2xl p-6 border border-[#E8CFC0] shadow-soft flex flex-col justify-between"
                                                    >
                                                        <div className="mb-6">
                                                            <div className="flex items-start justify-between mb-4">
                                                                <div className="p-3 bg-white rounded-xl text-primary-600 shadow-sm border border-primary-50">
                                                                    <FaLink className="w-4 h-4" />
                                                                </div>
                                                                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest rounded-full border border-emerald-100">
                                                                    <FaCheckCircle className="w-3 h-3" /> Verified Official Source
                                                                </span>
                                                            </div>
                                                            <h3 className="text-lg font-bold text-neutral-900 mb-2 leading-tight">{link.name}</h3>
                                                            <p className="text-[#475569] text-sm leading-relaxed">{link.description}</p>
                                                        </div>

                                                        <div className="space-y-4 pt-4 border-t border-[#E8CFC0]/50">
                                                            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                                                                <span className="px-2 py-0.5 bg-white/50 rounded-md border border-[#E8CFC0]/30">{link.category}</span>
                                                                <span className="flex items-center gap-1"><FaCheckCircle className="w-2.5 h-2.5" /> Checked: {link.lastVerification}</span>
                                                            </div>
                                                            <a
                                                                href={link.url}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="btn btn-primary w-full text-sm py-3 flex items-center justify-center gap-3 font-bold group"
                                                            >
                                                                Secure Access Portal
                                                                <FaExternalLinkAlt className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                                            </a>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ));
                                })()}
                            </div>
                        </div>
                    )}
                </div>
            </div>



            {/* Footer Tips */}
            <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-neutral-200 pt-12">
                <div className="card-modern bg-primary-50 border-primary-100">
                    <h4 className="text-primary-700 text-xs font-black uppercase tracking-widest mb-3">Signal Check</h4>
                    <p className="text-primary-900 leading-relaxed font-medium">Always verify the domain. Spoofed domains often use misspellings like ".gov-it.xyz" to mimic official portals.</p>
                </div>
                <div className="card-modern bg-accent-50 border-accent-100">
                    <h4 className="text-accent-700 text-xs font-black uppercase tracking-widest mb-3">Cognitive Shield</h4>
                    <p className="text-accent-900 leading-relaxed font-medium">If content triggers sudden rage or intense fear, it is likely optimized for engagement over factual accuracy.</p>
                </div>
            </div>
        </div>
    );
}
