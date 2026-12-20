(function ($) {
  "use strict";

  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }

  document.addEventListener("DOMContentLoaded", () => {

    const tl = gsap.timeline();
    const svg = document.getElementById("preloaderSvg");
    const curve = "M0 502S175 272 500 272s500 230 500 230V0H0Z";
    const flat = "M0 2S175 1 500 1s500 1 500 1V0H0Z";

    tl.to(".preloader-heading .load-text, .preloader-heading .cont", {
      delay: 1,
      y: -80,
      opacity: 0,
      duration: 0.6,
    })

      .to(svg, {
        duration: 0.6,
        attr: { d: curve },
        ease: "power2.inOut",
      })

      .to(svg, {
        duration: 0.6,
        attr: { d: flat },
        ease: "power2.inOut",
      })

      .to(".preloader", {
        y: "-130%",
        duration: 0.8,
        ease: "power4.inOut",
      })

      .set(".preloader", {
        display: "none",
        zIndex: -1,
      })
      .call(() => {

        if (typeof ScrollTrigger !== "undefined") {
          ScrollTrigger.refresh();
        }

        if (window.location.hash) {
          const target = $(window.location.hash);
          if (target.length) {
            const headerOffset = 90;
            const targetPos = Math.max(0, target.offset().top - headerOffset);
            $("html, body").stop().animate({ scrollTop: targetPos }, 600);
          }
        }
      });
  });

  $(window).on("scroll", function () {
    if ($(window).scrollTop() >= 260) {
      $(".header").addClass("fixed-header");
    } else {
      $(".header").removeClass("fixed-header");
    }
  });

  $(".tw-hamburger-toggle").on("click", function () {
    $(".tw-header-side-menu").slideToggle("tw-header-side-menu");
  });
  if ($(".tw-main-menu-content").length && $(".tw-main-menu-mobile").length) {
    let mobileNavContainer = document.querySelector(".tw-main-menu-mobile");
    if (!mobileNavContainer.querySelector("ul")) {
      let navContent = document.querySelector(".tw-main-menu-content").outerHTML;
      mobileNavContainer.innerHTML = navContent;
    }
    let arrow = $(".tw-main-menu-mobile .has-dropdown > a");
    arrow.each(function () {
      let self = $(this);
      let arrowBtn = document.createElement("BUTTON");
      arrowBtn.classList.add("dropdown-toggle-btn");
      arrowBtn.innerHTML = "<i class='ph ph-caret-right'></i>";
      self.append(function () {
        return arrowBtn;
      });
      self.find("button").on("click", function (e) {
        e.preventDefault();
        let self = $(this);
        self.toggleClass("dropdown-opened");
        self.parent().toggleClass("expanded");
        self
          .parent()
          .parent()
          .addClass("dropdown-opened")
          .siblings()
          .removeClass("dropdown-opened");
        self.parent().parent().children(".tw-submenu").slideToggle();
      });
    });
  }

  $(".tw-offcanvas-open-btn").on("click", function () {
    $(".tw-offcanvas-2-area").addClass("opened");

    setTimeout(() => {
      $(".tw-text-hover-effect-word").addClass("animated-text");
    }, 900);
  });

  $(".tw-offcanvas-2-close-btn").on("click", function () {
    setTimeout(() => {
      $(".tw-text-hover-effect-word").removeClass("animated-text");
    }, 1200);

    $(".tw-offcanvas-2-area").removeClass("opened");
    $(".body-overlay").removeClass("opened");
  });

  $(".tw-offcanvas-2-area a[href^='#'], .twoffcanvas a[href^='#']").on("click", function () {
    $(".tw-text-hover-effect-word").removeClass("animated-text");
    $(".tw-offcanvas-2-area").removeClass("opened");
    $(".twoffcanvas").removeClass("opened");
    $(".body-overlay").removeClass("opened apply");
  });

  $(".tw-menu-bar").on("click", function () {
    $(".twoffcanvas").addClass("opened");
    $(".body-overlay").addClass("apply");
  });
  $(".close-btn").on("click", function () {
    $(".twoffcanvas").removeClass("opened");
    $(".body-overlay").removeClass("apply");
  });
  $(".body-overlay").on("click", function () {
    $(".twoffcanvas").removeClass("opened");
    $(".body-overlay").removeClass("apply");
  });

  AOS.init({
    once: false,
    offset: 0,
    anchorPlacement: "top-bottom",
  });

  function back_to_top() {
    var btn = $("#back_to_top");
    var btn_wrapper = $(".back-to-top-wrapper");
    $(window).on("scroll", function () {
      if ($(this).scrollTop() > 300) {
        btn_wrapper.addClass("back-to-top-btn-show");
      } else {
        btn_wrapper.removeClass("back-to-top-btn-show");
      }
    });

    btn.on("click", function (e) {
      e.preventDefault();
      $("html, body").animate({ scrollTop: 0 }, 300);
    });
  }
  back_to_top();

  $(".open-popup").magnificPopup({
    type: "iframe",
    removalDelay: 300,
    mainClass: "mfp-fade",
  });

  new PureCounter();
  new PureCounter({
    filesizing: true,
    selector: ".filesizecount",
    pulse: 2,
  });

  function service_animation() {
    var active_bg = $(".feature-widget .active-bg");
    var element = $(".feature-widget .current");
    $(".feature-widget .feature-2-item").on("mouseenter", function () {
      var e = $(this);
      activeService(active_bg, e);
    });
    $(".feature-widget").on("mouseleave", function () {
      element = $(".feature-widget .current");
      activeService(active_bg, element);
      element.closest(".feature-2-item").siblings().removeClass("mleave");
    });
    activeService(active_bg, element);
  }
  service_animation();
  function activeService(active_bg, e) {
    if (!e.length) {
      return false;
    }
    var topOff = e.offset().top;
    var height = e.outerHeight();
    var menuTop = $(".feature-widget").offset().top;
    e.closest(".feature-2-item").removeClass("mleave");
    e.closest(".feature-2-item").siblings().addClass("mleave");
    active_bg.css({ top: topOff - menuTop + "px", height: height + "px" });
  }
  $(".feature-widget .feature-2-item").on("click", function () {
    $(".feature-widget .feature-2-item").removeClass("current");
    $(this).addClass("current");
  });

  $(".service-two-list-wrap .service-two-list-item").on(
    "mouseenter",
    function () {
      $("#service-two-thumb").removeClass().addClass($(this).attr("rel"));
      $(this).addClass("active").siblings().removeClass("active");
    },
  );

  $(".bg-img").each(function () {
    var img = $(this).data("background-image");
    if (img) {
      $(this).css("background-image", "url('" + img + "')");
    }
  });

  $(document).ready(function () {
    $(".service-ip-wrapper").on("mouseenter", function () {
      $(this).addClass("active").siblings().removeClass("active");
    });

    $(".service-ip-wrapper").on("mouseenter", function () {
      $(this).addClass("active");
      $(this)
        .parent()
        .siblings()
        .find(".service-ip-wrapper")
        .removeClass("active");
    });
  });

  $(document).ready(function () {
    function initRipples() {
      $(".ripple-image").each(function () {
        var $container = $(this);
        var $img = $container.find("img").first();

        if ($img.length === 0) return;

        var img = new Image();
        img.src = $img.attr("src");

        img.onload = function () {
          var imgURL = img.src;

          $container.css({
            "background-image": "url(" + imgURL + ")",
            "background-size": "cover",
            "background-position": "center center",
          });

          if (typeof $container.ripples === "function") {
            $container.ripples({
              resolution: 400,
              perturbance: 0.03,
              imageUrl: imgURL,
            });
          }

          $img.hide();
        };
      });
    }

    initRipples();
  });

  $(document).ready(function () {
    const $contactForm = $("#contact-form");
    if (!$contactForm.length) return;

    const $nameInput = $("#contact-name");
    const $emailInput = $("#contact-email");
    const $subjectInput = $("#contact-subject");
    const $messageInput = $("#contact-message");
    const $submitBtn = $("#contact-submit-btn");
    const $btnSpinner = $submitBtn.find(".contact-btn-spinner");
    const $btnText = $submitBtn.find(".contact-btn-text");
    const $statusAlert = $("#contact-status-alert");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function validateField($input, isValid, errorSelector, customMsg) {
      const $err = $(errorSelector);
      if (!isValid) {
        $input.addClass("is-invalid").removeClass("is-valid");
        $input.attr("aria-invalid", "true");
        if (customMsg) {
          $err.text(customMsg);
        }
        $err.removeClass("d-none");
        return false;
      } else {
        $input.removeClass("is-invalid").addClass("is-valid");
        $input.attr("aria-invalid", "false");
        $err.addClass("d-none");
        return true;
      }
    }

    $nameInput.on("input blur", function () {
      if ($contactForm.data("submitted")) {
        validateField($nameInput, $.trim($nameInput.val()).length >= 2, "#contact-name-error");
      }
    });

    $emailInput.on("input blur", function () {
      if ($contactForm.data("submitted")) {
        const val = $.trim($emailInput.val());
        validateField($emailInput, emailRegex.test(val), "#contact-email-error");
      }
    });

    $subjectInput.on("input blur", function () {
      if ($contactForm.data("submitted")) {
        validateField($subjectInput, $.trim($subjectInput.val()).length >= 2, "#contact-subject-error");
      }
    });

    $messageInput.on("input blur", function () {
      if ($contactForm.data("submitted")) {
        validateField($messageInput, $.trim($messageInput.val()).length >= 5, "#contact-message-error");
      }
    });

    $contactForm.on("submit", async function (e) {
      e.preventDefault();
      if ($contactForm.data("sending")) return;
      $contactForm.data("submitted", true);

      const nameVal = $.trim($nameInput.val());
      const emailVal = $.trim($emailInput.val());
      const subjectVal = $.trim($subjectInput.val());
      const messageVal = $.trim($messageInput.val());

      const isNameValid = validateField(
        $nameInput,
        nameVal.length >= 2 && nameVal.length <= 120,
        "#contact-name-error",
        "Please enter your name (at least 2 characters)."
      );
      const isEmailValid = validateField(
        $emailInput,
        emailRegex.test(emailVal) && emailVal.length <= 254,
        "#contact-email-error",
        "Please enter a valid email address."
      );
      const isSubjectValid = validateField(
        $subjectInput,
        subjectVal.length >= 2 && subjectVal.length <= 200,
        "#contact-subject-error",
        "Please enter a subject (at least 2 characters)."
      );
      const isMessageValid = validateField(
        $messageInput,
        messageVal.length >= 5 && messageVal.length <= 5000,
        "#contact-message-error",
        "Please enter your message (at least 5 characters)."
      );

      if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
        $statusAlert
          .removeClass("d-none alert-success")
          .addClass("alert-danger")
          .html(
            '<div class="d-flex align-items-center tw-gap-2">' +
              '<i class="ph ph-warning-circle tw-text-xl flex-shrink-0"></i>' +
              '<span><strong>Please fix the errors above</strong> and complete all required fields.</span>' +
            '</div>'
          );

        $contactForm.find(".is-invalid").first().focus();
        return;
      }

      $contactForm.data("sending", true);
      $submitBtn.prop("disabled", true);
      $contactForm.attr("aria-busy", "true");
      $btnSpinner.removeClass("d-none");
      $btnText.text("SENDING...");
      $statusAlert.addClass("d-none").removeClass("alert-success alert-danger").empty();

      const payload = new FormData();
      payload.append("name", nameVal);
      payload.append("email", emailVal);
      payload.append("subject", subjectVal);
      payload.append("message", messageVal);
      payload.append("_gotcha", $contactForm.find('[name="_gotcha"]').val() || "");

      try {
        const response = await fetch("https://formspree.io/f/mljnbaap", {
          method: "POST",
          headers: { Accept: "application/json" },
          body: payload
        });
        if (!response.ok) {
          if (response.status === 429) {
            $statusAlert.removeClass("d-none alert-success").addClass("alert-danger")
              .text("Too many messages. Please try again later.");
            return;
          }
          throw new Error("Submission rejected");
        }
        $statusAlert.removeClass("d-none alert-danger").addClass("alert-success")
          .text("Thank you! Your message has been sent successfully.");
        $contactForm[0].reset();
        $contactForm.data("submitted", false);
        $contactForm.find(".is-valid, .is-invalid").removeClass("is-valid is-invalid").removeAttr("aria-invalid");
        $contactForm.find(".contact-field-error").addClass("d-none");
      } catch (error) {
        $statusAlert.removeClass("d-none alert-success").addClass("alert-danger")
          .text("Unable to send your message. Please try again.");
      } finally {
        $contactForm.data("sending", false).removeAttr("aria-busy");
        $submitBtn.prop("disabled", false);
        $btnSpinner.addClass("d-none");
        $btnText.text("SEND MESSAGE");
      }
    });
  });
})(jQuery);
