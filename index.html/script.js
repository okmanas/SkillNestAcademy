// SkillNest Academy - Module 4 JavaScript
(function () {
  function $(id) { return document.getElementById(id); }

  // 1. Interactive menu (mobile toggle, closes after a link is clicked)
  var btn = $("menuBtn"), menu = $("menu");
  btn.addEventListener("click", function () { menu.classList.toggle("open"); });
  var links = menu.querySelectorAll("a");
  for (var a = 0; a < links.length; a++) {
    links[a].addEventListener("click", function () { menu.classList.remove("open"); });
  }

  // 2. Fee calculator (calculation + conditional)
  $("calcBtn").addEventListener("click", function () {
    var fee = Number($("calcCourse").value);
    var seats = Number($("calcSeats").value);
    var out = $("fee-result");
    if (!seats || seats < 1 || seats > 10) { alert("Please enter learners between 1 and 10."); return; }
    var total = fee * seats, discount = 0;
    if (seats >= 3) discount = total * 0.10;
    out.style.display = "block";
    out.textContent = "Total fee: Rs. " + total + " | Group discount: Rs. " + discount + " | You pay: Rs. " + (total - discount);
  });

  // 3. Highlight a row of the fee table on click (loop)
  var rows = document.querySelectorAll("#feeTable tbody tr");
  for (var i = 0; i < rows.length; i++) {
    rows[i].addEventListener("click", function () {
      for (var j = 0; j < rows.length; j++) rows[j].style.outline = "none";
      this.style.outline = "2px solid #1c4fa8";
    });
  }

  // 4. Enrolment form validation
  var form = $("enrolForm");
  function setError(id, text) {
    var f = $(id);
    $("e-" + id).textContent = text;
    f.classList.toggle("bad", text !== "");
    f.classList.toggle("ok", text === "" && f.value !== "");
    return text === "";
  }
  var checks = {
    fullname: function () {
      var v = $("fullname").value.trim();
      return setError("fullname", v.length < 3 ? "Enter your full name (at least 3 letters)." : /[^A-Za-z .]/.test(v) ? "Name can have letters only." : "");
    },
    email: function () {
      return setError("email", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($("email").value.trim()) ? "" : "Enter a valid email like name@example.com.");
    },
    phone: function () {
      return setError("phone", /^[6-9][0-9]{9}$/.test($("phone").value.trim()) ? "" : "Phone must be 10 digits starting with 6-9.");
    },
    course: function () {
      return setError("course", $("course").value === "" ? "Please choose a course." : "");
    },
    msg: function () {
      var n = $("msg").value.length;
      return setError("msg", n > 120 ? "Message is too long (" + n + "/120)." : "");
    }
  };
  for (var k in checks) { $(k).addEventListener("blur", checks[k]); }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var valid = true;
    for (var key in checks) { if (!checks[key]()) valid = false; }
    var box = $("success");
    if (valid) {
      box.style.display = "block";
      box.textContent = "Thank you, " + $("fullname").value.trim() + "! Your enquiry for " + $("course").value + " has been received.";
      alert("Enquiry submitted successfully!");
      form.reset();
      for (var k2 in checks) $(k2).classList.remove("ok");
    } else {
      box.style.display = "none";
    }
  });
})();