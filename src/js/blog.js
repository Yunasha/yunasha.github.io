const response = await fetch(
  "https://endframe-server.tail100ae8.ts.net/server/yunasha/blog",
);

if (!response.ok) {
  throw new Error("Unable to fetch the blog data.");
}

const result = await response.json();
const data = result.data;

const sortedData = data.toSorted((a, b) =>
  Temporal.Instant.compare(
    Temporal.Instant.from(b.date),
    Temporal.Instant.from(a.date),
  ),
);

const fragment = document.createDocumentFragment();
sortedData.forEach((row) => {
  // console.log(row);

  const dateInstant = Temporal.Instant.from(row.date);
  const date = dateInstant.toZonedDateTimeISO("Asia/Jakarta");
  const titleText = `Log #${row.id} - ${row.title}`;
  const dateText = `${date.year}/${String(date.month).padStart(2, "0")}/${String(date.day).padStart(2, "0")} @ ${String(date.hour).padStart(2, "0")}.${String(date.minute).padStart(2, "0")}`;

  const divElement = document.createElement("div");
  const title = document.createElement("h1");
  const subtitle = document.createElement("h2");
  const content = document.createElement("p");
  const divider = document.createElement("div");

  divElement.appendChild(title);
  divElement.appendChild(subtitle);
  divElement.appendChild(content);
  divElement.appendChild(divider);

  title.innerText = titleText;
  subtitle.innerText = dateText;
  content.innerText = row.content;
  divider.classList.add("horizontal-divider")

  fragment.appendChild(divElement);
});

const blogElement = document.querySelector(`[tab-content="info-blog"]`);
blogElement.innerHTML = ``;
blogElement.appendChild(fragment);
console.log("blog loaded");
