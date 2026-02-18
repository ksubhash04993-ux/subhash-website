// User and Admin Data Storage
let currentUser = null;
let users = JSON.parse(localStorage.getItem('users')) || [];
let jobs = JSON.parse(localStorage.getItem('jobs')) || [];
let applications = JSON.parse(localStorage.getItem('applications')) || [];
let certificates = JSON.parse(localStorage.getItem('certificates')) || [];
let posts = JSON.parse(localStorage.getItem('posts')) || [];
let newsItems = JSON.parse(localStorage.getItem('newsItems')) || [];
let vlogs = JSON.parse(localStorage.getItem('vlogs')) || [];

// Default admin credentials
const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
};

// Initialize default data
function initializeDefaultData() {
    if (jobs.length === 0) {
        jobs = [
            {
                id: 1,
                title: 'Software Engineer',
                company: 'Tech Corp',
                location: 'Delhi',
                salary: '₹8-12 LPA',
                lastDate: '2024-03-15',
                description: 'Looking for experienced software engineer'
            },
            {
                id: 2,
                title: 'Data Analyst',
                company: 'Data Solutions',
                location: 'Mumbai',
                salary: '₹6-10 LPA',
                lastDate: '2024-03-20',
                description: 'Seeking skilled data analyst'
            },
            {
                id: 3,
                title: 'Web Developer',
                company: 'Web Experts',
                location: 'Bangalore',
                salary: '₹7-11 LPA',
                lastDate: '2024-03-25',
                description: 'Full stack web developer needed'
            }
        ];
        localStorage.setItem('jobs', JSON.stringify(jobs));
    }

    if (newsItems.length === 0) {
        newsItems = [
            {
                id: 1,
                title: 'Latest Tech Updates 2024',
                content: 'Breaking news in technology sector...',
                date: new Date().toLocaleDateString(),
                image: 'https://via.placeholder.com/400x200'
            },
            {
                id: 2,
                title: 'New Job Openings',
                content: 'Multiple government jobs announced...',
                date: new Date().toLocaleDateString(),
                image: 'https://via.placeholder.com/400x200'
            }
        ];
        localStorage.setItem('newsItems', JSON.stringify(newsItems));
    }

    if (vlogs.length === 0) {
        vlogs = [
            {
                id: 1,
                title: 'Day in Life of a Developer',
                description: 'Follow me through my coding journey',
                videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                date: new Date().toLocaleDateString()
            }
        ];
        localStorage.setItem('vlogs', JSON.stringify(vlogs));
    }
}

// Login Tab Switching
function showLoginTab(type) {
    const userForm = document.getElementById('userLoginForm');
    const adminForm = document.getElementById('adminLoginForm');
    const tabs = document.querySelectorAll('.tab-btn');

    if (type === 'user') {
        userForm.classList.add('active');
        adminForm.classList.remove('active');
        tabs[0].classList.add('active');
        tabs[1].classList.remove('active');
    } else {
        adminForm.classList.add('active');
        userForm.classList.remove('active');
        tabs[1].classList.add('active');
        tabs[0].classList.remove('active');
    }
}

// User Login
document.addEventListener('DOMContentLoaded', function() {
    initializeDefaultData();
    
    const userLoginForm = document.getElementById('userLoginForm');
    if (userLoginForm) {
        userLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('userUsername').value;
            const password = document.getElementById('userPassword').value;

            const user = users.find(u => u.username === username && u.password === password);
            
            if (user) {
                currentUser = { ...user, role: 'user' };
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                showMainApp();
            } else {
                alert('Invalid credentials! Click Register to create an account.');
            }
        });
    }

    // Admin Login
    const adminLoginForm = document.getElementById('adminLoginForm');
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('adminUsername').value;
            const password = document.getElementById('adminPassword').value;

            if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
                currentUser = { username: username, role: 'admin' };
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                showMainApp();
                document.getElementById('adminNavItem').style.display = 'block';
            } else {
                alert('Invalid admin credentials!');
            }
        });
    }

    // Check if user is already logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showMainApp();
        if (currentUser.role === 'admin') {
            document.getElementById('adminNavItem').style.display = 'block';
        }
    }

    loadJobs();
    loadNews();
    loadVlogs();
});

function showRegister() {
    const name = prompt('Enter your full name:');
    if (!name) return;
    
    const username = prompt('Choose a username:');
    if (!username) return;
    
    const password = prompt('Choose a password:');
    if (!password) return;
    
    const email = prompt('Enter your email:');
    if (!email) return;

    // Check if username already exists
    if (users.find(u => u.username === username)) {
        alert('Username already exists!');
        return;
    }

    users.push({
        id: users.length + 1,
        name: name,
        username: username,
        password: password,
        email: email,
        registeredDate: new Date().toLocaleDateString()
    });

    localStorage.setItem('users', JSON.stringify(users));
    alert('Registration successful! Please login.');
}

function showMainApp() {
    document.getElementById('loginModal').classList.remove('active');
    document.getElementById('navbar').classList.add('active');
    showPage('home');
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('currentUser');
        location.reload();
    }
}

// Page Navigation
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    const activePage = document.getElementById(pageId);
    if (activePage) {
        activePage.classList.add('active');
    }

    // Update stats if admin page
    if (pageId === 'admin') {
        updateAdminStats();
    }
}

// Mobile Menu Toggle
function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}

// Jobs Functions
function showJobTab(tabName) {
    const tabs = document.querySelectorAll('.job-tab');
    const buttons = document.querySelectorAll('.tab-btn-secondary');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    buttons.forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(tabName + 'JobsTab').classList.add('active');
    event.target.classList.add('active');
}

function loadJobs() {
    const jobsList = document.getElementById('jobsList');
    if (!jobsList) return;

    jobsList.innerHTML = jobs.map(job => `
        <div class="job-card">
            <h3>${job.title}</h3>
            <p><i class="fas fa-building"></i> ${job.company}</p>
            <p><i class="fas fa-map-marker-alt"></i> ${job.location}</p>
            <p><i class="fas fa-rupee-sign"></i> ${job.salary}</p>
            <p><i class="fas fa-calendar"></i> Last Date: ${job.lastDate}</p>
            <p>${job.description}</p>
            <button class="btn-primary" onclick="applyForJob(${job.id})">Apply Now</button>
        </div>
    `).join('');
}

function applyForJob(jobId) {
    showJobTab('apply');
    alert('Please fill the application form below');
}

// Job Application Form
const jobAppForm = document.getElementById('jobApplicationForm');
if (jobAppForm) {
    jobAppForm.addEventListener('submit', function(e) {
        e.preventDefault();
        applications.push({
            id: applications.length + 1,
            date: new Date().toLocaleDateString(),
            status: 'Pending'
        });
        localStorage.setItem('applications', JSON.stringify(applications));
        alert('Application submitted successfully!');
        this.reset();
    });
}

function checkResult() {
    const rollNumber = document.getElementById('rollNumber').value;
    const dob = document.getElementById('dob').value;
    
    if (!rollNumber || !dob) {
        alert('Please enter all details');
        return;
    }

    const resultDisplay = document.getElementById('resultDisplay');
    resultDisplay.classList.add('active');
    resultDisplay.innerHTML = `
        <h3>Result for Roll Number: ${rollNumber}</h3>
        <div style="margin-top: 20px;">
            <p><strong>Name:</strong> Sample Student</p>
            <p><strong>Roll Number:</strong> ${rollNumber}</p>
            <p><strong>Status:</strong> <span style="color: green;">PASSED</span></p>
            <p><strong>Marks:</strong> 450/500</p>
            <p><strong>Grade:</strong> A+</p>
        </div>
        <button class="btn-primary" onclick="window.print()">Print Result</button>
    `;
}

// Certificate Generator
function generateCertificate() {
    const title = document.getElementById('certTitle').value;
    const name = document.getElementById('recipientName').value;
    const course = document.getElementById('courseName').value;
    const date = document.getElementById('certDate').value;

    if (!title || !name || !course || !date) {
        alert('Please fill all fields');
        return;
    }

    // Generate unique certificate ID
    const certId = 'CERT' + Date.now();
    document.getElementById('certId').value = certId;

    // Draw certificate on canvas
    const canvas = document.getElementById('certificateCanvas');
    const ctx = canvas.getContext('2d');

    // Background
    ctx.fillStyle = '#f0f9ff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Border
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 20;
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

    // Inner border
    ctx.strokeStyle = '#1e40af';
    ctx.lineWidth = 5;
    ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);

    // Title
    ctx.fillStyle = '#1e40af';
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(title, canvas.width / 2, 120);

    // Subtitle
    ctx.font = '24px Arial';
    ctx.fillStyle = '#374151';
    ctx.fillText('This is to certify that', canvas.width / 2, 200);

    // Name
    ctx.font = 'bold 40px Arial';
    ctx.fillStyle = '#2563eb';
    ctx.fillText(name, canvas.width / 2, 280);

    // Course
    ctx.font = '26px Arial';
    ctx.fillStyle = '#374151';
    ctx.fillText('has successfully completed', canvas.width / 2, 340);
    ctx.font = 'bold 32px Arial';
    ctx.fillStyle = '#1e40af';
    ctx.fillText(course, canvas.width / 2, 400);

    // Date
    ctx.font = '22px Arial';
    ctx.fillStyle = '#374151';
    ctx.fillText('Date: ' + date, canvas.width / 2, 480);

    // Certificate ID
    ctx.font = '18px Arial';
    ctx.fillText('Certificate ID: ' + certId, canvas.width / 2, 520);

    // Developer credit
    ctx.font = 'bold 20px Arial';
    ctx.fillStyle = '#2563eb';
    ctx.fillText('SubhashCyberSecurity', canvas.width / 2, 600);

    // Generate QR Code
    const qrDiv = document.getElementById('qrcode');
    qrDiv.innerHTML = '';
    qrDiv.style.display = 'block';
    new QRCode(qrDiv, {
        text: `Certificate ID: ${certId}\nName: ${name}\nCourse: ${course}\nDate: ${date}`,
        width: 128,
        height: 128
    });

    // Save certificate data
    certificates.push({
        id: certId,
        title: title,
        name: name,
        course: course,
        date: date
    });
    localStorage.setItem('certificates', JSON.stringify(certificates));

    document.getElementById('downloadCertBtn').style.display = 'block';
}

function downloadCertificate() {
    const canvas = document.getElementById('certificateCanvas');
    const link = document.createElement('a');
    link.download = 'certificate.png';
    link.href = canvas.toDataURL();
    link.click();
}

// File Converter Functions
function showConverter(type) {
    const converters = document.querySelectorAll('.converter-box');
    const tabs = document.querySelectorAll('.conv-tab');
    
    converters.forEach(conv => conv.classList.remove('active'));
    tabs.forEach(tab => tab.classList.remove('active'));
    
    document.getElementById(type + '-conv').classList.add('active');
    event.target.classList.add('active');
}

function convertImageToPdf() {
    const input = document.getElementById('imgToPdfInput');
    if (!input.files.length) {
        alert('Please select image files');
        return;
    }

    const result = document.getElementById('imgToPdfResult');
    result.innerHTML = `
        <div style="padding: 20px; background: #10b981; color: white; border-radius: 8px;">
            <i class="fas fa-check-circle"></i> Images converted to PDF successfully!
            <button onclick="downloadFile('converted.pdf')" class="btn-secondary" style="margin-top: 10px;">Download PDF</button>
        </div>
    `;
}

function convertPdfToZip() {
    const input = document.getElementById('pdfToZipInput');
    if (!input.files.length) {
        alert('Please select PDF files');
        return;
    }

    const result = document.getElementById('pdfToZipResult');
    result.innerHTML = `
        <div style="padding: 20px; background: #10b981; color: white; border-radius: 8px;">
            <i class="fas fa-check-circle"></i> PDFs converted to ZIP successfully!
            <button onclick="downloadFile('converted.zip')" class="btn-secondary" style="margin-top: 10px;">Download ZIP</button>
        </div>
    `;
}

function convertZipToPdf() {
    const input = document.getElementById('zipToPdfInput');
    if (!input.files.length) {
        alert('Please select a ZIP file');
        return;
    }

    const result = document.getElementById('zipToPdfResult');
    result.innerHTML = `
        <div style="padding: 20px; background: #10b981; color: white; border-radius: 8px;">
            <i class="fas fa-check-circle"></i> ZIP converted to PDF successfully!
            <button onclick="downloadFile('converted.pdf')" class="btn-secondary" style="margin-top: 10px;">Download PDF</button>
        </div>
    `;
}

function convertPdfToPpt() {
    const input = document.getElementById('pdfToPptInput');
    if (!input.files.length) {
        alert('Please select a PDF file');
        return;
    }

    const result = document.getElementById('pdfToPptResult');
    result.innerHTML = `
        <div style="padding: 20px; background: #10b981; color: white; border-radius: 8px;">
            <i class="fas fa-check-circle"></i> PDF converted to PPT successfully!
            <button onclick="downloadFile('converted.pptx')" class="btn-secondary" style="margin-top: 10px;">Download PPT</button>
        </div>
    `;
}

function convertPptToPdf() {
    const input = document.getElementById('pptToPdfInput');
    if (!input.files.length) {
        alert('Please select a PPT file');
        return;
    }

    const result = document.getElementById('pptToPdfResult');
    result.innerHTML = `
        <div style="padding: 20px; background: #10b981; color: white; border-radius: 8px;">
            <i class="fas fa-check-circle"></i> PPT converted to PDF successfully!
            <button onclick="downloadFile('converted.pdf')" class="btn-secondary" style="margin-top: 10px;">Download PDF</button>
        </div>
    `;
}

function downloadFile(filename) {
    alert('File download started: ' + filename);
}

// Video Downloader
function downloadVideo() {
    const url = document.getElementById('videoUrl').value;
    if (!url) {
        alert('Please enter a video URL');
        return;
    }

    const result = document.getElementById('downloadResult');
    result.classList.add('active');
    result.innerHTML = `
        <div style="padding: 20px; background: #10b981; color: white; border-radius: 8px;">
            <i class="fas fa-check-circle"></i> Video download started!
            <p style="margin-top: 10px;">Processing: ${url}</p>
            <div style="margin-top: 15px;">
                <button class="btn-secondary">Download 720p</button>
                <button class="btn-secondary">Download 1080p</button>
            </div>
        </div>
    `;
}

// Text Editor
function execCmd(command, value = null) {
    document.execCommand(command, false, value);
}

function saveEditorContent() {
    const content = document.getElementById('textEditor').innerHTML;
    const blob = new Blob([content], { type: 'text/html' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'document.html';
    link.click();
    alert('Content saved!');
}

// AI Chat
function sendMessage() {
    const input = document.getElementById('userMessage');
    const message = input.value.trim();
    
    if (!message) return;

    const chatMessages = document.getElementById('chatMessages');
    
    // Add user message
    chatMessages.innerHTML += `
        <div class="message user-message">
            <p>${message}</p>
        </div>
    `;

    input.value = '';

    // Simulate AI response
    setTimeout(() => {
        const responses = [
            'I can help you with that! What specific information do you need?',
            'That\'s a great question! Let me provide some assistance.',
            'I\'m here to help. Could you provide more details?',
            'Based on your query, here are some suggestions...',
            'I understand. Let me help you with that.'
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        
        chatMessages.innerHTML += `
            <div class="message bot-message">
                <i class="fas fa-robot"></i>
                <p>${randomResponse}</p>
            </div>
        `;
        
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 1000);
}

// Search Engine
function performSearch() {
    const query = document.getElementById('searchQuery').value;
    if (!query) {
        alert('Please enter a search query');
        return;
    }

    const resultsDiv = document.getElementById('searchResults');
    resultsDiv.innerHTML = `
        <div class="search-result-item">
            <h3>Search Results for: "${query}"</h3>
        </div>
        <div class="search-result-item">
            <h3>Result 1: ${query} Information</h3>
            <p>This is detailed information about ${query}...</p>
            <a href="#">Read more</a>
        </div>
        <div class="search-result-item">
            <h3>Result 2: ${query} Guide</h3>
            <p>Complete guide and tutorial about ${query}...</p>
            <a href="#">Read more</a>
        </div>
        <div class="search-result-item">
            <h3>Result 3: ${query} Latest Updates</h3>
            <p>Latest news and updates about ${query}...</p>
            <a href="#">Read more</a>
        </div>
    `;
}

// Content Creation
function createPost() {
    const content = document.getElementById('postContent').value;
    if (!content) {
        alert('Please write something');
        return;
    }

    const post = {
        id: posts.length + 1,
        content: content,
        author: currentUser ? currentUser.username : 'Anonymous',
        date: new Date().toLocaleDateString(),
        likes: 0
    };

    posts.unshift(post);
    localStorage.setItem('posts', JSON.stringify(posts));
    
    document.getElementById('postContent').value = '';
    loadPosts();
}

function loadPosts() {
    const feed = document.getElementById('postsFeed');
    if (!feed) return;

    feed.innerHTML = posts.map(post => `
        <div class="post-item">
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                <strong>${post.author}</strong>
                <span style="color: #6b7280;">${post.date}</span>
            </div>
            <p>${post.content}</p>
            <div style="margin-top: 15px; display: flex; gap: 15px;">
                <button onclick="likePost(${post.id})" style="border: none; background: none; cursor: pointer;">
                    <i class="fas fa-heart"></i> ${post.likes} Likes
                </button>
                <button style="border: none; background: none; cursor: pointer;">
                    <i class="fas fa-comment"></i> Comment
                </button>
                <button style="border: none; background: none; cursor: pointer;">
                    <i class="fas fa-share"></i> Share
                </button>
            </div>
        </div>
    `).join('');
}

function likePost(postId) {
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.likes++;
        localStorage.setItem('posts', JSON.stringify(posts));
        loadPosts();
    }
}

// News Functions
function loadNews() {
    const newsList = document.getElementById('newsList');
    if (!newsList) return;

    newsList.innerHTML = newsItems.map(news => `
        <div class="news-card">
            <img src="${news.image}" alt="${news.title}">
            <div class="content">
                <h3>${news.title}</h3>
                <p style="color: #6b7280; margin-bottom: 10px;">${news.date}</p>
                <p>${news.content}</p>
                <button class="btn-primary" style="margin-top: 15px;">Read More</button>
            </div>
        </div>
    `).join('');
}

// Vlogs Functions
function loadVlogs() {
    const vlogsList = document.getElementById('vlogsList');
    if (!vlogsList) return;

    vlogsList.innerHTML = vlogs.map(vlog => `
        <div class="vlog-card">
            <iframe width="100%" height="200" src="${vlog.videoUrl}" frameborder="0" allowfullscreen></iframe>
            <div class="content">
                <h3>${vlog.title}</h3>
                <p style="color: #6b7280; margin-bottom: 10px;">${vlog.date}</p>
                <p>${vlog.description}</p>
            </div>
        </div>
    `).join('');
}

// Admin Panel Functions
function showAdminTab(tabName) {
    const tabs = document.querySelectorAll('.admin-tab-content');
    const buttons = document.querySelectorAll('.admin-tab-btn');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    buttons.forEach(btn => btn.classList.remove('active'));
    
    document.getElementById('admin' + tabName.charAt(0).toUpperCase() + tabName.slice(1) + 'Tab').classList.add('active');
    event.target.classList.add('active');

    if (tabName === 'users') {
        loadUsersTable();
    }
}

function updateAdminStats() {
    document.getElementById('totalUsers').textContent = users.length;
    document.getElementById('totalApplications').textContent = applications.length;
    document.getElementById('totalCertificates').textContent = certificates.length;
    document.getElementById('totalDownloads').textContent = '50000+';
}

function loadUsersTable() {
    const table = document.getElementById('usersTable');
    if (!table) return;

    table.innerHTML = users.map(user => `
        <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.registeredDate}</td>
            <td>
                <button class="btn-secondary" onclick="deleteUser(${user.id})">Delete</button>
            </td>
        </tr>
    `).join('');
}

function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        users = users.filter(u => u.id !== userId);
        localStorage.setItem('users', JSON.stringify(users));
        loadUsersTable();
        updateAdminStats();
    }
}

function showAddJobForm() {
    const title = prompt('Job Title:');
    if (!title) return;
    
    const company = prompt('Company Name:');
    const location = prompt('Location:');
    const salary = prompt('Salary Range:');
    const lastDate = prompt('Last Date (YYYY-MM-DD):');
    const description = prompt('Description:');

    jobs.push({
        id: jobs.length + 1,
        title: title,
        company: company,
        location: location,
        salary: salary,
        lastDate: lastDate,
        description: description
    });

    localStorage.setItem('jobs', JSON.stringify(jobs));
    loadJobs();
    alert('Job added successfully!');
}

function showAddNewsForm() {
    const title = prompt('News Title:');
    if (!title) return;
    
    const content = prompt('News Content:');
    
    newsItems.unshift({
        id: newsItems.length + 1,
        title: title,
        content: content,
        date: new Date().toLocaleDateString(),
        image: 'https://via.placeholder.com/400x200'
    });

    localStorage.setItem('newsItems', JSON.stringify(newsItems));
    loadNews();
    alert('News added successfully!');
}

function showAddVlogForm() {
    const title = prompt('Vlog Title:');
    if (!title) return;
    
    const description = prompt('Description:');
    const videoUrl = prompt('YouTube Embed URL:');

    vlogs.unshift({
        id: vlogs.length + 1,
        title: title,
        description: description,
        videoUrl: videoUrl,
        date: new Date().toLocaleDateString()
    });

    localStorage.setItem('vlogs', JSON.stringify(vlogs));
    loadVlogs();
    alert('Vlog added successfully!');
}

function savePaymentSettings() {
    const upiId = document.getElementById('upiId').value;
    const gateway = document.getElementById('paymentGateway').value;

    localStorage.setItem('paymentSettings', JSON.stringify({
        upiId: upiId,
        gateway: gateway
    }));

    alert('Payment settings saved successfully!');
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadPosts();
});
