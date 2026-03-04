export interface Course {
    id: string;
    slug: string;
    title: string;
    description: string;
    shortDescription: string;
    price: number;
    imageUrl: string;
    instructor: string;
    duration: string;
    category: string;
    tags: string[];
}

export interface Lesson {
    id: string;
    courseId: string;
    title: string;
    content: string;
    duration: string;
}

export const mockCourses: Course[] = [
    {
        id: "1",
        slug: "brain-profile-certification-bpc-2-0-eu",
        title: "Brain Profile Certification (BPC 2.0 EU)",
        description: "Learn to use the Six Seconds Emotional Intelligence Assessment (SEI) Brain Profiles to bring emotional intelligence into your coaching, training, and consulting. This practical online certification equips you with clear, actionable tools to map the brain's emotional style and use this insight to drive performance.",
        shortDescription: "Bring emotional intelligence into your coaching and training with SEI Brain Profiles.",
        price: 995,
        imageUrl: "https://via.placeholder.com/800x450/003B5C/FFFFFF?text=Brain+Profile+Certification",
        instructor: "Six Seconds Learning",
        duration: "4 weeks",
        category: "Certification",
        tags: ["EQ", "Coaching", "Brain Profiles"]
    },
    {
        id: "2",
        slug: "eq-practitioner-certification",
        title: "EQ Practitioner Certification",
        description: "Equip yourself with the tools, knowledge, and network to become a catalyst for positive change. The EQ Practitioner Certification provides a robust framework to understand and apply emotional intelligence in multiple contexts.",
        shortDescription: "Become an expert in applying emotional intelligence.",
        price: 1495,
        imageUrl: "https://via.placeholder.com/800x450/FF8A00/FFFFFF?text=EQ+Practitioner",
        instructor: "Six Seconds Learning",
        duration: "6 weeks",
        category: "Certification",
        tags: ["EQ", "Leadership"]
    },
    {
        id: "3",
        slug: "intro-to-emotional-intelligence",
        title: "Introduction to Emotional Intelligence",
        description: "A foundational course introducing the core concepts of emotional intelligence and why it matters in today's fast-paced world.",
        shortDescription: "Basic concepts of emotional intelligence.",
        price: 0,
        imageUrl: "https://via.placeholder.com/800x450/718096/FFFFFF?text=Intro+to+EQ",
        instructor: "Six Seconds Learning",
        duration: "2 hours",
        category: "Introductory",
        tags: ["Basics", "Free"]
    },
    {
        id: "4",
        slug: "coaching-through-challenge",
        title: "Coaching Through Challenge",
        description: "Equip yourself to support others through difficult times using emotional intelligence frameworks.",
        shortDescription: "Practical tools to handle complex coaching situations.",
        price: 199,
        imageUrl: "https://via.placeholder.com/800x450/3182ce/FFFFFF?text=Coaching+Through+Challenge",
        instructor: "Six Seconds Learning",
        duration: "3 hours",
        category: "Coaching",
        tags: ["Coaching", "Advanced"]
    },
    {
        id: "5",
        slug: "managing-wellbeing",
        title: "Managing Wellbeing",
        description: "Strategies to cultivate and sustain well-being for yourself and your teams using actionable EQ methodology.",
        shortDescription: "Self-care and well-being through EQ.",
        price: 149,
        imageUrl: "https://via.placeholder.com/800x450/38a169/FFFFFF?text=Managing+Wellbeing",
        instructor: "Six Seconds Learning",
        duration: "4 hours",
        category: "Wellbeing",
        tags: ["Wellbeing", "Self Care"]
    },
];

export const mockLessons: Record<string, Lesson[]> = {
    "1": [
        { id: "l1", courseId: "1", title: "Welcome to BPC 2.0", content: "<h1>Welcome</h1><p>Introduction to Brain Profiles methodology.</p>", duration: "15 min" },
        { id: "l2", courseId: "1", title: "The Science of Emotion", content: "<h1>Science</h1><p>Understanding the neurological basis of emotion.</p>", duration: "45 min" },
        { id: "l3", courseId: "1", title: "Using the Brain Brief Profile", content: "<h1>BBP</h1><p>How to interpret and debrief the report.</p>", duration: "60 min" }
    ],
    "2": [
        { id: "l4", courseId: "2", title: "EQ Foundations", content: "<h1>Foundations</h1><p>Core models of EQ.</p>", duration: "30 min" },
    ],
    "3": [
        { id: "l5", courseId: "3", title: "What is EQ?", content: "<h1>What is EQ?</h1><p>And why does it matter?</p>", duration: "10 min" }
    ],
    "4": [
        { id: "l6", courseId: "4", title: "The Challenge Framework", content: "<h1>Framework</h1><p>Approaching difficult conversations.</p>", duration: "20 min" }
    ],
    "5": [
        { id: "l7", courseId: "5", title: "Defining Wellbeing", content: "<h1>Wellbeing</h1><p>Key pillars of health.</p>", duration: "15 min" }
    ]
};

// Mock Auth State Functions
export const loginMock = (email: string, pass: string) => {
    if (email && pass) {
        if (typeof window !== 'undefined') {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', email);
        }
        return true;
    }
    return false;
};

export const logoutMock = () => {
    if (typeof window !== 'undefined') {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
    }
};
