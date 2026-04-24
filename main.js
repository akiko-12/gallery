// hamburger

const hamburger = document.querySelector(".js_hamburger");
const nav = document.querySelector(".js_nav");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("is-active");
  nav.classList.toggle("is-active");
});

// header
const header = document.querySelector(".js_header");
const kv = document.querySelector(".js_kv");

gsap.from(header, {
  autoAlpha: 0,
  duration: 0.6,
  ease: "power4.out",
  scrollTrigger: {
    trigger: kv,
    start: "bottom 10%",
    toggleActions: "play none none reverse",
  },
});

// kv

const kvAnime = gsap.matchMedia();

kvAnime.add("(min-width: 901px)", () => {
  gsap.to(kv, {
    scale: 2,
    scrollTrigger: {
      trigger: kv,
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });
});

kvAnime.add("(max-width: 900px)", () => {
  gsap.to(kv, {
    scale: 0.5,
    scrollTrigger: {
      trigger: kv,
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });
});

// fadein

const fadeIn = document.querySelectorAll(".js_fadein");

fadeIn.forEach((item) => {
  gsap.from(item, {
    autoAlpha: 0,
    y: 100,
    ease: "power1.out",
    duration: 1.5,
    scrollTrigger: {
      trigger: item,
      start: "top 75%",
    },
  });
});

// access_bg

const accessBg = document.querySelector(".js_access_bg");

gsap.fromTo(
  accessBg,
  { autoAlpha: 0 },
  {
    autoAlpha: 1,
    duration: 0.5,
    ease: "power1.out",
    scrollTrigger: {
      trigger: ".top_access",
      start: "top 10%",
      end: "bottom bottom",
      toggleActions: "play reverse play reverse",
    },
  }
);

// aside

const sidebar = document.querySelector(".js_sidebar");

gsap.to(sidebar, {
  opacity: 1,
  duration: 0.5,
  ease: "power1.out",
  scrollTrigger: {
    trigger: ".l_main",
    start: "top 50%",
    endTrigger: ".top_gallery",
    end: "bottom top",
    toggleActions: "play reverse play reverse"
  },
});

