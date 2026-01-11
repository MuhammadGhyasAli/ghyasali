import { useEffect } from 'react';

const useIntersectionObserver = () => {
  useEffect(() => {
    // Add fade-in animation to sections when they come into view
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in-up');
        }
      });
    }, {
      threshold: 0.1
    });

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
      observer.observe(section);
    });

    // Add skill bar animation
    const skillBars = document.querySelectorAll('.skillProgress');
    const observerOptions = {
      threshold: 0.5
    };

    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Reset and re-animate skill bars
          entry.target.style.width = '0';
          setTimeout(() => {
            entry.target.style.width = entry.target.getAttribute('data-width') || '0';
          }, 100);
        }
      });
    }, observerOptions);

    skillBars.forEach(bar => {
      // Store original width as data attribute
      const width = bar.style.width;
      bar.setAttribute('data-width', width);
      bar.style.width = '0'; // Start with 0 width
      skillObserver.observe(bar);
    });

    // Cleanup
    return () => {
      observer.disconnect();
      skillObserver.disconnect();
    };
  }, []);
};

export default useIntersectionObserver;
