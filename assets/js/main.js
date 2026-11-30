document.addEventListener("DOMContentLoaded", () => {
  // ハンバーガーメニュー
  const header = document.querySelector(".js-header");
  const menuButton = document.querySelector(".js-menu");
  const navLinks = document.querySelectorAll(".js-nav-link");

  const toggleMenu = (isOpen) => {
    header.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("is-fixed", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
  };

  menuButton.addEventListener("click", () => {
    toggleMenu(!header.classList.contains("is-open"));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => toggleMenu(false));
  });

  window.matchMedia("(min-width: 768px)").addEventListener("change", (event) => {
    if (event.matches) toggleMenu(false);
  });

  // FAQアコーディオン
  const faqItems = document.querySelectorAll(".js-faq");

  faqItems.forEach((item) => {
    const button = item.querySelector(".js-faq-button");

    button.addEventListener("click", () => {
      const isOpen = item.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // フェードイン
  const fadeItems = document.querySelectorAll(".js-fadeIn");

  const fadeObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-show");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -10% 0px" }
  );

  fadeItems.forEach((item) => fadeObserver.observe(item));

  // SP追従ボタン（MVを過ぎたら表示、お問い合わせが見えたら非表示）
  const floating = document.querySelector(".js-floating");
  const mv = document.querySelector(".js-mv");
  const contact = document.querySelector(".js-contact");
  const visibility = { mvPassed: false, contactVisible: false };

  const updateFloating = () => {
    floating.classList.toggle("is-show", visibility.mvPassed && !visibility.contactVisible);
  };

  new IntersectionObserver(([entry]) => {
    visibility.mvPassed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
    updateFloating();
  }).observe(mv);

  new IntersectionObserver(([entry]) => {
    visibility.contactVisible = entry.isIntersecting;
    updateFloating();
  }).observe(contact);
});
