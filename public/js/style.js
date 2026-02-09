const input = document.getElementById("address");
const suggest = document.getElementById("suggest");

input.addEventListener("input", async () => {
  const q = input.value.trim();
  if (q.length < 2) return suggest.innerHTML = "";

  const res = await fetch(`/api/address/search?q=${q}`);
  const data = await res.json();

  suggest.innerHTML = data.map(i =>
    `<div onclick="selectAddr('${i.ward}, ${i.district}, ${i.province}')">
      ${i.ward} - ${i.district} - ${i.province}
    </div>`
  ).join("");
});

function selectAddr(val) {
  input.value = val.replace(/^, /, "");
  suggest.innerHTML = "";
}
