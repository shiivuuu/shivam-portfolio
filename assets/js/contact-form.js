(function () {
  var form = document.getElementById("contact-form");
  var alertBox = document.getElementById("contact-status-alert");
  if (!form || !alertBox) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("contact-name").value.trim();
    var email = document.getElementById("contact-email").value.trim();
    var subject = document.getElementById("contact-subject").value.trim();
    var message = document.getElementById("contact-message").value.trim();

    if (!name || !email || !subject || !message) {
      alertBox.className = "alert alert-danger tw-mb-6";
      alertBox.textContent = "Please fill in all fields before sending.";
      return;
    }

    var mailtoUrl =
      "mailto:Shivamm.30yadav@gmail.com?subject=" +
      encodeURIComponent(subject + " — from " + name) +
      "&body=" +
      encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);

    alertBox.className = "alert alert-success tw-mb-6";
    alertBox.textContent = "Opening your email client to send the message to Shivamm.30yadav@gmail.com...";
    window.location.href = mailtoUrl;
    form.reset();
  });
})();
