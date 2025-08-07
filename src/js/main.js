"use strict";

// ======================[ Header ]======================
import { componentHeader } from "./modules/header.js";
// import { componentHeaderScroll } from './modules/header.js';

// ======================[ Counter ]======================
// import componentCounter from './modules/counter.js';

// ======================[ Modal Window ]======================
// import componentModal from './modules/modal.js';

// ======================[ Rippple Button ]======================
// import componentRippleButton from './modules/rippleButton.js';

// ======================[ Spoilers ]======================
// import componentSpoilers from './modules/spoiler.js';

// ======================[ Switch ]======================
// import { componentIconsChangeTheme } from './modules/switch.js';
// import { componentSwitcherChangeTheme } from './modules/switch.js';

// ======================[ Tabs ]======================
// import componentTabs from './modules/tabs.js';

// ======================[ Dynamic Adaptive ]======================
// import dynamicAdapt from './modules/dynamicAdapt.js';

// ======================[ Light Gallery ]======================
// import lightgallery from './modules/lightgallery.js';

// ======================[ Input Validate ]======================
// import inputValidate from './modules/forms/inputValidate.js';

// ======================[ Select ]======================
// import customSelect from './modules/forms/select.js';

// ======================[ Scroll Animation ]======================
// import scrollAnimation from './modules/scrollAnimation.js';

// ======================[ Loader ]======================
// import componentLoader from './modules/loader.js';

// ======================[ Header ]======================
componentHeader();
// componentHeaderScroll()

// ======================[ Counter ]======================
// componentCounter();

// ======================[ Modal Window ]======================
// componentModal()

// ======================[ Ripple Button ]======================
// componentRippleButton()

// ======================[ Spoilers ]======================
// componentSpoilers();

// ======================[ Switch ]======================
// componentIconsChangeTheme()
// componentSwitcherChangeTheme()

// ======================[ Tabs ]======================
// componentTabs();

// ======================[ Dynamic Adaptive ]======================
// dynamicAdapt()
/* Example: <div data-da=".content__column-garden,992,2" class="content__block">Example</div>
	 for work with this component, you should write a data-attribute 'data-da' in element,
	 which you want to adaptive. In data-da structure is data-da="where, when, which"
	 where - class of element, where you want to move your element
	 when - width of screen, when it should happen
	 which - number of position after move or words "first" "last"
 */

// ======================[ Light Gallery ]======================
// lightgallery()

// ======================[ Input Validate ]======================
// inputValidate();

// ======================[ Select ]======================
// customSelect();

// ======================[ Scroll Animation ]======================
// scrollAnimation();
/* ._active - element in viewport zone, start animation
	 ._anim-items - for conect animationScroll for this element
	 ._anim-no-hide - if you want only 1 animation, without repeat
	 global class for examle ._anim-show, if one animation repeat
*/

// ======================[ Loader ]======================
// componentLoader();

// =======================================================================================
window.addEventListener("DOMContentLoaded", function () {
   // Animations
   gsap.registerPlugin(ScrollTrigger, SplitText);

   const laptopScreen = window.matchMedia("(min-width: 992px)");

   document.body.style.overflow = "hidden";

   const tlLoader = gsap.timeline({
      onComplete: () => (document.body.style.overflow = "auto"),
   });

   gsap.from(".hero-btn", {
      scrollTrigger: {
         trigger: ".hero-btn",
         start: "0% 95%",
      },
      xPercent: 80,
      opacity: 0,
      duration: 1,
   });

   document.fonts.ready.then(() => {
      const popularTitle = SplitText.create(".popular-title", {
         type: "words",
         onSplit: (instance) => {
            return gsap.from(instance.words, {
               scrollTrigger: {
                  trigger: ".popular-title",
                  start: "0% 75%",
               },
               y: 60,
               autoAlpha: 0,
               stagger: 0.08,
            });
         },
      });
      const popularText = SplitText.create(".popular-text", {
         type: "chars",
         onSplit: (instance) => {
            return gsap.from(instance.chars, {
               scrollTrigger: {
                  trigger: ".popular-text",
                  start: "0% 75%",
               },
               y: 60,
               autoAlpha: 0,
               stagger: 0.009,
            });
         },
      });
   });

   gsap.utils.toArray(".popular-card").forEach((card) => {
      gsap.from(card, {
         scrollTrigger: {
            trigger: card,
            start: "10% 75%",
         },
         opacity: 0,
         duration: 1,
      });
   });

   document.fonts.ready.then(() => {
      let finestTitle = SplitText.create(".finest-title", {
         type: "words",
         aria: "hidden",
      });

      const tl = gsap.timeline({
         scrollTrigger: {
            trigger: ".finest-title",
            start: "top 75%",
         },
      });

      tl.from(finestTitle.words, {
         opacity: 0,
         y: 50,
         duration: 1.5,
         ease: "sine.out",
         stagger: 0.2,
      }).to(
         ".finest-gold-title",
         {
            color: "#f6ba1f",
            duration: 0.5,
         },
         "-=0.8",
      );
   });

   gsap.from(".finest-btn", {
      scrollTrigger: {
         trigger: ".finest-btn",
         start: "0% 75%",
      },
      xPercent: -80,
      opacity: 0,
      duration: 1,
   });

   gsap.utils.toArray(".gender-card").forEach((card) => {
      gsap.from(card, {
         scrollTrigger: {
            trigger: card,
            start: "0% 75%",
         },
         scale: 0.8,
         opacity: 0,
         duration: 1,
      });
   });

   gsap.utils.toArray(".gender-card-btn").forEach((card) => {
      gsap.from(card, {
         scrollTrigger: {
            trigger: card,
            start: "0% 90%",
         },
         xPercent: -80,
         opacity: 0,
         duration: 1,
      });
   });

   document.fonts.ready.then(() => {
      let textureTitle = SplitText.create(".texture-title", {
         type: "words",
         aria: "hidden",
      });

      const tl = gsap.timeline({
         scrollTrigger: {
            trigger: ".texture-title",
            start: "top 75%",
         },
      });

      tl.from(textureTitle.words, {
         opacity: 0,
         y: 50,
         duration: 1,
         ease: "sine.out",
         stagger: 0.2,
      });
   });

   gsap.from(".texture-btn", {
      scrollTrigger: {
         trigger: ".texture-btn",
         start: "0% 75%",
      },
      xPercent: -80,
      opacity: 0,
      duration: 1,
   });

   document.fonts.ready.then(() => {
      const categoryTitle = SplitText.create(".category-title", {
         type: "words",
         onSplit: (instance) => {
            return gsap.from(instance.words, {
               scrollTrigger: {
                  trigger: ".category-title",
                  start: "0% 75%",
               },
               y: 100,
               autoAlpha: 0,
               stagger: 0.08,
            });
         },
      });
   });

   gsap.from(".category-slider-block", {
      scrollTrigger: {
         trigger: ".category-slider",
         start: "0% 95%",
         end: "0% 30%",
         scrub: 1,
      },
      xPercent: 40,
   });

   gsap.from(".updates-block", {
      scrollTrigger: {
         trigger: ".updates-block",
         start: "0% 80%",
      },
      xPercent: 30,
      opacity: 0,
      duration: 1,
   });

   if (laptopScreen.matches) {
      tlLoader
         .set(".loader__item-1", { yPercent: -110 })
         .set(".loader__item-2", { yPercent: 100 })
         .set(".loader__title", { opacity: 0 })
         .to(".loader__item-1", {
            yPercent: 0,
            duration: 5,
            opacity: 0.2,
            stagger: 0.25,
            ease: "slow(0.7,0.7,false)",
         })
         .to(
            ".loader__item-2",
            {
               yPercent: 0,
               duration: 5,
               opacity: 0.2,
               stagger: 0.25,
               ease: "slow(0.7,0.7,false)",
            },
            "<",
         )
         .set(".loader__item-1", { opacity: 0 })
         .set(".loader__item-2", { opacity: 0 })
         .to(
            ".loader__title",
            {
               opacity: 1,
               duration: 1,
               scale: 1.3,
            },
            "-=3",
         )
         .to(
            ".loader-title-let",
            {
               color: "#ff7d45",
               duration: 1,
            },
            ">",
         )
         .to(
            ".loader",
            {
               yPercent: -100,
               duration: 1,
            },
            "-=0.3",
         )
         .set(".loader", {
            yPercent: -1000,
         });
   } else {
      tlLoader
         .set(".loader__item-1", { xPercent: 100 })
         .set(".loader__item-2", { xPercent: 100 })
         .set(".loader__title", { opacity: 0 })
         .to(".loader__item-1", {
            xPercent: -20,
            duration: 6,
            opacity: 0.2,
            stagger: 0.25,
            ease: "slow(0.7,0.7,false)",
         })
         .to(
            ".loader__item-2",
            {
               xPercent: -20,
               duration: 6,
               opacity: 0.2,
               stagger: 0.25,
               ease: "slow(0.7,0.7,false)",
            },
            "<",
         )
         .to(
            ".loader__title",
            {
               opacity: 1,
               duration: 1,
               scale: 1.3,
            },
            "-=3",
         )
         .to(
            ".loader-title-let",
            {
               color: "#ff7d45",
               duration: 1,
            },
            ">",
         )
         .to(
            ".loader",
            {
               yPercent: -100,
               duration: 1,
            },
            "-=0.3",
         )
         .set(".loader__item-1", { opacity: 0 })
         .set(".loader__item-2", { opacity: 0 })
         .set(".loader", {
            yPercent: -1000,
         });
   }

   // Main Code
   document.addEventListener("click", documentAction);

   function documentAction(e) {
      let targetElement = e.target;

      if (targetElement.closest("#searchButton")) {
         const headerSearchForm = document.querySelector("#searchForm");

         headerSearchForm.classList.toggle("_active");
         headerSearchForm.classList.toggle("top-full");
         headerSearchForm.classList.toggle("invisible");
         headerSearchForm.classList.toggle("opacity-0");
      } else if (!targetElement.closest("#searchForm") && document.querySelector("#searchForm._active")) {
         const headerSearchForm = document.querySelector("#searchForm");

         headerSearchForm.classList.toggle("_active");
         headerSearchForm.classList.toggle("top-full");
         headerSearchForm.classList.toggle("invisible");
         headerSearchForm.classList.toggle("opacity-0");
      }
   }

   function changeCursor() {
      if (window.innerWidth < 991.98 ) return;

      const cursor = document.querySelector('#cursor');
      const follower = document.querySelector('#follower');
      const links = document.querySelectorAll('.link');

      let posX = 0;
      let posY = 0;

      let mouseX = 0;
      let mouseY = 0;
      
      gsap.to('#cursor', {
         repeat: -1,
         duration: 0.01,
         onRepeat: () => {
            posX += (mouseX - posX) / 10;
            posY += (mouseY - posY) / 10;

            gsap.set('#follower', {
               css: {
                  left: posX -12,
                  top: posY - 12,
               }
            });
            gsap.set('#cursor', {
               css: {
                  left: mouseX,
                  top: mouseY,
               }
            })
         }
      });

      window.addEventListener('mousemove', function(e) {
         mouseX = e.clientX;
         mouseY = e.clientY;
      });

      links.forEach(link => {
         link.addEventListener('mouseenter', () => {
            cursor.classList.add('_active');
            follower.classList.add('_active');

         });
         link.addEventListener('mouseleave', () => {
            cursor.classList.remove('_active');
            follower.classList.remove('_active'); 
         })
      });
   }
   changeCursor();

   if (document.querySelector(".hero-slider")) {
      const mainSlider = new Swiper(".hero-slider", {
         observer: true,
         observeParents: true,
         slidesPerView: 1,
         spaceBetween: 0,
         watchOverflow: true,
         speed: 800,
         preloadImages: false,
         parallax: true,
         pagination: {
            el: ".hero-slider-pagination",
         },
      });
   }
   if (document.querySelector(".category-slider")) {
      const categorySlider = new Swiper(".category-slider", {
         observer: true,
         observeParents: true,
         slidesPerView: 3.15,
         spaceBetween: 49,
         watchOverflow: true,
         speed: 800,
         preloadImages: false,
         parallax: true,
         breakpoints: {
            320: {
               slidesPerView: 1.2,
               spaceBetween: 20,
            },
            480: {
               slidesPerView: 1.8,
               spaceBetween: 20,
            },
            768: {
               slidesPerView: 2.5,
               spaceBetween: 30,
            },
            992: {
               slidesPerView: 3.1,
               spaceBetween: 30,
            },
            1200: {
               slidesPerView: 3.15,
               spaceBetween: 49,
            },
         },
      });
   }
});
