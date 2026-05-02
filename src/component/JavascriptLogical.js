import { useEffect } from "react";

export default function JavascriptLogic() {
  useEffect(() => {
    const navbarLinks = document.querySelectorAll(".nav-menu .nav-link");
    const menuOpenButton = document.querySelector("#menu-open-button");
    const menuCloseButton = document.querySelector("#menu-close-button");

    if (!menuOpenButton || !menuCloseButton) return;

    // Toggle mobile menu visibility
    const handleMenuToggle = () => document.body.classList.toggle("show-mobile-menu");
    menuOpenButton.addEventListener("click", handleMenuToggle);

    // Close menu when the close button is clicked
    const handleMenuClose = () => menuOpenButton.click();
    menuCloseButton.addEventListener("click", handleMenuClose);

    // Close menu when nav link is clicked
    const handleNavLinkClick = () => menuOpenButton.click();
    navbarLinks.forEach((link) => link.addEventListener("click", handleNavLinkClick));

    // Initialize Swiper from global (CDN)
    let swiperInstance;
    if (window.Swiper) {
      swiperInstance = new window.Swiper(".slider-wrapper", {
        loop: true,
        grabCursor: true,
        spaceBetween: 25,
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
          dynamicBullets: true,
        },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
        breakpoints: {
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        },
      });
    }

    // Cleanup on unmount
    return () => {
      menuOpenButton.removeEventListener("click", handleMenuToggle);
      menuCloseButton.removeEventListener("click", handleMenuClose);
      navbarLinks.forEach((link) => link.removeEventListener("click", handleNavLinkClick));
      if (swiperInstance) swiperInstance.destroy();
    };
  }, []);

  return null; // Important: do not render anything
}
