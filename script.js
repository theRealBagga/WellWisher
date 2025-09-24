document.addEventListener('DOMContentLoaded', () => {
  // change day-night background
  let body = document.getElementById('page');
  let currentHours = new Date().getHours();
  if (currentHours > 18 || currentHours < 6) {
    body.classList.add("night");
  } else {
    body.classList.add("day");
  }

  // function to calculate next birthday timestamp
  function getBirthday(year) {
    return new Date(`${year}-09-25T00:00:00`).getTime();
  }

  let now = new Date();
  let year = now.getFullYear();
  let birthDay = getBirthday(year);

  // if already passed this year, move to next year
  if (now.getTime() > birthDay + 24 * 60 * 60 * 1000) {
    birthDay = getBirthday(year + 1);
  }

  function updateCountdown() {
    let now = new Date().getTime();
    let remaining = birthDay - now;

    let seconds = Math.floor(remaining / 1000);
    let minutes = Math.floor(seconds / 60);
    let hours = Math.floor(minutes / 60);
    let days = Math.floor(hours / 24);

    seconds = seconds % 60;
    minutes = minutes % 60;
    hours = hours % 24;

    // show wishes for 24 hrs on birthday
    if (remaining <= 0 && remaining >= -(24 * 60 * 60 * 1000)) {
      document.getElementById('hbd').innerText = "Many Many Happy Returns of the Day 🥳🎂";
      document.getElementById('time-remaining-para').innerText = "Happy Birthday! Jeetu";
      document.getElementById('timer').innerText = "May your day be filled with laughter, love, and all the happiness you truly deserve.";
    }
    // if birthday is over, reset to next year and show countdown
    else if (remaining < -(24 * 60 * 60 * 1000)) {
      let nextYear = new Date().getFullYear() + 1;
      birthDay = getBirthday(nextYear);  // reset birthday instantly
    }
    // normal countdown
    else {
      document.getElementById('hbd').innerText = "Wait Bro!!!";
      document.getElementById('time-remaining-para').innerText = "Time Remaining";
      document.getElementById('timer').innerText = `${days}D : ${hours}H : ${minutes}M : ${seconds}S`;
    }
  }

  // run immediately and update every second
  updateCountdown();
  setInterval(updateCountdown, 1000);
});
