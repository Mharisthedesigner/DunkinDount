const navbar = document.querySelector(".navbar");
document.querySelector("#menu").onclick = () => {
  navbar.classList.toggle('active');
}

const closebtn = document.getElementById('close');
closebtn.addEventListener('click', () => {
  navbar.classList.remove('active');
});

const slider = document.querySelector(".scroll-slider");
let sliderWidth = slider.scrollWidth - window.innerWidth;

window.addEventListener("resize", () => {
  sliderWidth = slider.scrollWidth - window.innerWidth;
});

window.addEventListener("scroll", () => {
  const section = document.querySelector("#dountslider");
  const rect = section.getBoundingClientRect();

  // progress = kitna scroll hua us section ke andar
  const progress = Math.min(Math.max(0, -rect.top / rect.height), 1);

  // slider ko left shift karo based on scroll
  slider.style.transform = `translateX(${-progress * sliderWidth}px)`;
});


const bottle = document.getElementById("bottle");
const d1 = document.getElementById("d1");
const d2 = document.getElementById("d2");

const leftArrow = document.querySelector(".arrowbutton .arrow:first-child");
const rightArrow = document.querySelector(".arrowbutton .arrow:last-child");

const headingSmall = document.getElementById("headingSmall");
const headingBig = document.getElementById("headingBig");

const items = [bottle, d1, d2];

// Har image ke liye heading text
const slideData = {
  bottle: { small: "really good", big: "coffee" },
  d1: { small: "fresh daily", big: "donuts" },
  d2: { small: "premium", big: "espresso" }
};

// Initial states
bottle.classList.add("center");
d1.classList.add("left");
d2.classList.add("right");

function applyClass(el, cls) {
  el.classList.remove("center", "left", "right");
  el.classList.add(cls);

  // reset inline style for smooth movement
  if (cls === "left") {
    el.style.left = "-25%";
    el.style.right = "auto";
  } else if (cls === "right") {
    el.style.right = "-25%";
    el.style.left = "auto";
  } else {
    el.style.left = "30%";
    el.style.right = "auto";
  }
}

function rotate(direction) {
  // get current states in same order as items
  const states = items.map(el =>
    el.classList.contains("center") ? "center" :
      el.classList.contains("left") ? "left" : "right"
  );

  let newStates;
  if (direction === "left") {
    // left: center→left, left→right, right→center
    newStates = [
      states[2], // bottle takes d2's role
      states[0], // d1 takes bottle's role
      states[1]  // d2 takes d1's role
    ];
  } else {
    // right: center→right, right→left, left→center
    newStates = [
      states[1], // bottle takes d1's role
      states[2], // d1 takes d2's role
      states[0]  // d2 takes bottle's role
    ];
  }

  items.forEach((el, i) => applyClass(el, newStates[i]));
  // Find which element is now in center
  const centerEl = items.find(el => el.classList.contains("center"));
  updateHeading(centerEl.id);
}

function updateHeading(id) {
  headingSmall.textContent = slideData[id].small;
  headingBig.textContent = slideData[id].big;
}



leftArrow.addEventListener("click", () => rotate("left"));
rightArrow.addEventListener("click", () => rotate("right"));


gsap.registerPlugin(ScrollTrigger);

let mm = gsap.matchMedia();

mm.add("(max-width: 2600px)", () => {
  let d2 = document.querySelector("#d2");
  let box = document.querySelector(".dountpack .leftimage");
  let targetY = (box.getBoundingClientRect().top + window.scrollY + box.offsetHeight / 3.5)
  - (document.querySelector(".Productslider").offsetTop + d2.offsetHeight / 1.8);
  let targetX = (box.getBoundingClientRect().left + box.offsetWidth / 2)
  - (d2.getBoundingClientRect().left + d2.offsetWidth / 1.4);
  gsap.to("#d2", { 
    scrollTrigger: {
      trigger: ".Productslider",
      start: "80% center",
      endTrigger: ".dountpack",
      end: "center center",
      scrub: true,
      invalidateOnRefresh: true
    },
    x: targetX,
    y: targetY,
    scale: 0.7,
    rotation: 90,
    ease: "none" });
});

mm.add("(max-width: 1950px)", () => {
  let d2 = document.querySelector("#d2");
  let box = document.querySelector(".dountpack .leftimage");
  let targetY = (box.getBoundingClientRect().top + window.scrollY + box.offsetHeight / 3.5)
  - (document.querySelector(".Productslider").offsetTop + d2.offsetHeight / 1.7);
  let targetX = (box.getBoundingClientRect().left + box.offsetWidth / 2)
  - (d2.getBoundingClientRect().left + d2.offsetWidth / 1.8);
  gsap.to("#d2", { 
    scrollTrigger: {
      trigger: ".Productslider",
      start: "80% center",
      endTrigger: ".dountpack",
      end: "center center",
      scrub: true,
      invalidateOnRefresh: true
    },
    x: targetX,
    y: targetY,
    scale: 0.7,
    rotation: 90,
    ease: "none" });
});

// Desktop
mm.add("(max-width: 1450px)", () => {
  let d2 = document.querySelector("#d2");
  let box = document.querySelector(".dountpack .leftimage");

  let targetY = (box.getBoundingClientRect().top + window.scrollY + box.offsetHeight / 4)
    - (document.querySelector(".Productslider").offsetTop + d2.offsetHeight / 1.8);

  let targetX = (box.getBoundingClientRect().left + box.offsetWidth / 2)
    - (d2.getBoundingClientRect().left + d2.offsetWidth / 2.7);


  gsap.to("#d2", {
    scrollTrigger: {
      trigger: ".Productslider",
      start: "80% center",
      endTrigger: ".dountpack",
      end: "center center",
      scrub: true,
      invalidateOnRefresh: true
    },
    x: targetX,
    y: targetY,
    scale: 0.7,
    rotation: 90,
    ease: "none"
  });
});

mm.add("(max-width: 1366px)", () => {
  let d2 = document.querySelector("#d2");
  let box = document.querySelector(".dountpack .leftimage");

  let targetY = (box.getBoundingClientRect().top + window.scrollY + box.offsetHeight / 4)
    - (document.querySelector(".Productslider").offsetTop + d2.offsetHeight / 1.8);

  let targetX = (box.getBoundingClientRect().left + box.offsetWidth / 2)
    - (d2.getBoundingClientRect().left + d2.offsetWidth / 3.1);


  gsap.to("#d2", {
    scrollTrigger: {
      trigger: ".Productslider",
      start: "80% center",
      endTrigger: ".dountpack",
      end: "center center",
      scrub: true,
      invalidateOnRefresh: true
    },
    x: targetX,
    y: targetY,
    scale: 0.7,
    rotation: 90,
    ease: "none"
  });
});


mm.add("(max-width: 1300px)", () => {
  let d2 = document.querySelector("#d2");
  let box = document.querySelector(".dountpack .leftimage");

  let targetY = (box.getBoundingClientRect().top + window.scrollY + box.offsetHeight / 4.5)
    - (document.querySelector(".Productslider").offsetTop + d2.offsetHeight / 1.8);

  let targetX = (box.getBoundingClientRect().left + box.offsetWidth / 2)
    - (d2.getBoundingClientRect().left + d2.offsetWidth / 3.7);


  gsap.to("#d2", {
    scrollTrigger: {
      trigger: ".Productslider",
      start: "80% center",
      endTrigger: ".dountpack",
      end: "center center",
      scrub: true,
      invalidateOnRefresh: true
    },
    x: targetX,
    y: targetY,
    scale: 0.8,
    rotation: 90,
    ease: "none"
  });
});


mm.add("(max-width: 1080px)", () => {
  let d2 = document.querySelector("#d2");
  let box = document.querySelector(".dountpack .leftimage");

  let targetY = (box.getBoundingClientRect().top + window.scrollY + box.offsetHeight / 4.5)
    - (document.querySelector(".Productslider").offsetTop + d2.offsetHeight / 1.8);

  let targetX = (box.getBoundingClientRect().left + box.offsetWidth / 2)
    - (d2.getBoundingClientRect().left + d2.offsetWidth / 8);


  gsap.to("#d2", {
    scrollTrigger: {
      trigger: ".Productslider",
      start: "80% center",
      endTrigger: ".dountpack",
      end: "center center",
      scrub: true,
      invalidateOnRefresh: true
    },
    x: targetX,
    y: targetY,
    scale: 0.8,
    rotation: 90,
    ease: "none"
  });
});

mm.add("(max-width: 1024px)", () => {
  let d2 = document.querySelector("#d2");
  let box = document.querySelector(".dountpack .leftimage");

  let targetY = (box.getBoundingClientRect().top + window.scrollY + box.offsetHeight / 4.5)
    - (document.querySelector(".Productslider").offsetTop + d2.offsetHeight / 1.8);

  let targetX = (box.getBoundingClientRect().left + box.offsetWidth / 2)
    - (d2.getBoundingClientRect().left + d2.offsetWidth / 9);


  gsap.to("#d2", {
    scrollTrigger: {
      trigger: ".Productslider",
      start: "80% center",
      endTrigger: ".dountpack",
      end: "center center",
      scrub: true,
      invalidateOnRefresh: true
    },
    x: targetX,
    y: targetY,
    scale: 0.8,
    rotation: 90,
    ease: "none"
  });
});

mm.add("(max-width: 915px)", () => {
  let d2 = document.querySelector("#d2");
  let box = document.querySelector(".dountpack .leftimage");

  let targetY = (box.getBoundingClientRect().top + window.scrollY + box.offsetHeight / 4.5)
    - (document.querySelector(".Productslider").offsetTop + d2.offsetHeight / 1.8);

  let targetX = (box.getBoundingClientRect().left + box.offsetWidth / 1)
    - (d2.getBoundingClientRect().left + d2.offsetWidth / 2.2);


  gsap.to("#d2", {
    scrollTrigger: {
      trigger: ".Productslider",
      start: "80% center",
      endTrigger: ".dountpack",
      end: "center center",
      scrub: true,
      invalidateOnRefresh: true
    },
    x: targetX,
    y: targetY,
    scale: 0.8,
    rotation: 90,
    ease: "none"
  });
});

mm.add("(max-width: 855px)", () => {
  let d2 = document.querySelector("#d2");
  let box = document.querySelector(".dountpack .leftimage");

  let targetY = (box.getBoundingClientRect().top + window.scrollY + box.offsetHeight / 5)
    - (document.querySelector(".Productslider").offsetTop + d2.offsetHeight / 1.8);

  let targetX = (box.getBoundingClientRect().left + box.offsetWidth / 1)
    - (d2.getBoundingClientRect().left + d2.offsetWidth / 2);


  gsap.to("#d2", {
    scrollTrigger: {
      trigger: ".Productslider",
      start: "80% center",
      endTrigger: ".dountpack",
      end: "center center",
      scrub: true,
      invalidateOnRefresh: true
    },
    x: targetX,
    y: targetY,
    scale: 0.8,
    rotation: 90,
    ease: "none"
  });
});


mm.add("(max-width: 770px)", () => {
  let d2 = document.querySelector("#d2");
  let box = document.querySelector(".dountpack .leftimage");

  let targetY = (box.getBoundingClientRect().top + window.scrollY + box.offsetHeight / 4.5)
    - (document.querySelector(".Productslider").offsetTop + d2.offsetHeight / 1.8);

  let targetX = (box.getBoundingClientRect().left + box.offsetWidth / 1)
    - (d2.getBoundingClientRect().left + d2.offsetWidth / 3);


  gsap.to("#d2", {
    scrollTrigger: {
      trigger: ".Productslider",
      start: "80% center",
      endTrigger: ".dountpack",
      end: "center center",
      scrub: true,
      invalidateOnRefresh: true
    },
    x: targetX,
    y: targetY,
    scale: 0.8,
    rotation: 90,
    ease: "none"
  });
});

mm.add("(max-width: 550px)", () => {
  let d2 = document.querySelector("#d2");
  let box = document.querySelector(".dountpack .leftimage");

  let targetY = (box.getBoundingClientRect().top + window.scrollY + box.offsetHeight / 4.5)
    - (document.querySelector(".Productslider").offsetTop + d2.offsetHeight / 1.8);

  let targetX = (box.getBoundingClientRect().left + box.offsetWidth / 1)
    - (d2.getBoundingClientRect().left + d2.offsetWidth / 4);


  gsap.to("#d2", {
    scrollTrigger: {
      trigger: ".Productslider",
      start: "80% center",
      endTrigger: ".dountpack",
      end: "center center",
      scrub: true,
      invalidateOnRefresh: true
    },
    x: targetX,
    y: targetY,
    scale: 1.5,
    rotation: 90,
    ease: "none"
  });
});


// Mobile
mm.add("(max-width: 450px)", () => {
  let d2 = document.querySelector("#d2");
  let box = document.querySelector(".dountpack .leftimage");

  let targetY = (box.getBoundingClientRect().top + window.scrollY + box.offsetHeight / 5)
    - (document.querySelector(".Productslider").offsetTop + d2.offsetHeight / 2);

  // ✅ Mobile me X movement hata diya (image hamesha center)
  let targetX = -250;

  gsap.to("#d2", {
    scrollTrigger: {
      trigger: ".Productslider",
      start: "80% center",
      endTrigger: ".dountpack",
      end: "center center",
      scrub: true,
      invalidateOnRefresh: true
    },
    x: targetX,
    y: targetY,
    scale: 1.4,   // thoda bada rakha
    rotation: 90,
    ease: "none"
  });
});


mm.add("(max-width: 400px)", () => {
  let d2 = document.querySelector("#d2");
  let box = document.querySelector(".dountpack .leftimage");

  let targetY = (box.getBoundingClientRect().top + window.scrollY + box.offsetHeight / 4)
    - (document.querySelector(".Productslider").offsetTop + d2.offsetHeight / 2);

  // ✅ Mobile me X movement hata diya (image hamesha center)
  let targetX = -210;

  gsap.to("#d2", {
    scrollTrigger: {
      trigger: ".Productslider",
      start: "80% center",
      endTrigger: ".dountpack",
      end: "center center",
      scrub: true,
      invalidateOnRefresh: true
    },
    x: targetX,
    y: targetY,
    scale: 1.3,   // thoda bada rakha
    rotation: 90,
    ease: "none"
  });
});

mm.add("(max-width: 380px)", () => {
  let d2 = document.querySelector("#d2");
  let box = document.querySelector(".dountpack .leftimage");

  let targetY = (box.getBoundingClientRect().top + window.scrollY + box.offsetHeight / 4)
    - (document.querySelector(".Productslider").offsetTop + d2.offsetHeight / 2);

  // ✅ Mobile me X movement hata diya (image hamesha center)
  let targetX = -195;

  gsap.to("#d2", {
    scrollTrigger: {
      trigger: ".Productslider",
      start: "80% center",
      endTrigger: ".dountpack",
      end: "center center",
      scrub: true,
      invalidateOnRefresh: true
    },
    x: targetX,
    y: targetY,
    scale: 1.3,   // thoda bada rakha
    rotation: 90,
    ease: "none"
  });
});

// ✅ Refresh on resize
window.addEventListener("resize", () => {
  ScrollTrigger.refresh();
});

window.addEventListener("load", () => {
  setTimeout(() => {
    document.body.classList.remove("loading");
    document.body.classList.add("loaded");
  }, 500); // match animation time
});

    document.addEventListener("DOMContentLoaded", () => {
      const content = document.getElementById("smooth-content");
      let scrollY = 0;
      let targetY = 0;
      const speed = 0.07;

      function setBodyHeight() {
        document.body.style.height = content.getBoundingClientRect().height + "px";
      }

      function smoothScroll() {
        targetY = window.scrollY;
        scrollY += (targetY - scrollY) * speed;

        content.style.transform = `translateY(${-scrollY}px)`;

        requestAnimationFrame(smoothScroll);
      }

      window.addEventListener("resize", setBodyHeight);
      setBodyHeight();
      smoothScroll();
    });


      
// Detect when the "Work" section is in the viewport
window.addEventListener('scroll', function() {
  const workSection = document.getElementById('footer');
  const icon = document.querySelector('.uppericon');
  
  const sectionPosition = workSection.getBoundingClientRect();
  
  // Check if the Work section is in view
  if (sectionPosition.top <= window.innerHeight && sectionPosition.bottom >= 0) {
      icon.style.display = 'block';  // Show the icon
  } else {
      icon.style.display = 'none';   // Hide the icon when out of view
  }
});
