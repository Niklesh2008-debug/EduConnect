// EduConnect - script.js
// I used JavaScript to make the site interactive

// ---- NAVBAR HAMBURGER ----

var hamburger = document.getElementById("hamburger");
var navLinks = document.getElementById("navLinks");
var navBtn = document.getElementById("navBtn");

if (hamburger) {
    hamburger.addEventListener("click", function () {
        navLinks.classList.toggle("open");
        if (navBtn) navBtn.classList.toggle("open");
    });
}

// highlight the current page link
var currentPage = window.location.pathname.split("/").pop();
var allLinks = document.querySelectorAll(".navbar ul li a");

allLinks.forEach(function (link) {
    if (link.getAttribute("href") === currentPage) {
        link.style.color = "#f5a623";
    }
});

// ---- TOAST MESSAGE ----

function showToast(message) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.style.display = "block";
    setTimeout(function () {
        toast.style.display = "none";
    }, 3000);
}

// ---- COURSES DATA ----
// I stored all courses in an array like we learned in class

var courses = [
    {
        id: 1,
        title: "Full Stack Web Development",
        category: "Development",
        instructor: "Dr. Priya Sharma",
        level: "Intermediate",
        duration: "12 weeks",
        lessons: 48,
        students: 3240,
        rating: 4.9,
        price: 4999,
        description: "Learn HTML, CSS, JavaScript, React and Node.js from scratch and build real projects.",
        icon: "💻",
        color: "#e8f0fe"
    },
    {
        id: 2,
        title: "UI/UX Design",
        category: "Design",
        instructor: "Arjun Mehta",
        level: "Beginner",
        duration: "8 weeks",
        lessons: 32,
        students: 2180,
        rating: 4.8,
        price: 3499,
        description: "Learn Figma and design thinking to create beautiful and user-friendly digital products.",
        icon: "🎨",
        color: "#fff3e0"
    },
    {
        id: 3,
        title: "Data Science with Python",
        category: "Data Science",
        instructor: "Dr. Kavitha Nair",
        level: "Intermediate",
        duration: "14 weeks",
        lessons: 56,
        students: 4100,
        rating: 4.9,
        price: 5999,
        description: "Learn Python, Pandas, NumPy and machine learning to analyze data and build models.",
        icon: "📊",
        color: "#e8f5e9"
    },
    {
        id: 4,
        title: "Digital Marketing",
        category: "Marketing",
        instructor: "Riya Kapoor",
        level: "Beginner",
        duration: "6 weeks",
        lessons: 24,
        students: 1850,
        rating: 4.7,
        price: 2999,
        description: "Learn SEO, social media marketing, Google Ads and email campaigns from scratch.",
        icon: "📱",
        color: "#fce4ec"
    },
    {
        id: 5,
        title: "Cloud Computing & AWS",
        category: "Development",
        instructor: "Vikram Reddy",
        level: "Advanced",
        duration: "10 weeks",
        lessons: 40,
        students: 1560,
        rating: 4.8,
        price: 5499,
        description: "Deploy apps on AWS, learn EC2, S3, Lambda and how to manage cloud infrastructure.",
        icon: "☁️",
        color: "#e3f2fd"
    },
    {
        id: 6,
        title: "Product Management",
        category: "Business",
        instructor: "Neha Gupta",
        level: "Beginner",
        duration: "8 weeks",
        lessons: 36,
        students: 1320,
        rating: 4.6,
        price: 3999,
        description: "Learn how to build products, manage teams and talk to stakeholders in the real world.",
        icon: "📋",
        color: "#fff8e1"
    }
];

// ---- MENTORS DATA ----

var mentors = [
    {
        id: 1,
        name: "Dr. Priya Sharma",
        role: "Web Development Instructor",
        bio: "10+ years of experience. Previously worked at Google and Flipkart. Loves teaching coding to beginners.",
        avatar: "👩‍💻",
        skills: ["HTML", "CSS", "React", "Node.js"],
        students: 8400,
        rating: 4.9,
        courses: 3
    },
    {
        id: 2,
        name: "Arjun Mehta",
        role: "UI/UX Design Instructor",
        bio: "Award-winning designer with 8 years of experience. Has worked with startups and big companies.",
        avatar: "👨‍🎨",
        skills: ["Figma", "Adobe XD", "Prototyping", "User Research"],
        students: 3160,
        rating: 4.8,
        courses: 2
    },
    {
        id: 3,
        name: "Dr. Kavitha Nair",
        role: "Data Science Instructor",
        bio: "PhD from IIT Bombay. Has published many research papers. Former data scientist at Amazon.",
        avatar: "👩‍🔬",
        skills: ["Python", "Machine Learning", "TensorFlow", "SQL"],
        students: 6800,
        rating: 4.9,
        courses: 2
    },
    {
        id: 4,
        name: "Vikram Reddy",
        role: "Cloud & DevOps Instructor",
        bio: "AWS certified architect with 9 years of experience. Has helped 50+ companies move to the cloud.",
        avatar: "👨‍💼",
        skills: ["AWS", "Docker", "Kubernetes", "Linux"],
        students: 1560,
        rating: 4.8,
        courses: 1
    },
    {
        id: 5,
        name: "Riya Kapoor",
        role: "Digital Marketing Instructor",
        bio: "Runs her own digital marketing agency. Has grown many brands from zero to millions online.",
        avatar: "👩‍💼",
        skills: ["SEO", "Google Ads", "Instagram", "Analytics"],
        students: 1850,
        rating: 4.7,
        courses: 1
    },
    {
        id: 6,
        name: "Neha Gupta",
        role: "Product Management Instructor",
        bio: "Product lead at a big startup. Has coached over 200 students into product management roles.",
        avatar: "👩‍🏫",
        skills: ["Agile", "Roadmapping", "User Stories", "OKRs"],
        students: 1320,
        rating: 4.6,
        courses: 1
    }
];

// ---- RENDER COURSES FUNCTION ----

function renderCourses(list, containerId) {
    var container = document.getElementById(containerId);
    if (!container) return;

    if (list.length === 0) {
        container.innerHTML = "<p style='text-align:center; color:#999; padding:40px;'>No courses found. Try a different search.</p>";
        return;
    }

    var html = "";

    for (var i = 0; i < list.length; i++) {
        var c = list[i];
        html += `
            <div class="card">
                <div class="card-img" style="background-color: ${c.color}">
                    ${c.icon}
                </div>
                <div class="card-body">
                    <span class="card-tag">${c.category}</span>
                    <h3>${c.title}</h3>
                    <p>${c.description}</p>
                    <p style="font-size:13px; color:#555;">👨‍🏫 ${c.instructor} &nbsp;|&nbsp; ${c.level}</p>
                    <div class="card-meta">
                        <span>⏱ ${c.duration}</span>
                        <span>📚 ${c.lessons} lessons</span>
                        <span>👥 ${c.students.toLocaleString()}</span>
                    </div>
                    <div style="margin-top:6px;">
                        <span class="stars">★★★★★</span>
                        <span style="font-size:12px; color:#555;">${c.rating}</span>
                    </div>
                </div>
                <div class="card-footer">
                    <span class="card-price">₹${c.price.toLocaleString()}</span>
                    <a href="register.html" class="btn btn-yellow" style="font-size:13px; padding:7px 15px;">Enroll</a>
                </div>
            </div>
        `;
    }

    container.innerHTML = html;
}

// ---- RENDER MENTORS FUNCTION ----

function renderMentors(list, containerId) {
    var container = document.getElementById(containerId);
    if (!container) return;

    var html = "";

    for (var i = 0; i < list.length; i++) {
        var m = list[i];

        var skillsHtml = "";
        for (var j = 0; j < m.skills.length; j++) {
            skillsHtml += `<span style="background:#eee; color:#555; font-size:11px; padding:3px 8px; border-radius:20px; margin:2px; display:inline-block;">${m.skills[j]}</span>`;
        }

        html += `
            <div class="card" style="text-align:center;">
                <div style="background-color:#1a1a2e; padding:20px; font-size:55px;">
                    ${m.avatar}
                </div>
                <div class="card-body">
                    <h3>${m.name}</h3>
                    <p style="color:#f5a623; font-size:13px; font-weight:bold; margin-bottom:8px;">${m.role}</p>
                    <p>${m.bio}</p>
                    <div style="margin:10px 0;">${skillsHtml}</div>
                    <div style="display:flex; justify-content:center; gap:20px; margin-top:12px; border-top:1px solid #eee; padding-top:12px;">
                        <div>
                            <div style="font-size:17px; font-weight:bold; color:#1a1a2e;">${m.courses}</div>
                            <div style="font-size:11px; color:#999;">Courses</div>
                        </div>
                        <div>
                            <div style="font-size:17px; font-weight:bold; color:#1a1a2e;">${m.students.toLocaleString()}</div>
                            <div style="font-size:11px; color:#999;">Students</div>
                        </div>
                        <div>
                            <div style="font-size:17px; font-weight:bold; color:#1a1a2e;">${m.rating}★</div>
                            <div style="font-size:11px; color:#999;">Rating</div>
                        </div>
                    </div>
                    <a href="register.html" class="btn btn-outline" style="margin-top:15px; font-size:13px; padding:7px 18px;">View Courses</a>
                </div>
            </div>
        `;
    }

    container.innerHTML = html;
}

// ---- FORM VALIDATION ----

function validateForm() {
    var form = document.getElementById("registerForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        var isValid = true;

        // check each required field
        var requiredFields = form.querySelectorAll("[required]");
        requiredFields.forEach(function (field) {
            field.classList.remove("error");
            if (field.value.trim() === "") {
                field.classList.add("error");
                isValid = false;
            }
        });

        // check email format
        var emailField = document.getElementById("email");
        if (emailField && emailField.value !== "") {
            var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailField.value)) {
                emailField.classList.add("error");
                isValid = false;
            }
        }

        if (!isValid) {
            showToast("Please fill in all required fields correctly.");
            return;
        }

        // if everything is okay
        document.getElementById("registerForm").style.display = "none";
        document.getElementById("successMsg").style.display = "block";
        showToast("Registration successful!");
    });
}

// run form validation when page loads
document.addEventListener("DOMContentLoaded", function () {
    validateForm();
});
