import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const progress = document.querySelector("[data-progress]");
const motion = gsap.matchMedia();

motion.add("(prefers-reduced-motion: reduce)", () => {
	document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
});

motion.add("(prefers-reduced-motion: no-preference)", () => {
	if (progress) {
		ScrollTrigger.create({
			trigger: document.documentElement,
			start: "top top",
			end: "bottom bottom",
			onUpdate: (self) => gsap.set(progress, { scaleX: self.progress }),
		});
	}

	const homeHero = document.querySelector("[data-home-hero]");
	if (homeHero) {
		const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
		intro.from("[data-home-copy] > *", { y: 30, opacity: 0, duration: 0.8, stagger: 0.12 });
		intro.from("[data-home-image]", { clipPath: "inset(12% 0 0 0)", scale: 1.04, duration: 1.1 }, "-=0.8");
		intro.from("[data-home-stamp]", { scale: 0.72, rotation: -12, opacity: 0, duration: 0.7 }, "-=0.6");
	}

	const pageHero = document.querySelector("[data-page-hero]");
	if (pageHero) {
		gsap.from(pageHero.querySelectorAll(".page-hero-copy > *, .page-hero-index"), {
			y: 24,
			opacity: 0,
			duration: 0.8,
			stagger: 0.1,
			ease: "power3.out",
		});
	}

	gsap.utils.toArray(".reveal").forEach((element) => {
		gsap.fromTo(
			element,
			{ y: 24, opacity: 0 },
			{
				y: 0,
				opacity: 1,
				duration: 0.75,
				ease: "power2.out",
				scrollTrigger: { trigger: element, start: "top 88%", once: true },
			},
		);
	});
});
