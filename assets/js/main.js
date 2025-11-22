$(document).ready(function() {

  /* ---------- ВСПЛЫВАЮЩЕЕ УВЕДОМЛЕНИЕ ---------- */
  function showCartMessage(title) {
    const $msg = $("#cart-message");
    $msg.text(`✅ "${title}" added to your cart!`);
    $msg.stop(true, true).fadeIn(300).delay(1200).fadeOut(300);
  }

  /* ---------- ДОБАВЛЕНИЕ В КОРЗИНУ ---------- */
  function addToCart(title, author, price) {
    let cart = JSON.parse(localStorage.getItem("bookCart")) || [];
    const existingBook = cart.find(book => book.title === title);
    if (existingBook) {
      existingBook.quantity += 1;
    } else {
      cart.push({ title, author, price, quantity: 1, unitPrice: price });
    }
    localStorage.setItem("bookCart", JSON.stringify(cart));
    showCartMessage(title);
  }

  /* ---------- BOOKS PAGE ---------- */
  if ($(".book-card").length) {
    $(".book-card").hide().fadeIn(1000);
    $(".add-to-cart").click(function() {
      const bookCard = $(this).closest(".book-card");
      const title = bookCard.find(".card-title").text();
      const author = bookCard.find(".card-text").text().replace("by ", "");
      const price = parseFloat(bookCard.find(".fw-semibold").text().replace("$", "")) || 0;
      addToCart(title, author, price);
    });
  }

  /* ---------- CAROUSEL BUY NOW ---------- */
  if ($("#bookCarousel").length) {
    $("#bookCarousel .carousel-caption .btn").click(function(e) {
      e.preventDefault();
      const caption = $(this).closest(".carousel-caption");
      const title = caption.find("h5").text().replace(/"/g, "");
      const author = caption.find("p").text().replace("by ", "");
      const priceMap = {
        "Если наступит завтра": 9.99,
        "Грозовой перевал": 8.79,
        "Норвежский лес": 12.49
      };
      const price = priceMap[title] || 0;
      addToCart(title, author, price);
    });
  }

  /* ---------- CART PAGE ---------- */
  if ($("#cart-body").length) {
    function renderCart() {
      let cart = JSON.parse(localStorage.getItem("bookCart")) || [];
      const $body = $("#cart-body");
      $body.empty();
      if (cart.length === 0) {
        $body.append('<tr><td colspan="6" class="text-muted">Your cart is empty</td></tr>');
        $("#cart-total").text("$0.00");
        return;
      }
      let total = 0;
      cart.forEach((book, index) => {
        const price = (typeof book.price === 'number' && !isNaN(book.price)) 
                      ? book.price 
                      : (book.unitPrice || 0);
        const quantity = book.quantity || 1;
        const bookTotal = price * quantity;
        total += bookTotal;
        $body.append(`
          <tr>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>$${price.toFixed(2)}</td>
            <td>${quantity}</td>
            <td>$${bookTotal.toFixed(2)}</td>
            <td><button class="btn btn-danger btn-sm remove-btn" data-index="${index}">✖</button></td>
          </tr>
        `);
      });
      $("#cart-total").text(`$${total.toFixed(2)}`);
    }
    renderCart();
    $(document).on("click", ".remove-btn", function() {
      let cart = JSON.parse(localStorage.getItem("bookCart")) || [];
      const index = $(this).data("index");
      cart.splice(index, 1);
      localStorage.setItem("bookCart", JSON.stringify(cart));
      renderCart();
    });
  }

  /* ---------- CHECKOUT PAGE ---------- */
  if ($("#checkout-form").length) {
    const cart = JSON.parse(localStorage.getItem("bookCart")) || [];
    $("#checkout-form").submit(function(e) {
      e.preventDefault();
      if(cart.length === 0) return;
      const order = {
        fullName: $("#fullName").val(),
        email: $("#email").val(),
        address: $("#address").val(),
        payment: $("#payment").val(),
        date: new Date().toISOString(),
        items: cart
      };
      let orders = JSON.parse(localStorage.getItem("orders")) || [];
      orders.push(order);
      localStorage.setItem("orders", JSON.stringify(orders));
      localStorage.removeItem("bookCart");
      $("#checkout-notice").removeClass("d-none").hide().slideDown(400).delay(2000).slideUp(400);
      $(this)[0].reset();
    });
  }

  /* ---------- CONTACT PAGE ---------- */
  if ($("#contact-form").length) {
    $("#contact-form").submit(function(e) {
      e.preventDefault();
      const messageData = {
        name: $("#name").val(),
        email: $("#email").val(),
        message: $("#message").val(),
        date: new Date().toISOString()
      };
      let messages = JSON.parse(localStorage.getItem("contactMessages")) || [];
      messages.push(messageData);
      localStorage.setItem("contactMessages", JSON.stringify(messages));
      $("#contact-notice").removeClass("d-none").hide().slideDown(400).delay(1500).slideUp(400);
      $(this)[0].reset();
    });
  }

});

