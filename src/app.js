function myBirthday() {
  const birthday = new Date("2027-02-21T00:00:00");
  const now = new Date();
  const difference = birthday - now;

  if (difference <= 0) {
    document.getElementById("countdown").innerHTML = `
      <span class="countdown-text">День Народження</span>
      <div>
        <span class="time-block">
          <span class="time-number">00</span>
          <span class="time-label">днів</span>
        </span>
        <span class="time-block">
          <span class="time-number">00</span>
          <span class="time-label">годин</span>
        </span>
        <span class="time-block">
          <span class="time-number">00</span>
          <span class="time-label">хвилин</span>
        </span>
        <span class="time-block">
          <span class="time-number">00</span>
          <span class="time-label">секунд</span>
        </span>
      </div>
    `;
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );
  const mins = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((difference % (1000 * 60)) / 1000);

  document.getElementById("countdown").innerHTML = `
    <span class="countdown-text">День Народження</span>
    <div>
      <span class="time-block">
        <span class="time-number">${days.toString().padStart(2, "0")}</span>
        <span class="time-label">днів</span>
      </span>
      <span class="time-block">
        <span class="time-number">${hours.toString().padStart(2, "0")}</span>
        <span class="time-label">годин</span>
      </span>
      <span class="time-block">
        <span class="time-number">${mins.toString().padStart(2, "0")}</span>
        <span class="time-label">хвилин</span>
      </span>
      <span class="time-block">
        <span class="time-number">${secs.toString().padStart(2, "0")}</span>
        <span class="time-label">секунд</span>
      </span>
    </div>
  `;
}

myBirthday();
setInterval(myBirthday, 1000);
