// The pairing stands behind the # of the address, which browsers never send. It goes from here only to the app: by its own kind of link,
// or by the clipboard, where the app finds it when Start is pressed.
const PAIRING = /^[a-z0-9.-]{4,253}~[0-9a-f]{32}~[0-9a-f]{64}~[0-9a-f]{64}$/;
const pairing = location.hash.slice(1);
const at = (id) => document.getElementById(id);

if (PAIRING.test(pairing)) {
  at("about").textContent = "Only if it is your own computer: it can then see and use this phone.";
  at("connect").href = `opencode-link://pair/${pairing}`;
  at("steps").hidden = false;
  at("download").addEventListener("click", () => {
    navigator.clipboard?.writeText(pairing).then(() => { at("note").textContent = "After installing you can also just open the app and press Start."; }, () => {});
  });
}
