import { useEffect } from "react";

const useScrollReveal = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const revealCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    };

    const observer = new IntersectionObserver(revealCallback, observerOptions);

    const scanAndObserve = () => {
      const elements = document.querySelectorAll(".reveal-on-scroll:not(.observed)");
      elements.forEach((el) => {
        el.classList.add("observed");
        observer.observe(el);
      });
    };

    // Initial scan
    scanAndObserve();

    // Re-scan periodically as a fallback for dynamic content
    const interval = setInterval(scanAndObserve, 1000);

    return () => {
      observer.disconnect();
      clearInterval(interval);
    };
  }, []);
};

export default useScrollReveal;
