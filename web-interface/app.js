// Course structure data
const courseStructure = {
    "01-financial-markets": {
        title: "Course 1: Financial Markets",
        duration: "7 weeks",
        modules: {
            "credit-risk-and-financing": {
                title: "Credit Risk and Financing",
                lessons: [
                    {
                        id: "lesson-01",
                        title: "Lesson 1: Saving and Borrowing",
                        studyGuide: "01-financial-markets/modules/credit-risk-and-financing/lesson-01-study-guide.md",
                        practice: "01-financial-markets/modules/credit-risk-and-financing/lesson-01-practice-questions.md",
                        original: "01-financial-markets/modules/credit-risk-and-financing/saving-and -borrowing.md"
                    },
                    {
                        id: "lesson-02",
                        title: "Lesson 2: Counterparties and Credit Risk",
                        studyGuide: "01-financial-markets/modules/credit-risk-and-financing/lesson-02-study-guide.md",
                        practice: "01-financial-markets/modules/credit-risk-and-financing/lesson-02-practice-questions.md"
                    },
                    {
                        id: "lesson-03",
                        title: "Lesson 3: Buying and Selling Short",
                        studyGuide: "01-financial-markets/modules/credit-risk-and-financing/lesson-03-study-guide.md",
                        practice: "01-financial-markets/modules/credit-risk-and-financing/lesson-03-practice-questions.md",
                        original: "01-financial-markets/modules/credit-risk-and-financing/lesson-03-buying-and-selling-short.md"
                    },
                    {
                        id: "lesson-04",
                        title: "Lesson 4: Surveying the Financial Industry",
                        studyGuide: "01-financial-markets/modules/credit-risk-and-financing/lesson-04-study-guide.md",
                        practice: "01-financial-markets/modules/credit-risk-and-financing/lesson-04-practice-questions.md"
                    }
                ],
                tools: [
                    {
                        id: "bond-calculator",
                        title: "Bond Calculator",
                        type: "calculator"
                    },
                    {
                        id: "interest-calculator",
                        title: "Interest Calculator",
                        type: "calculator"
                    }
                ]
            }
        }
    }
};

// State management
let currentPath = null;
let theme = localStorage.getItem('theme') || 'light';

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    buildNavigation();
    setupEventListeners();
    loadFromHash();
});

// Theme management
function initializeTheme() {
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        document.getElementById('themeToggle').textContent = '☀️';
    }
}

function toggleTheme() {
    theme = theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
    
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        document.getElementById('themeToggle').textContent = '☀️';
    } else {
        document.documentElement.removeAttribute('data-theme');
        document.getElementById('themeToggle').textContent = '🌙';
    }
}

// Navigation building
function buildNavigation() {
    const navMenu = document.getElementById('navMenu');
    navMenu.innerHTML = '';

    Object.entries(courseStructure).forEach(([courseId, course]) => {
        const courseItem = createNavItem(course.title, course.duration, () => {
            showCourseOverview(courseId, course);
        });
        navMenu.appendChild(courseItem);

        Object.entries(course.modules).forEach(([moduleId, module]) => {
            const moduleItem = createNavSubItem(module.title, () => {
                showModuleOverview(courseId, moduleId, module);
            });
            navMenu.appendChild(moduleItem);

            // Create collapsible lesson groups
            module.lessons.forEach(lesson => {
                const lessonGroup = createLessonGroup(lesson, courseId, moduleId, course, module);
                navMenu.appendChild(lessonGroup);
            });

            // Add tools if available
            if (module.tools) {
                module.tools.forEach(tool => {
                    if (tool.type === 'calculator') {
                        const toolLink = createNavSubItem(`🧮 ${tool.title}`, () => {
                            if (tool.id === 'bond-calculator') {
                                showBondCalculator();
                            } else if (tool.id === 'interest-calculator') {
                                showInterestCalculator();
                            }
                        });
                        navMenu.appendChild(toolLink);
                    }
                });
            }
        });
    });
}

function createLessonGroup(lesson, courseId, moduleId, course, module) {
    const group = document.createElement('div');
    group.className = 'lesson-group';
    group.dataset.lessonId = lesson.id;

    const lessonHeader = document.createElement('div');
    lessonHeader.className = 'lesson-header';
    lessonHeader.innerHTML = `
        <span class="lesson-title">${lesson.title}</span>
        <span class="lesson-toggle">▼</span>
    `;
    
    // Toggle collapse/expand
    lessonHeader.addEventListener('click', (e) => {
        e.stopPropagation();
        const isExpanded = group.classList.contains('expanded');
        if (isExpanded) {
            group.classList.remove('expanded');
            lessonHeader.querySelector('.lesson-toggle').textContent = '▶';
        } else {
            group.classList.add('expanded');
            lessonHeader.querySelector('.lesson-toggle').textContent = '▼';
        }
    });

    const lessonLinks = document.createElement('div');
    lessonLinks.className = 'lesson-links';

    // Study Guide link
    if (lesson.studyGuide) {
        const studyLink = createLessonLink('📚 Study Guide', lesson.studyGuide, 
            `${course.title} > ${module.title} > ${lesson.title} - Study Guide`);
        lessonLinks.appendChild(studyLink);
    }

    // Practice Questions link
    if (lesson.practice) {
        const practiceLink = createLessonLink('✏️ Practice Questions', lesson.practice, 
            `${course.title} > ${module.title} > ${lesson.title} - Practice Questions`);
        lessonLinks.appendChild(practiceLink);
    }

    // Original Notes link (if available)
    if (lesson.original) {
        const originalLink = createLessonLink('📄 Original Notes', lesson.original, 
            `${course.title} > ${module.title} > ${lesson.title} - Original Notes`);
        lessonLinks.appendChild(originalLink);
    }

    group.appendChild(lessonHeader);
    group.appendChild(lessonLinks);

    // Expand first lesson by default
    if (lesson.id === 'lesson-01') {
        group.classList.add('expanded');
    }

    return group;
}

function createLessonLink(label, path, breadcrumb) {
    const link = document.createElement('div');
    link.className = 'lesson-link';
    link.textContent = label;
    link.dataset.path = path;
    link.addEventListener('click', (e) => {
        e.stopPropagation();
        loadContent(path, breadcrumb);
        updateActiveLessonLink(link);
    });
    return link;
}

function updateActiveLessonLink(activeLink) {
    document.querySelectorAll('.lesson-link').forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

function createNavItem(title, subtitle, onClick) {
    const item = document.createElement('div');
    item.className = 'nav-item';
    item.innerHTML = `
        <div class="nav-item-title">${title}</div>
        <div class="nav-item-subtitle">${subtitle}</div>
    `;
    item.addEventListener('click', onClick);
    return item;
}

function createNavSubItem(title, onClick) {
    const item = document.createElement('div');
    item.className = 'nav-subitem';
    item.textContent = title;
    item.addEventListener('click', onClick);
    return item;
}

// Event listeners
function setupEventListeners() {
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    document.getElementById('sidebarToggle')?.addEventListener('click', toggleSidebar);
    
    // Quick links
    document.querySelectorAll('.quick-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const path = link.getAttribute('data-path');
            loadContent(path);
        });
    });
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('open');
}

// Content loading
async function loadContent(filePath, breadcrumbText = null, mode = 'read') {
    const contentBody = document.getElementById('contentBody');
    contentBody.innerHTML = '<div class="loading">Loading content...</div>';

    currentPath = filePath;
    updateBreadcrumb(breadcrumbText || filePath);
    updateActiveNav(filePath);

    try {
        const response = await fetch(filePath);
        if (!response.ok) {
            throw new Error(`Failed to load: ${response.statusText}`);
        }
        
        const text = await response.text();
        const isPracticeQuestion = filePath.includes('practice-questions');
        
        if (isPracticeQuestion && mode === 'quiz') {
            // Interactive quiz mode
            contentBody.innerHTML = '<div id="quizContainer"></div>';
            activateQuizMode(text, 'quizContainer');
        } else {
            // Regular reading mode
            const html = markdownToHTML(text);
            
            // Add mode toggle for practice questions
            const modeToggle = isPracticeQuestion ? `
                <div class="mode-toggle">
                    <button class="mode-btn ${mode === 'read' ? 'active' : ''}" onclick="loadContent('${filePath}', '${breadcrumbText}', 'read')">
                        📖 Read Mode
                    </button>
                    <button class="mode-btn ${mode === 'quiz' ? 'active' : ''}" onclick="loadContent('${filePath}', '${breadcrumbText}', 'quiz')">
                        ✏️ Quiz Mode
                    </button>
                </div>
            ` : '';
            
            contentBody.innerHTML = `${modeToggle}<div class="content">${html}</div>`;
        }
        
        // Update hash
        window.location.hash = encodeURIComponent(filePath);
    } catch (error) {
        contentBody.innerHTML = `
            <div class="error">
                <h3>Error Loading Content</h3>
                <p>${error.message}</p>
                <p><strong>Note:</strong> This interface requires a local web server to load markdown files.</p>
                <p>Run: <code>python -m http.server 8000</code> or <code>npx serve</code> in the project root.</p>
            </div>
        `;
    }
}

function updateBreadcrumb(text) {
    const breadcrumb = document.getElementById('breadcrumb');
    const parts = text.split(' > ');
    if (parts.length > 1) {
        breadcrumb.innerHTML = parts.map((part, i) => 
            i < parts.length - 1 
                ? `<a href="#" onclick="loadContent('${currentPath}')">${part}</a> > `
                : part
        ).join('');
    } else {
        breadcrumb.textContent = text;
    }
}

function updateActiveNav(path) {
    document.querySelectorAll('.nav-item, .nav-subitem, .lesson-link').forEach(item => {
        item.classList.remove('active');
    });
    
    // Find and highlight the active lesson link
    const allLessonLinks = document.querySelectorAll('.lesson-link');
    allLessonLinks.forEach(link => {
        const linkPath = link.getAttribute('data-path') || 
                        (link.onclick && link.onclick.toString().match(/loadContent\(['"]([^'"]+)['"]/)?.[1]);
        if (linkPath && path.includes(linkPath.split('/').pop())) {
            link.classList.add('active');
            // Expand the parent lesson group
            const lessonGroup = link.closest('.lesson-group');
            if (lessonGroup) {
                lessonGroup.classList.add('expanded');
                lessonGroup.querySelector('.lesson-toggle').textContent = '▼';
            }
        }
    });
}

// Markdown to HTML converter using marked.js
function markdownToHTML(markdown) {
    if (typeof marked !== 'undefined') {
        // Configure marked options
        marked.setOptions({
            breaks: true,
            gfm: true,
            highlight: function(code, lang) {
                if (typeof hljs !== 'undefined' && lang) {
                    try {
                        return hljs.highlight(code, { language: lang }).value;
                    } catch (err) {
                        return hljs.highlightAuto(code).value;
                    }
                }
                return code;
            }
        });
        
        let html = marked.parse(markdown);
        
        // Post-process to add classes for styling
        html = html.replace(/<table>/g, '<table class="content-table">');
        html = html.replace(/<pre><code>/g, '<pre><code class="hljs">');
        
        return html;
    } else {
        // Fallback simple converter
        let html = markdown;
        html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
        html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
        html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');
        html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
        html = html.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
        html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
        html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
        return html;
    }
}

// Hash navigation
function loadFromHash() {
    if (window.location.hash) {
        const path = decodeURIComponent(window.location.hash.substring(1));
        loadContent(path);
    }
}

window.addEventListener('hashchange', () => {
    if (window.location.hash) {
        const path = decodeURIComponent(window.location.hash.substring(1));
        loadContent(path);
    }
});

// Course/Module overviews
function showCourseOverview(courseId, course) {
    const contentBody = document.getElementById('contentBody');
    contentBody.innerHTML = `
        <div class="content">
            <h1>${course.title}</h1>
            <p><strong>Duration:</strong> ${course.duration}</p>
            <h2>Modules</h2>
            <ul>
                ${Object.entries(course.modules).map(([id, module]) => 
                    `<li><a href="#" onclick="showModuleOverview('${courseId}', '${id}', ${JSON.stringify(module).replace(/"/g, '&quot;')})">${module.title}</a></li>`
                ).join('')}
            </ul>
        </div>
    `;
    updateBreadcrumb(course.title);
}

function showModuleOverview(courseId, moduleId, module) {
    const contentBody = document.getElementById('contentBody');
    contentBody.innerHTML = `
        <div class="content">
            <h1>${module.title}</h1>
            <h2>Lessons</h2>
            <div class="module-lessons-grid">
                ${module.lessons.map(lesson => 
                    `<div class="lesson-card">
                        <h3>${lesson.title}</h3>
                        <div class="lesson-card-links">
                            ${lesson.studyGuide ? `<a href="#" onclick="loadContent('${lesson.studyGuide}', '${courseStructure[courseId].title} > ${module.title} > ${lesson.title} - Study Guide')" class="lesson-card-link">
                                <span class="link-icon">📚</span> Study Guide
                            </a>` : ''}
                            ${lesson.practice ? `<a href="#" onclick="loadContent('${lesson.practice}', '${courseStructure[courseId].title} > ${module.title} > ${lesson.title} - Practice Questions')" class="lesson-card-link">
                                <span class="link-icon">✏️</span> Practice Questions
                            </a>` : ''}
                            ${lesson.original ? `<a href="#" onclick="loadContent('${lesson.original}', '${courseStructure[courseId].title} > ${module.title} > ${lesson.title} - Original Notes')" class="lesson-card-link">
                                <span class="link-icon">📄</span> Original Notes
                            </a>` : ''}
                        </div>
                    </div>`
                ).join('')}
            </div>
        </div>
    `;
    updateBreadcrumb(`${courseStructure[courseId].title} > ${module.title}`);
}

// Bond Calculator
function showBondCalculator() {
    const contentBody = document.getElementById('contentBody');
    
    // Load calculator HTML
    fetch('web-interface/bond-calculator.html')
        .then(response => response.text())
        .then(html => {
            contentBody.innerHTML = html;
            updateBreadcrumb('Course 1 > Credit Risk and Financing > Bond Calculator');
            
            // Initialize calculator after HTML is loaded
            setTimeout(() => {
                if (window.bondCalculator) {
                    bondCalculator.setupEventListeners();
                    bondCalculator.calculateBondPrice();
                    bondCalculator.calculateYTM();
                }
            }, 100);
        })
        .catch(error => {
            contentBody.innerHTML = `
                <div class="error">
                    <h3>Error Loading Calculator</h3>
                    <p>${error.message}</p>
                    <p>Make sure you're running a local web server.</p>
                </div>
            `;
        });
}

// Make functions globally available
// Bond Calculator
function showBondCalculator() {
    const contentBody = document.getElementById('contentBody');
    
    // Load calculator HTML
    fetch('web-interface/bond-calculator.html')
        .then(response => response.text())
        .then(html => {
            contentBody.innerHTML = html;
            updateBreadcrumb('Course 1 > Credit Risk and Financing > Bond Calculator');
            
            // Initialize calculator after HTML is loaded
            setTimeout(() => {
                if (window.bondCalculator) {
                    bondCalculator.setupEventListeners();
                    bondCalculator.calculateBondPrice();
                    bondCalculator.calculateYTM();
                }
            }, 100);
        })
        .catch(error => {
            contentBody.innerHTML = `
                <div class="error">
                    <h3>Error Loading Calculator</h3>
                    <p>${error.message}</p>
                    <p>Make sure you're running a local web server.</p>
                </div>
            `;
        });
}

function switchCalculatorTab(tab) {
    // Hide all panels
    document.querySelectorAll('.calculator-panel').forEach(panel => {
        panel.classList.remove('active');
    });
    
    // Remove active from all tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected panel
    document.getElementById(tab === 'price' ? 'priceCalculator' : 'ytmCalculator').classList.add('active');
    
    // Activate selected tab
    event.target.classList.add('active');
    
    // Recalculate if needed
    if (tab === 'price') {
        bondCalculator.calculateBondPrice();
    } else {
        bondCalculator.calculateYTM();
    }
}

// Interest Calculator function
function showInterestCalculator() {
    const contentBody = document.getElementById('contentBody');
    
    // Load calculator HTML
    fetch('web-interface/interest-calculator.html')
        .then(response => response.text())
        .then(html => {
            contentBody.innerHTML = html;
            updateBreadcrumb('Course 1 > Credit Risk and Financing > Interest Calculator');
            
            // Load calculator script if not already loaded
            if (!document.querySelector('script[src="web-interface/interest-calculator.js"]')) {
                const script = document.createElement('script');
                script.src = 'web-interface/interest-calculator.js';
                script.onload = () => {
                    // Ensure calculator is available globally
                    if (window.interestCalculator) {
                        console.log('Interest calculator loaded');
                    }
                };
                document.body.appendChild(script);
            } else {
                // Script already loaded, ensure it's available
                if (window.interestCalculator) {
                    console.log('Interest calculator already loaded');
                }
            }
        })
        .catch(error => {
            contentBody.innerHTML = `
                <div class="error">
                    <h3>Error Loading Calculator</h3>
                    <p>${error.message}</p>
                    <p>Make sure you're running a local web server.</p>
                </div>
            `;
        });
}

// Make functions globally available
window.loadContent = loadContent;
window.showModuleOverview = showModuleOverview;
window.showBondCalculator = showBondCalculator;
window.showInterestCalculator = showInterestCalculator;
window.switchCalculatorTab = switchCalculatorTab;

