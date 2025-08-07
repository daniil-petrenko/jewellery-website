export default function scrollAnimation() {
   function onEntry(entries, observer) {
      entries.forEach(entry => {
         const target = entry.target;

         if (entry.isIntersecting) {
            target.classList.add('_active');

            if (target.hasAttribute('data-watch-once')) {
               observer.unobserve(target);
            }
         } else {
            if (!target.hasAttribute('data-watch-once')) {
               target.classList.remove('_active');
            }
         }
      });
   }

   const defaultThreshold = 0.25;
   const watchElements = document.querySelectorAll('[data-watch]');

   watchElements.forEach(element => {
      let threshold = parseFloat(element.getAttribute('data-watch-threshold'));
      if (isNaN(threshold)) {
         threshold = defaultThreshold;
      }

      const options = {
         threshold: threshold
      };

      const observer = new IntersectionObserver(onEntry, options);
      observer.observe(element);
   });
}