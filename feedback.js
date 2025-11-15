// feedback.js
document.addEventListener("DOMContentLoaded", () => {
  const stars = document.querySelectorAll(".star");
  const ratingHint = document.getElementById("ratingHint");
  const form = document.getElementById("feedbackForm");
  const clearBtn = document.getElementById("clearBtn");
  const resultDiv = document.getElementById("result");

  let currentRating = 0;

  // Star click/hover logic
  stars.forEach(star => {
    star.addEventListener("click", () => {
      currentRating = Number(star.dataset.value);
      updateStars();
    });
    star.addEventListener("mouseover", () => {
      highlightStars(Number(star.dataset.value));
    });
    star.addEventListener("mouseout", () => {
      updateStars();
    });
  });

  function highlightStars(n) {
    stars.forEach(s => {
      s.classList.toggle("active", Number(s.dataset.value) <= n);
      s.setAttribute("aria-checked", Number(s.dataset.value) === n ? "true" : "false");
    });
    ratingHint.textContent = `${n}/5`;
  }

  function updateStars() {
    highlightStars(currentRating);
    ratingHint.textContent = `${currentRating}/5`;
  }

  // Clear button
  clearBtn.addEventListener("click", () => {
    form.reset();
    currentRating = 0;
    updateStars();
    resultDiv.textContent = "";
  });

  // Replace this with your deployed Apps Script web app URL
  const WEBAPP_URL = "https://script.google.com/macros/s/AKfycby5qakka4cn7RxPsps6FKuPjwypB2Mcn5CgxBZ0jA4eFgd2B_7wgXOb_GOZMVoQmbheCg/exec";

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    resultDiv.textContent = "Sending...";

    const data = {
      name: document.getElementById("name").value.trim(),
      email: document.getElementById("email").value.trim(),
      college: document.getElementById("college").value.trim(),
      course: document.getElementById("course").value,
      semester: document.getElementById("semester").value,
      rating: currentRating,
      message: document.getElementById("message").value.trim()
    };

    try {
      const res = await fetch(WEBAPP_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      const json = await res.json();
      if (json && json.status === "success") {
        resultDiv.textContent = "Shukriya! Aapka feedback mil gaya.";
        form.reset();
        currentRating = 0;
        updateStars();
      } else {
        resultDiv.textContent = "Kuch gadbad hua: " + (json && json.message ? json.message : "Unknown error");
      }
    } catch (err) {
      resultDiv.textContent = "Network error: " + err.toString();
    }
  });
});
