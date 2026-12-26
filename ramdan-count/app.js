let ramadanDate = new Date("2027-02-08T00:00:00+05:00");
let months = document.getElementById("months");
let days = document.getElementById("days");
let weeks = document.getElementById("weeks");
let hours = document.getElementById("hours");
let minutes = document.getElementById("minutes");
let seconds = document.getElementById("seconds");
let countdownWrapper = document.getElementById("countdownWrapper");
let secondsDisplay = document.getElementById("secondsDisplay");
let ramadanBanner = document.getElementById("ramadanBanner");
function formatNumber(number) {
    if (number < 10) {
        return "0" + number;
    } else {
        return number;
    }
}
function updateCountdown() {
    let currentDate = new Date();
    let difference = ramadanDate.getTime() - currentDate.getTime();

    if (difference <= 0) {
        countdownWrapper.hidden = true;
        secondsDisplay.hidden = true;
        ramadanBanner.hidden = false;
        clearInterval(countdownInterval);
    } else {
        let totalSeconds = Math.floor(difference / 1000);
        let totalMinutes = Math.floor(totalSeconds / 60);
        let totalHours = Math.floor(totalMinutes / 60);
        let totalDays = Math.floor(totalHours / 24);
        let remainingSeconds = totalSeconds % 60;
        let remainingMinutes = totalMinutes % 60;
        let remainingHours = totalHours % 24;
        let totalMonths = Math.floor(totalDays / 30.436875);
        let totalWeeks = Math.floor(totalDays / 7);
        months.textContent = formatNumber(totalMonths);
        days.textContent = formatNumber(totalDays);
        weeks.textContent = formatNumber(totalWeeks);
        hours.textContent = formatNumber(totalHours);
        minutes.textContent = formatNumber(remainingMinutes);
        seconds.textContent = formatNumber(remainingSeconds);
    }
}
updateCountdown();

let countdownInterval = setInterval(updateCountdown, 1000);
