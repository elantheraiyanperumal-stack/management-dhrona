// Sample Job Data with Manus AI Features
const jobsData = [
    {
        id: 1,
        title: "Professor - Finance",
        institution: "IIM Bangalore",
        state: "Karnataka",
        type: "Government",
        salary: "₹15L - ₹25L",
        specialization: "Finance",
        description: "Seeking experienced finance professor with research background",
        qualifications: ["PhD in Finance", "10+ years experience", "Published research"],
        aiScore: 95,
        matchPercentage: 92,
        videoInterviewReady: true
    },
    {
        id: 2,
        title: "Associate Professor - Marketing",
        institution: "ISB Hyderabad",
        state: "Telangana",
        type: "Private",
        salary: "₹12L - ₹20L",
        specialization: "Marketing",
        description: "Join our dynamic marketing faculty team",
        qualifications: ["MBA/PhD", "5+ years experience", "Industry exposure"],
        aiScore: 88,
        matchPercentage: 85,
        videoInterviewReady: true
    },
    {
        id: 3,
        title: "Assistant Professor - HR",
        institution: "Delhi University",
        state: "Delhi",
        type: "Government",
        salary: "₹8L - ₹15L",
        specialization: "HR",
        description: "HR faculty position with focus on organizational behavior",
        qualifications: ["Master's degree", "3+ years experience", "Teaching experience"],
        aiScore: 82,
        matchPercentage: 78,
        videoInterviewReady: false
    },
    {
        id: 4,
        title: "Professor - Operations",
        institution: "XLRI Jamshedpur",
        state: "Jharkhand",
        type: "Private",
        salary: "₹18L - ₹28L",
        specialization: "Operations",
        description: "Lead operations management program",
        qualifications: ["PhD in Operations", "12+ years experience", "Published papers"],
        aiScore: 90,
        matchPercentage: 88,
        videoInterviewReady: true
    },
    {
        id: 5,
        title: "Associate Professor - Strategy",
        institution: "IIM Ahmedabad",
        state: "Gujarat",
        specialization: "Strategy",
        type: "Government",
        salary: "₹14L - ₹22L",
        description: "Strategic management and business policy",
        qualifications: ["PhD in Strategy", "8+ years experience", "Case writing"],
        aiScore: 91,
        matchPercentage: 89,
        videoInterviewReady: true
    },
    {
        id: 6,
        title: "Assistant Professor - Analytics",
        institution: "FLAME University",
        state: "Maharashtra",
        type: "Private",
        salary: "₹10L - ₹18L",
        specialization: "Analytics",
        description: "Data analytics and business intelligence",
        qualifications: ["Master's in Analytics", "4+ years experience", "Python/R skills"],
        aiScore: 85,
        matchPercentage: 82,
        videoInterviewReady: true
    },
    {
        id: 7,
        title: "Professor - Entrepreneurship",
        institution: "IIM Lucknow",
        state: "Uttar Pradesh",
        type: "Government",
        salary: "₹16L - ₹26L",
        specialization: "Entrepreneurship",
        description: "Lead entrepreneurship and startup ecosystem",
        qualifications: ["PhD/MBA", "10+ years experience", "Startup background"],
        aiScore: 87,
        matchPercentage: 84,
        videoInterviewReady: true
    },
    {
        id: 8,
        title: "Associate Professor - International Business",
        institution: "SP Jain Mumbai",
        state: "Maharashtra",
        type: "Private",
        salary: "₹13L - ₹21L",
        specialization: "International Business",
        description: "Global business and international relations",
        qualifications: ["PhD in IB", "6+ years experience", "International exposure"],
        aiScore: 86,
        matchPercentage: 83,
        videoInterviewReady: false
    },
    {
        id: 9,
        title: "Assistant Professor - Finance",
        institution: "Symbiosis Pune",
        state: "Maharashtra",
        type: "Private",
        salary: "₹9L - ₹16L",
        specialization: "Finance",
        description: "Corporate finance and investment management",
        qualifications: ["Master's in Finance", "3+ years experience", "CFA preferred"],
        aiScore: 80,
        matchPercentage: 76,
        videoInterviewReady: true
    },
    {
        id: 10,
        title: "Professor - Marketing",
        institution: "IIM Indore",
        state: "Madhya Pradesh",
        type: "Government",
        salary: "₹15L - ₹24L",
        specialization: "Marketing",
        description: "Consumer behavior and brand management",
        qualifications: ["PhD in Marketing", "11+ years experience", "Published research"],
        aiScore: 89,
        matchPercentage: 86,
        videoInterviewReady: true
    },
    {
        id: 11,
        title: "Associate Professor - HR",
        institution: "NMIMS Mumbai",
        state: "Maharashtra",
        type: "Private",
        salary: "₹11L - ₹19L",
        specialization: "HR",
        description: "Talent management and organizational development",
        qualifications: ["MBA/PhD in HR", "5+ years experience", "Industry background"],
        aiScore: 83,
        matchPercentage: 80,
        videoInterviewReady: true
    },
    {
        id: 12,
        title: "Assistant Professor - Operations",
        institution: "Christ University",
        state: "Karnataka",
        type: "Private",
        salary: "₹8L - ₹14L",
        specialization: "Operations",
        description: "Supply chain management and logistics",
        qualifications: ["Master's in Operations", "3+ years experience", "Industry exposure"],
        aiScore: 81,
        matchPercentage: 77,
        videoInterviewReady: false
    },
    {
        id: 13,
        title: "Professor - Strategy",
        institution: "IIM Kozhikode",
        state: "Kerala",
        type: "Government",
        salary: "₹17L - ₹27L",
        specialization: "Strategy",
        description: "Strategic management and competitive advantage",
        qualifications: ["PhD in Strategy", "13+ years experience", "Case development"],
        aiScore: 92,
        matchPercentage: 90,
        videoInterviewReady: true
    },
    {
        id: 14,
        title: "Associate Professor - Analytics",
        institution: "BITS Pilani",
        state: "Rajasthan",
        type: "Private",
        salary: "₹12L - ₹20L",
        specialization: "Analytics",
        description: "Business analytics and data science",
        qualifications: ["PhD in Analytics", "6+ years experience", "ML expertise"],
        aiScore: 88,
        matchPercentage: 85,
        videoInterviewReady: true
    },
    {
        id: 15,
        title: "Assistant Professor - Entrepreneurship",
        institution: "Ashoka University",
        state: "Haryana",
        type: "Private",
        salary: "₹9L - ₹15L",
        specialization: "Entrepreneurship",
        description: "Innovation and new venture creation",
        qualifications: ["Master's/MBA", "3+ years experience", "Startup experience"],
        aiScore: 79,
        matchPercentage: 75,
        videoInterviewReady: true
    },
    {
        id: 16,
        title: "Professor - International Business",
        institution: "IIM Raipur",
        state: "Chhattisgarh",
        type: "Government",
        salary: "₹16L - ₹25L",
        specialization: "International Business",
        description: "Global strategy and international markets",
        qualifications: ["PhD in IB", "12+ years experience", "Global exposure"],
        aiScore: 89,
        matchPercentage: 87,
        videoInterviewReady: true
    }
];

// Manus AI Features
const aiFeatures = {
    jobMatching: {
        name: "AI Job Matching",
        description: "Intelligent algorithms match your profile with ideal positions",
        enabled: true
    },
    salaryInsights: {
        name: "Salary Insights",
        description: "Real-time market data for compensation trends",
        enabled: true
    },
    smartNotifications: {
        name: "Smart Notifications",
        description: "AI-powered email summaries of matching positions",
        enabled: true
    },
    videoInterviews: {
        name: "Video Interviews",
        description: "Integrated video interview platform",
        enabled: true
    },
    resumeParsing: {
        name: "Resume Parsing",
        description: "Automatic resume analysis and optimization",
        enabled: true
    },
    analyticsD ashboard: {
        name: "Analytics Dashboard",
        description: "Track applications and career insights",
        enabled: true
    }
};

// Get jobs by state
function getJobsByState(state) {
    if (state === "All States") {
        return jobsData;
    }
    return jobsData.filter(job => job.state === state);
}

// Get jobs by specialization
function getJobsBySpecialization(spec) {
    if (spec === "All Specializations") {
        return jobsData;
    }
    return jobsData.filter(job => job.specialization === spec);
}

// Get top AI-matched jobs
function getTopAIMatchedJobs(limit = 5) {
    return jobsData
        .sort((a, b) => b.aiScore - a.aiScore)
        .slice(0, limit);
}

// Get jobs with video interview ready
function getVideoInterviewReadyJobs() {
    return jobsData.filter(job => job.videoInterviewReady);
}

// Calculate salary statistics
function getSalaryStats(jobs = jobsData) {
    const salaries = jobs.map(job => {
        const min = parseInt(job.salary.split('-')[0].replace(/[^\d]/g, ''));
        const max = parseInt(job.salary.split('-')[1].replace(/[^\d]/g, ''));
        return { min, max };
    });

    const avgMin = Math.round(salaries.reduce((a, b) => a + b.min, 0) / salaries.length);
    const avgMax = Math.round(salaries.reduce((a, b) => a + b.max, 0) / salaries.length);

    return {
        average: `₹${avgMin}L - ₹${avgMax}L`,
        min: `₹${Math.min(...salaries.map(s => s.min))}L`,
        max: `₹${Math.max(...salaries.map(s => s.max))}L`
    };
}

// Get specialization counts
function getSpecializationCounts() {
    const counts = {};
    jobsData.forEach(job => {
        counts[job.specialization] = (counts[job.specialization] || 0) + 1;
    });
    return counts;
}

// Get state counts
function getStateCounts() {
    const counts = {};
    jobsData.forEach(job => {
        counts[job.state] = (counts[job.state] || 0) + 1;
    });
    return counts;
}
