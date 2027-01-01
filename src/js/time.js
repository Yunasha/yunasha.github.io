function yearsSince(dateStr, timeZone = "Asia/Jakarta") {
  const start = Temporal.PlainDate.from(dateStr);
  const today = Temporal.Now.plainDateISO(timeZone);

  return start.until(today, { largestUnit: "year" }).years;
}


const age = yearsSince("2008-02-26");
const target = document.getElementById("age-text");
if (target) target.textContent = String(age);

