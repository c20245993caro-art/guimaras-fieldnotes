const toggle = document.querySelector("[data-theme-toggle]");

const syncThemeLabel = () => {
	toggle?.setAttribute(
		"aria-label",
		document.documentElement.classList.contains("dark") ? "Switch to light mode" : "Switch to dark mode",
	);
};

syncThemeLabel();

toggle?.addEventListener("click", () => {
	const isDark = document.documentElement.classList.toggle("dark");
	syncThemeLabel();

	try {
		localStorage.setItem("guimaras-theme", isDark ? "dark" : "light");
	} catch (error) {
		console.warn("Could not save the selected color theme.", error);
	}
});

const menuToggle = document.querySelector("[data-menu-toggle]");
const nav = document.querySelector("[data-nav]");

menuToggle?.addEventListener("click", () => {
	const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
	menuToggle.setAttribute("aria-expanded", String(!isExpanded));
	nav?.classList.toggle("nav-open", !isExpanded);
});

nav?.querySelectorAll("a").forEach((link) => {
	link.addEventListener("click", () => {
		menuToggle?.setAttribute("aria-expanded", "false");
		nav.classList.remove("nav-open");
	});
});

const form = document.querySelector("[data-contact-form]");
form?.addEventListener("submit", (event) => {
	event.preventDefault();
	if (!(form instanceof HTMLFormElement) || !form.reportValidity()) return;

	const formData = new FormData(form);
	const subject = encodeURIComponent(`Guimaras visitor inquiry: ${formData.get("topic")}`);
	const body = encodeURIComponent(
		`Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\nTopic: ${formData.get("topic")}\n\n${formData.get("message")}`,
	);
	const note = document.querySelector("[data-form-note]");
	if (note) note.textContent = "Your email draft is ready. Review it in your mail app and send it when you’re ready.";
	window.location.href = `mailto:?subject=${subject}&body=${body}`;
});
