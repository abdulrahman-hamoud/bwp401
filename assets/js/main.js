/* =========================================================
   Static Events Data – replaces MySQL database (BWP401)
   ========================================================= */
var eventsData = [
	{
		id: 10,
		title: "Software Architecture & AI Summit",
		description: "Explore the future of software development, advanced AI models, and robust system architecture. Featuring guest speakers and interactive technical sessions.",
		category: "Technology",
		location: "Main Auditorium",
		event_date: "2026-07-05",
		image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80"
	},
	{
		id: 4,
		title: "Family Day Picnic",
		description: "A fun-filled outdoor event for students and their families with games, activities, food stalls, and entertainment for all ages. A perfect day to relax, bond, and enjoy the beautiful campus grounds.",
		category: "Family",
		location: "University Gardens",
		event_date: "2026-06-18",
		image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=80"
	},
	{
		id: 1,
		title: "International Culture Festival",
		description: "A vibrant celebration of world cultures featuring traditional music, dance, art exhibitions, and authentic international cuisine from over 20 countries. Students from all departments are invited to showcase their heritage and traditions.",
		category: "Culture",
		location: "SVU Main Campus",
		event_date: "2026-05-25",
		image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80"
	},
	{
		id: 11,
		title: "Cybersecurity & Reverse Engineering Workshop",
		description: "A hands-on workshop focused on cybersecurity fundamentals, reverse engineering techniques, and analyzing software vulnerabilities safely and effectively.",
		category: "Technology",
		location: "Computer Lab A",
		event_date: "2026-07-15",
		image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80"
	},
	{
		id: 7,
		title: "Art Exhibition: Student Showcase",
		description: "Annual art exhibition showcasing paintings, sculptures, digital art, and photography created by talented SVU students across all disciplines. Come celebrate creativity and artistic expression.",
		category: "Culture",
		location: "SVU Gallery Hall",
		event_date: "2026-07-20",
		image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=80"
	},
	{
		id: 2,
		title: "University Sports Championship",
		description: "Annual inter-department sports tournament featuring football, basketball, volleyball, and tennis competitions. Cheer for your faculty team and enjoy the competitive spirit of university sports.",
		category: "Sports",
		location: "SVU Sports Complex",
		event_date: "2026-06-02",
		image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80"
	},
	{
		id: 9,
		title: "Competitive Programming Hackathon",
		description: "Join us for a 24-hour competitive programming hackathon. Solve algorithmic challenges, test your logic, and compete with the brightest minds across the university.",
		category: "Technology",
		location: "SVU Tech Hub",
		event_date: "2026-06-20",
		image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80"
	},
	{
		id: 5,
		title: "Community Clean-Up Initiative",
		description: "Join fellow students and staff in giving back to the local community through organized volunteer activities, neighborhood clean-up drives, and outreach programs that make a real difference.",
		category: "Community",
		location: "City Center",
		event_date: "2026-07-01",
		image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80"
	},
	{
		id: 12,
		title: "Network Infrastructure Seminar",
		description: "Dive deep into modern networking infrastructure, server management, and global internet connectivity protocols in this comprehensive seminar.",
		category: "Technology",
		location: "SVU Conference Room",
		event_date: "2026-07-25",
		image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80"
	},
	{
		id: 3,
		title: "Spring Music Concert",
		description: "An evening of live performances by student bands and guest musicians, featuring classical, jazz, and contemporary music genres that will delight every taste and bring the campus to life.",
		category: "Music",
		location: "SVU Auditorium",
		event_date: "2026-06-10",
		image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1200&q=80"
	},
	{
		id: 8,
		title: "Basketball Tournament Finals",
		description: "Watch the best university basketball teams compete in an exciting championship finale. High energy, great sportsmanship, and unforgettable moments await every fan in the arena.",
		category: "Sports",
		location: "SVU Indoor Arena",
		event_date: "2026-08-05",
		image: "https://images.unsplash.com/photo-1505666287802-931dc83948e9?auto=format&fit=crop&w=1200&q=80"
	},
	{
		id: 6,
		title: "International Food Fair",
		description: "Taste dishes from around the world prepared by students and faculty. A celebration of global cuisine, culinary traditions, and cultural diversity through the universal language of food.",
		category: "Food",
		location: "SVU Campus Plaza",
		event_date: "2026-07-12",
		image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80"
	}
];

/* =========================================================
   Helper Functions
   ========================================================= */
function eventImageUrl(image) {
	if (image && (image.indexOf('http://') === 0 || image.indexOf('https://') === 0)) {
		return image;
	}
	return 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80';
}


function formatDate(dateStr) {
	if (!dateStr) return 'Date TBD';
	var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
	var parts = dateStr.split('-');
	if (parts.length < 3) return dateStr;
	return months[parseInt(parts[1], 10) - 1] + ' ' + parseInt(parts[2], 10) + ', ' + parts[0];
}

function shortText(text, max) {
	max = max || 120;
	if (!text || text.trim() === '') return 'No description available yet';
	if (text.length <= max) return text;
	return text.substring(0, max - 3) + '...';
}

function escapeHtml(str) {
	if (!str) return '';
	return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* =========================================================
   DOM Ready
   ========================================================= */
document.addEventListener('DOMContentLoaded', function () {
	var root = document.documentElement;
	var siteNavbar = document.getElementById('siteNavbar');
	var toggleButton = document.getElementById('themeToggle');
	var toggleIcon = document.getElementById('themeToggleIcon');
	var toggleText = document.getElementById('themeToggleText');
	var scrollTopButton = document.getElementById('scrollTopButton');

	/* ----- Theme Toggle ----- */
	function getPreferredTheme() {
		var savedTheme = localStorage.getItem('theme');
		if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme;
		return 'dark';
	}

	function updateToggleUi(theme) {
		var isDark = theme === 'dark';
		if (toggleButton) {
			toggleButton.setAttribute('aria-pressed', isDark ? 'true' : 'false');
			toggleButton.classList.toggle('btn-outline-light', isDark);
			toggleButton.classList.toggle('btn-outline-dark', !isDark);
		}
		if (toggleIcon) toggleIcon.className = isDark ? 'bi bi-moon-stars-fill me-2' : 'bi bi-sun-fill me-2';
		if (toggleText) toggleText.textContent = isDark ? 'Dark' : 'Light';
	}

	function applyTheme(theme) {
		var isDark = theme === 'dark';
		root.setAttribute('data-bs-theme', theme);
		localStorage.setItem('theme', theme);
		if (siteNavbar) {
			siteNavbar.classList.toggle('navbar-dark', isDark);
			siteNavbar.classList.toggle('navbar-light', !isDark);
		}
		updateToggleUi(theme);
	}

	applyTheme(getPreferredTheme());

	if (toggleButton) {
		toggleButton.addEventListener('click', function () {
			var current = root.getAttribute('data-bs-theme') || 'dark';
			applyTheme(current === 'dark' ? 'light' : 'dark');
		});
	}

	function updateScrollTopButton() {
		if (!scrollTopButton) return;
		scrollTopButton.hidden = window.scrollY < 320;
	}

	if (scrollTopButton) {
		updateScrollTopButton();
		window.addEventListener('scroll', updateScrollTopButton, { passive: true });
		scrollTopButton.addEventListener('click', function () {
			window.scrollTo({ top: 0, behavior: 'smooth' });
		});
	}

	var contactForm = document.querySelector('.js-contact-form');
	if (contactForm) {
		var nameInput    = contactForm.querySelector('#name');
		var emailInput   = contactForm.querySelector('#email');
		var messageInput = contactForm.querySelector('#message');
		var alertArea    = document.getElementById('contactAlertArea');

		function isValidEmail(email) {
			return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
		}

		function markInvalid(input, shouldMark) {
			if (!input) return;
			input.classList.toggle('is-invalid', shouldMark);
		}

		function validateName()    { var v = nameInput ? nameInput.value.trim() : ''; markInvalid(nameInput, v === ''); return v !== ''; }
		function validateEmail()   { var v = emailInput ? emailInput.value.trim() : ''; var ok = v !== '' && isValidEmail(v); markInvalid(emailInput, !ok); return ok; }
		function validateMessage() { var v = messageInput ? messageInput.value.trim() : ''; markInvalid(messageInput, v === ''); return v !== ''; }

		contactForm.addEventListener('submit', function (event) {
			event.preventDefault(); // Always prevent – no PHP backend

			var n = validateName();
			var e = validateEmail();
			var m = validateMessage();

			if (!n || !e || !m) {
				if (alertArea) {
					alertArea.innerHTML = '<div class="alert alert-danger" role="alert">Please fill in all required fields with valid information.</div>';
				}
				return;
			}

			// Success
			if (alertArea) {
				alertArea.innerHTML = '<div class="alert alert-success" role="alert">Message received! This is a demo submission – no data was actually sent.</div>';
			}
			contactForm.reset();
			[nameInput, emailInput, messageInput].forEach(function (inp) {
				if (inp) inp.classList.remove('is-invalid');
			});
		});

		if (nameInput)    nameInput.addEventListener('blur', validateName);
		if (emailInput)   emailInput.addEventListener('blur', validateEmail);
		if (messageInput) messageInput.addEventListener('blur', validateMessage);

		[nameInput, emailInput, messageInput].forEach(function (inp) {
			if (!inp) return;
			inp.addEventListener('input', function () { inp.classList.remove('is-invalid'); });
		});
	}

	var currentPage = window.location.pathname.split('/').pop() || 'index.html';
	document.querySelectorAll('.nav-link').forEach(function (link) {
		var href = link.getAttribute('href');
		if (href && href === currentPage) link.classList.add('active');
	});
});