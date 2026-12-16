/*----------------------------------------------
        Element References
----------------------------------------------*/ 
const projectCategory = document.getElementById("project-category");

const navTitle = document.getElementById("nav-title");

const projectTitle = document.getElementById("project-title");

const shortDescription = document.getElementById("short-description");

const longDescription = document.getElementById("long-description");

const livePrevLink = document.getElementById("live-preview-link");

const githubRepoLink = document.getElementById("github-repo-link");

const apiRefLink = document.getElementById("api-ref-link");

const caseStudyHeroImg = document.getElementById("case-study-hero-img");

const projectMeta = document.querySelector("#project-meta");

const techPills = document.querySelector("#technology-pills");

const metricsGrid = document.querySelector("#metrics-grid");

const problemTitle = document.getElementById("problem-title");

const problem = document.querySelector("#problem");

const solutionTitle = document.getElementById("solution-title");

const solution = document.querySelector("#solution");

const overviewHeading = document.getElementById("overview-heading")

const projectOverview = document.getElementById("overview");

const featureGrid = document.querySelector("#features-grid");

const languageList = document.querySelector("#language-list");

const frameworkList = document.querySelector("#framework-list");

const databaseList = document.querySelector("#database-list");

const authList = document.querySelector("#authentication-list");

const toolsList = document.querySelector("#tools-list");

const challengeSoluGrid = document.querySelector("#challenge-grid");

const contributionsList = document.querySelector("#contributions-list");

const lessonsList = document.querySelector("#lessons-list");

const futureGrid = document.querySelector("#future-grid");

const architectureType = document.getElementById("architecture-type");

const architectureDescription = document.querySelector("#architecture-description");

const architectureDesignImg = document.querySelector("#architecture-image");

const footerTitle = document.getElementById("footer-title");

const footerProjectDescription = document.getElementById("project-small-desc");

const projectYear = document.querySelector("#year");


// Data Searching
const urlparams = new URLSearchParams(window.location.search);

const projectId = urlparams.get("project");

const currentProject = projectData[projectId];

if (currentProject) {
    console.log(
        `Loading ${currentProject.title} case study page...`
    );
    
}


/*----------------------------------------------
    Project Information
----------------------------------------------*/
function renderProjectInfo() {
    projectCategory.textContent = currentProject.category;
    
    navTitle.textContent = currentProject.title;

    projectTitle.textContent = currentProject.title;
    
    shortDescription.textContent = currentProject.shortDescription;
    
    longDescription.textContent = currentProject.longDescription;
    
    problemTitle.textContent = currentProject.problemTitle;
    
    problem.textContent = currentProject.problem;

    solutionTitle.textContent = currentProject.solutionTitle;
    
    solution.textContent = currentProject.solution;
    
    overviewHeading.textContent = currentProject.overviewHeading;
    
    projectOverview.textContent = currentProject.overview;

    architectureType.textContent = currentProject.architectureType;
    
    architectureDescription.innerHTML = currentProject.architectureDescription;
    
    architectureDesignImg.src = currentProject.architectureImage;
    
    architectureDesignImg.alt = currentProject.architectureDesignImgAltText;
}


/*----------------------------------------------
            Project MetaData
----------------------------------------------*/
function renderProjectMetaData() {
    const metaData = [
        {
            label: "Project Status",
            value: currentProject.status
        },
        {
            label: "Primary Role",
            value: currentProject.role
        },
        {
            label: "Duration",
            value: currentProject.duration
        },
        {
            label: "Project Type",
            value: currentProject.projectType
        }
    ];
    
    projectMeta.innerHTML = "";
    
    metaData.forEach(item => {
        const metaCard = document.createElement("div");
        metaCard.classList.add("meta-card");
        
        metaCard.innerHTML = `
        <span class="meta-label">${item.label}</span>
        <span class="meta-value">${item.value}</span>
        `;

        projectMeta.appendChild(metaCard);
    });
}


/*----------------------------------------------
    Project Links
----------------------------------------------*/
function renderProjectLinks() {
    if (currentProject.github) {

        githubRepoLink.href = currentProject.github;
        githubRepoLink.target = "_blank";
        githubRepoLink.rel = "noopener noreferrer";

    } else {

        githubRepoLink.setAttribute("aria-disabled", "true");
        githubRepoLink.classList.add('disabled-cta');

    }
    
    if (currentProject.liveDemo) {

        livePrevLink.href = currentProject.liveDemo;
        livePrevLink.target = "_blank";
        livePrevLink.rel = "noopener noreferrer";

    } else {

        livePrevLink.setAttribute("aria-disabled", "true");
        livePrevLink.classList.add("disabled-cta");
        livePrevLink.style.display = "none";

    }

    if (currentProject.apiReference) {

        apiRefLink.href = currentProject.apiReference;
        apiRefLink.target = "_blank";
        apiRefLink.rel = "noopener noreferrer";

    } else {

        
        apiRefLink.setAttribute("aria-disabled", "true");
        apiRefLink.classList.add("disabled-cta");
        apiRefLink.style.display = "none";

    }

    // Styles Manipulation on link availability
    if (livePrevLink && githubRepoLink && apiRefLink) {
        
        livePrevLink.classList.add("main");

        githubRepoLink.classList.add("minor");
        apiRefLink.classList.add("minor");
    }
    
    if (!livePrevLink && githubRepoLink || apiRefLink) {
        
        githubRepoLink.classList.add("main");
        apiRefLink.classList.add("minor");
    }
}


/*----------------------------------------------
    Technology Pills
----------------------------------------------*/
function renderTechPills() {
    
    techPills.innerHTML = "";
    
    currentProject.technologies.forEach(technology => {
        
        const pill = document.createElement("span");
        pill.classList.add("tech-pill");
        pill.textContent = technology;

        techPills.appendChild(pill);

    });
}


/*----------------------------------------------
    Metrics Grid
----------------------------------------------*/
function renderProjectMetrics() {
    
    metricsGrid.innerHTML = "";
    
    currentProject.metrics.forEach(metric => {
        
        const metricCard = document.createElement("div");
        metricCard.classList.add("metric-card");

        const metricCardTitle = document.createElement("p");
        metricCardTitle.classList.add("metric-title");
        metricCardTitle.textContent = metric.title;
        
        const metricCardDescription = document.createElement("h3");
        metricCardDescription.classList.add("metric-card-descritpion");
        metricCardDescription.textContent = metric.value;
        
        metricCard.append(metricCardTitle, metricCardDescription);
        
        metricsGrid.appendChild(metricCard);
        
    });
}


/*----------------------------------------------
        Features Grid
----------------------------------------------*/
function renderProjectFeature() {
    
    featureGrid.innerHTML = "";
    
    currentProject.features.forEach(feature => {
        
        const featureCard = document.createElement("div");
        featureCard.classList.add("feature-card");
        
        const featureCardTitle = document.createElement("h3");
        featureCardTitle.classList.add("feature-card-title");
        featureCardTitle.textContent = feature.title;
        
        const featureCardDescription = document.createElement("p");
        featureCardDescription.classList.add("feature-card-description");
        featureCardDescription.textContent = feature.description;

        featureCard.appendChild(featureCardTitle);
        featureCard.appendChild(featureCardDescription);
        
        featureGrid.appendChild(featureCard);
        
    });
    
}


/*----------------------------------------------
        Stack - Programming Language
----------------------------------------------*/
function renderProjectProgLangList() {
    
    languageList.innerHTML = "";

    currentProject.stack.language.forEach(lang => {

        const langListItem = document.createElement("span");
        langListItem.classList.add("stack-pill");
        langListItem.textContent = lang;
        
        languageList.appendChild(langListItem);
        
    });
    
}


/*----------------------------------------------
        Stack Frameworks 
----------------------------------------------*/
function renderProjectStackFramework() {
    
    frameworkList.innerHTML = "";

    currentProject.stack.framework.forEach(fw => {

        const frameworkItem = document.createElement("span");
        frameworkItem.classList.add("stack-pill");
        frameworkItem.textContent = fw;

        frameworkList.appendChild(frameworkItem);

    });

}


/*----------------------------------------------
        Stack Database 
----------------------------------------------*/
function renderProjectStackDB() {
    
    databaseList.innerHTML = "";

    currentProject.stack.database.forEach(db => {

        const databaseItem = document.createElement("span");
        databaseItem.classList.add("stack-pill");
        databaseItem.textContent = db;

        databaseList.appendChild(databaseItem);

    });

}


/*----------------------------------------------
        Stack Auth 
----------------------------------------------*/
function renderProjectStackAuth() {
    
    authList.innerHTML = "";

    currentProject.stack.authentication.forEach(auth => {

        const authItem = document.createElement("span");
        authItem.classList.add("stack-pill");
        authItem.textContent = auth;

        authList.appendChild(authItem);

    });

}


/*----------------------------------------------
        Stack Auth 
----------------------------------------------*/
function renderProjectStackTools() {
    
    toolsList.innerHTML = "";
    
    currentProject.stack.tools.forEach(tool => {
        
        const toolItem = document.createElement("span");
        toolItem.classList.add("stack-pill");
        toolItem.textContent = tool;

        toolsList.appendChild(toolItem);
        
    });
    
}


/*----------------------------------------------
        Challenge - Solution Grid 
----------------------------------------------*/
function renderProjectChalSol() {
    
    challengeSoluGrid.innerHTML = "";
    
    currentProject.challenges.forEach(challenge => {
        
        const chalSoluWrapper = document.createElement("div");
        chalSoluWrapper.classList.add("chal-solu-wrapper");
        
        const challengeCard = document.createElement("div");
        challengeCard.classList.add("challenge-card");
        
        const challengeTitle = document.createElement("h3");
        challengeTitle.textContent = "Challenge";
        
        
        const challengeDetails = document.createElement("p");
        challengeDetails.classList.add("chal-details");
        challengeDetails.textContent = challenge.challenge;
        
        challengeCard.append(
            challengeTitle,
            challengeDetails
        );
        
        const solutionCard = document.createElement("div");
        solutionCard.classList.add("sol-card");
        
        const solutionTitle = document.createElement("h3");
        solutionTitle.textContent = "Solution";

        const solutionDetails = document.createElement("p");
        solutionDetails.textContent = challenge.solution;
        solutionDetails.classList.add("solu-details");
        
        solutionCard.append(
            solutionTitle,
            solutionDetails
        );
        
        chalSoluWrapper.append(
            challengeCard,
            solutionCard
        );
        
        challengeSoluGrid.appendChild(chalSoluWrapper);
        
    });
    
}


/*----------------------------------------------
        Project Contributions 
----------------------------------------------*/
function renderProjectContributions() {
    
    contributionsList.innerHTML = "";
    
    currentProject.contributions.forEach(contribution => {
        
        const contributionItem = document.createElement("li");
        contributionItem.classList.add("contribution-item");
        
        contributionItem.textContent = contribution;
        
        contributionsList.appendChild(contributionItem);

    });

}


/*----------------------------------------------
        Project Contributions 
----------------------------------------------*/
function renderProjectLessons() {
    
    lessonsList.innerHTML = "";
    
    currentProject.lessons.forEach(lesson => {
        
        const lessonsItem = document.createElement("li");
        lessonsItem.classList.add("lessons-item");
        
        lessonsItem.textContent = lesson;
        
        lessonsList.appendChild(lessonsItem);

    });

}


/*----------------------------------------------
        Project Future Improvements 
----------------------------------------------*/
function renderFutureImprovements() {

    futureGrid.innerHTML = "";

    currentProject.futureImprovements.forEach((improvement, index) => {

        const improvementCard = document.createElement("div");
        improvementCard.classList.add("improvement-card");

        const improvementTitle = document.createElement("h3");
        improvementTitle.classList.add("improvement-title");
        improvementTitle.textContent = improvement.title;

        const improvementDescription = document.createElement("p");
        improvementDescription.classList.add("improvement-description");
        improvementDescription.textContent = improvement.description;

        improvementCard.append(
            improvementTitle,
            improvementDescription
        );

        futureGrid.appendChild(improvementCard);

    });

}


/*----------------------------------------------
        Project Year
----------------------------------------------*/
function renderProjectFooterDetails() {
    footerTitle.textContent = currentProject.title;
    footerProjectDescription.textContent = currentProject.shortDescription;
    projectYear.textContent = currentProject.year;
}


/*----------------------------------------------
        Projects Navigations
----------------------------------------------*/
const prevProjectBtn = document.querySelector("#previous-project-btn");
const nextProjectBtn = document.querySelector("#next-project-btn");

function renderProjectNav() {

    // const projectIds = projectData.map(project => project.id);
    const projectIds = Object.keys(projectData);
    const currentIndex = projectIds.indexOf(projectId);

    prevProjectBtn.disabled = false;
    nextProjectBtn.disabled = false;

    prevProjectBtn.classList.remove("disabled");
    nextProjectBtn.classList.remove("disabled");


    if (currentIndex === -1) {
        
        prevProjectBtn.disabled = true;
        nextProjectBtn.disabled = true;
        
        prevProjectBtn.classList.add("disabled");
        nextProjectBtn.classList.add("disabled");
        
        return;
    }
    
    if (currentIndex === 0) {
        
        prevProjectBtn.disabled = true;
        prevProjectBtn.classList.add("disabled");
        
    }
    
    if (currentIndex === projectIds.length - 1) {
        
        nextProjectBtn.disabled = true;
        nextProjectBtn.classList.add("disabled");

    }
    
    const prevIndex = (currentIndex - 1 + projectIds.length) % projectIds.length;
    const nextIndex = (currentIndex + 1) % projectIds.length;

    const prevProjectId = projectIds[prevIndex];
    const nextProjectId = projectIds[nextIndex];

    const prevProject = projectData[prevProjectId];
    const nextProject = projectData[nextProjectId];

    prevProjectBtn.addEventListener("click", () => {
        
        console.log("Previous Project Button Clicked!");

        window.location.href = `case_study.html?project=${prevProjectId}#hero`;
        
    });
    
    nextProjectBtn.addEventListener("click", () => {
        
        console.log("Next Project Button Clicked!");
        
        window.location.href = `case_study.html?project=${nextProjectId}#hero`;
        
    });
}


/*----------------------------------------------
        On Page Load Functionalites
----------------------------------------------*/
document.addEventListener('DOMContentLoaded', () => {
    /*-----------------------------------------------
            Theme Fetching
    -----------------------------------------------*/ 
    const theme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', theme);


    /*-----------------------------------------------
            Stroll Reveal
    -----------------------------------------------*/ 
    const revealElements = document.querySelectorAll(".reveal");
    const revealObjects = new IntersectionObserver((entries) => {

        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); });

    }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });
    revealElements.forEach(el => revealObjects.observe(el));


    /*-----------------------------------------------
            Active Tab Functionality
    -----------------------------------------------*/ 
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll("nav ul li a");
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => link.classList.remove("active"));
                
                const id = entry.target.getAttribute("id");
                const activeLink = document.querySelector(`nav ul li a[href="#${id}"]`);
                if (activeLink) activeLink.classList.add("active");
            }
        });
    }, {
        threshold: 0.4
    });
    
    sections.forEach(section => observer.observe(section));


    /*-----------------------------------------------
            Hamburger Fucntionality
    -----------------------------------------------*/
    const hamburger = document.querySelector('.hamburger-icon');
    const nav = document.querySelector("nav ul");
    
    hamburger.addEventListener("click", () => {
        nav.classList.toggle('active');
        hamburger.innerHTML = nav.classList.contains('active') ? '✕' : '&#9776;';
    });
    
    document.querySelectorAll('nav ul li a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            hamburger.innerHTML = '&#9776;';
        });
    });

    
    /*-----------------------------------------------
            Functions Call
    -----------------------------------------------*/ 
    renderProjectInfo();
    renderProjectMetaData();
    renderProjectLinks();
    renderTechPills();
    renderProjectMetrics();
    renderProjectFeature();
    renderProjectProgLangList();
    renderProjectStackFramework();
    renderProjectStackDB();
    renderProjectStackAuth();
    renderProjectStackTools();
    renderProjectChalSol();
    renderProjectContributions();
    renderProjectLessons();
    renderFutureImprovements();
    renderProjectFooterDetails();
    renderProjectNav();
});
