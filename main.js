(function ($) {
  "use strict";

  new WOW().init();

  //navbar cart
  $(".cart_link > a").on("click", function () {
    $(".mini_cart").addClass("active");
  });

  $(".mini_cart_close > a").on("click", function () {
    $(".mini_cart").removeClass("active");
  });

  //sticky navbar
  $(window).on("scroll", function () {
    var scroll = $(window).scrollTop();
    if (scroll < 100) {
      $(".sticky-header").removeClass("sticky");
    } else {
      $(".sticky-header").addClass("sticky");
    }
  });

  // background image
  function dataBackgroundImage() {
    $("[data-bgimg]").each(function () {
      var bgImgUrl = $(this).data("bgimg");
      $(this).css({
        "background-image": "url(" + bgImgUrl + ")", // concatenation
      });
    });
  }

  $(window).on("load", function () {
    dataBackgroundImage();
  });

  //for carousel slider of the slider section
  $(".slider_area").owlCarousel({
    animateOut: "fadeOut",
    autoplay: true,
    loop: true,
    nav: false,
    autoplayTimeout: 6000,
    items: 1,
    dots: true,
  });

  //product column responsive
  $(".product_column3").slick({
    centerMode: true,
    centerPadding: "0",
    slidesToShow: 5,
    arrows: true,
    rows: 2,
    prevArrow:
      '<button class="prev_arrow"><i class="ion-chevron-left"></i></button>',
    nextArrow:
      '<button class="next_arrow"><i class="ion-chevron-right"></i></button>',
    responsive: [
      {
        breakpoints: 400,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoints: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoints: 992,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
        },
      },
      {
        breakpoints: 1200,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 4,
        },
      },
    ],
  });

  //for tooltip
  $('[data-toggle="tooltip"]').tooltip();

  //tooltip active
  $(".action_links ul li a, .quick_button a").tooltip({
    animated: "fade",
    placement: "top",
    container: "body",
  });

  //product row activation responsive
  $(".product_row1").slick({
    centerMode: true,
    centerPadding: "0",
    slidesToShow: 5,
    arrows: true,
    prevArrow:
      '<button class="prev_arrow"><i class="ion-chevron-left"></i></button>',
    nextArrow:
      '<button class="next_arrow"><i class="ion-chevron-right"></i></button>',
    responsive: [
      {
        breakpoints: 400,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoints: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoints: 992,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
        },
      },
      {
        breakpoints: 1200,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 4,
        },
      },
    ],
  });

  // blog section
  $(".blog_column3").owlCarousel({
    autoplay: true,
    loop: true,
    nav: true,
    autoplayTimeout: 5000,
    items: 3,
    dots: false,
    margin: 30,
    navText: [
      '<i class="ion-chevron-left"></i>',
      '<i class="ion-chevron-right"></i>',
    ],
    responsiveClass: true,
    responsive: {
      0: {
        items: 1,
      },
      768: {
        items: 2,
      },
      992: {
        items: 3,
      },
    },
  });

  //navactive responsive
  $(".product_navactive").owlCarousel({
    autoplay: false,
    loop: true,
    nav: true,
    items: 4,
    dots: false,
    navText: [
      '<i class="ion-chevron-left arrow-left"></i>',
      '<i class="ion-chevron-right arrow-right"></i>',
    ],
    responsiveClass: true,
    responsive: {
      0: {
        items: 1,
      },
      250: {
        items: 2,
      },
      480: {
        items: 3,
      },
      768: {
        items: 4,
      },
    },
  });

  $(".modal").on("shown.bs.modal", function (e) {
    $(".product_navactive").resize();
  });

  $(".product_navactive a").on("click", function (e) {
    e.preventDefault();
    var $href = $(this).attr("href");
    $(".product_navactive a").removeClass("active");
    $(this).addClass("active");
    $(".product-details-large .tab-pane").removeClass("active show");
    $(".product-details-large " + $href).addClass("active show");
  });
})(jQuery);

let cart = [];
let notificationTimeout;

// Utility: format numbers with Rs.
function formatCurrency(num) {
  return "Rs. " + num.toLocaleString("en-IN");
}

// Show notification function
function showNotification(productName, price, isNewItem = true) {
  const notification = document.getElementById('cart-notification');
  const messageElement = document.getElementById('notification-message');
  const titleElement = document.getElementById('notification-title');
  
  if (!notification) {
    console.warn('Cart notification element not found. Please add the notification HTML to your page.');
    return;
  }
  
  // Clear any existing timeout
  if (notificationTimeout) {
    clearTimeout(notificationTimeout);
  }
  
  // Set notification content
  if (isNewItem) {
    titleElement.textContent = 'Item Added to Cart!';
    messageElement.textContent = `${productName} (${formatCurrency(price)}) added successfully`;
  } else {
    titleElement.textContent = 'Cart Updated!';
    messageElement.textContent = `${productName} quantity increased`;
  }
  
  // Show notification
  notification.classList.add('show');
  
  // Hide notification after 4 seconds
  notificationTimeout = setTimeout(() => {
    hideNotification();
  }, 4000);
}

// Hide notification function
function hideNotification() {
  const notification = document.getElementById('cart-notification');
  if (notification) {
    notification.classList.remove('show');
  }
  
  if (notificationTimeout) {
    clearTimeout(notificationTimeout);
  }
}

// Add product to cart
$(document).on("click", ".add_to_cart a", function (e) {
  e.preventDefault();

  let $product = $(this).closest(".single_product");
  let name = $product.find("h3 a").text();
  let priceText = $product.find(".current_price").text().replace(/[^\d]/g, "");
  let price = parseInt(priceText) || 1;
  let img = $product.find(".primary_img img").attr("src");

  // Check if already in cart
  let existing = cart.find(item => item.name === name);
  let isNewItem = !existing;
  
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name, price, img, qty: 1 });
  }

  renderCart();
  
  // Show notification
  showNotification(name, price, isNewItem);
});

// Remove item
$(document).on("click", ".cart_remove a", function (e) {
  e.preventDefault();
  let name = $(this).data("name");
  cart = cart.filter(item => item.name !== name);
  renderCart();
});

// Close notification when clicking the close button
$(document).on("click", ".notification-close", function() {
  hideNotification();
});

// Render cart in mini_cart
function renderCart() {
  let $miniCart = $(".mini_cart");
  let $itemsContainer = $miniCart.find(".cart_item").parent();

  // Remove old items
  $miniCart.find(".cart_item").remove();

  let subtotal = 0;
  cart.forEach(item => {
    subtotal += item.price * item.qty;

    let $item = $(`
      <div class="cart_item">
        <div class="cart_img">
          <a href="#"><img src="${item.img}" alt=""></a>
        </div>
        <div class="cart_info">
          <a href="#">${item.name}</a>
          <span class="quantity">Qty : ${item.qty}</span>
          <span class="price_cart">${formatCurrency(item.price * item.qty)}</span>
        </div>
        <div class="cart_remove">
          <a href="#" data-name="${item.name}"><i class="ion-android-close"></i></a>
        </div>
      </div>
    `);

    $miniCart.find(".cart_total").before($item);
  });

  // Update subtotal and cart count
  $miniCart.find(".cart_total span:last-child").text(formatCurrency(subtotal));
  $(".cart_quantity").text(cart.reduce((sum, i) => sum + i.qty, 0));
  $(".cart_text_quantity").text(formatCurrency(subtotal));
}