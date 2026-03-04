// West Point Statistics Data
const statistics = [
    {
        id: 1,
        category: "admissions",
        title: "Acceptance Rate",
        value: "~9%",
        description: "West Point is one of the most selective institutions in the nation, with an acceptance rate around 9%.",
        keywords: "acceptance rate selective admissions competitive"
    },
    {
        id: 2,
        category: "admissions",
        title: "Average SAT Score",
        value: "1350",
        description: "The middle 50% SAT range for admitted cadets is 1240-1440, with an average around 1350.",
        keywords: "SAT test scores standardized testing academic"
    },
    {
        id: 3,
        category: "student-body",
        title: "Total Enrollment",
        value: "4,400+",
        description: "West Point maintains approximately 4,400 cadets across all four classes (roughly 1,100 per class).",
        keywords: "enrollment students cadets population class size"
    },
    {
        id: 4,
        category: "student-body",
        title: "Women Cadets",
        value: "~25%",
        description: "Women comprise approximately 25% of the Corps of Cadets, with representation growing since 1976.",
        keywords: "women female gender diversity demographics"
    },
    {
        id: 5,
        category: "athletics",
        title: "NCAA Division",
        value: "Division I",
        description: "West Point competes in NCAA Division I athletics as part of the Patriot League across 27+ varsity sports.",
        keywords: "NCAA sports athletics division patriot league"
    },
    {
        id: 6,
        category: "athletics",
        title: "Army-Navy Game",
        value: "123+ Games",
        description: "The Army-Navy football rivalry, dating back to 1890, is one of the most storied rivalries in sports history.",
        keywords: "army navy football rivalry tradition game"
    },
    {
        id: 7,
        category: "military",
        title: "Service Commitment",
        value: "5 Years",
        description: "Graduates incur a 5-year active duty service obligation plus 3 years in the reserves.",
        keywords: "service commitment obligation active duty military"
    },
    {
        id: 8,
        category: "military",
        title: "General Officers",
        value: "76",
        description: "As of recent data, 76 active-duty Army generals are West Point graduates, demonstrating strong leadership pipeline.",
        keywords: "generals officers leadership military career rank"
    },
    {
        id: 9,
        category: "admissions",
        title: "Nomination Required",
        value: "100%",
        description: "All applicants must receive a nomination from a Member of Congress, the Vice President, or other authorized source.",
        keywords: "nomination congress requirement application process"
    },
    {
        id: 10,
        category: "military",
        title: "Medal of Honor Recipients",
        value: "89",
        description: "West Point has produced 89 Medal of Honor recipients, more than any other undergraduate institution.",
        keywords: "medal honor awards valor military achievement"
    }
];

// DOM Elements
const searchInput = document.getElementById('searchInput');
const statsContainer = document.getElementById('statsContainer');
const noResults = document.getElementById('noResults');
const countElement = document.getElementById('count');
const filterButtons = document.querySelectorAll('.filter-btn');

// State
let currentFilter = 'all';
let currentSearch = '';

// Initialize
function init() {
    renderStats(statistics);
    setupEventListeners();
}

// Setup Event Listeners
function setupEventListeners() {
    searchInput.addEventListener('input', handleSearch);

    filterButtons.forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });
}

// Handle Search
function handleSearch(e) {
    currentSearch = e.target.value.toLowerCase();
    filterAndDisplay();
}

// Handle Filter
function handleFilter(e) {
    const filterValue = e.target.dataset.filter;
    currentFilter = filterValue;

    // Update active button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    filterAndDisplay();
}

// Filter and Display Stats
function filterAndDisplay() {
    let filtered = statistics;

    // Apply category filter
    if (currentFilter !== 'all') {
        filtered = filtered.filter(stat => stat.category === currentFilter);
    }

    // Apply search filter
    if (currentSearch) {
        filtered = filtered.filter(stat => {
            return stat.title.toLowerCase().includes(currentSearch) ||
                   stat.description.toLowerCase().includes(currentSearch) ||
                   stat.keywords.toLowerCase().includes(currentSearch) ||
                   stat.value.toLowerCase().includes(currentSearch);
        });
    }

    renderStats(filtered);
}

// Render Statistics
function renderStats(stats) {
    if (stats.length === 0) {
        statsContainer.style.display = 'none';
        noResults.style.display = 'block';
        countElement.textContent = '0';
        return;
    }

    statsContainer.style.display = 'grid';
    noResults.style.display = 'none';
    countElement.textContent = stats.length;

    statsContainer.innerHTML = stats.map(stat => createStatCard(stat)).join('');
}

// Create Stat Card HTML
function createStatCard(stat) {
    const categoryLabels = {
        'admissions': 'Admissions',
        'student-body': 'Student Body',
        'athletics': 'Athletics & Rankings',
        'military': 'Military & Career'
    };

    return `
        <div class="stat-card">
            <div class="stat-category">${categoryLabels[stat.category]}</div>
            <h3 class="stat-title">${stat.title}</h3>
            <div class="stat-value">${stat.value}</div>
            <p class="stat-description">${stat.description}</p>
        </div>
    `;
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
