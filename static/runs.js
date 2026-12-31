const RUNS = [
  ["swap", "Swap the next two steps", "“The butter is first of all.” The person cuts in while the robot talks and carries the soup. The two steps trade places 0.93 s after the last word, and the soup arrives as planned. Fast-RUA-9B wrote the plan."],
  ["redirect", "Change the current goal", "“No, pick up the front bowl instead.” The arm glides on while the person speaks and turns to the new bowl before it closes the gripper.."],
  ["putback", "Take back the item in the hand", "“The cream cheese is refused.” The robot already holds it, so it puts it back on the table and goes on with the tomato sauce."],
  ["askback", "Answer without a name", "“Incorrect, my friend.” names no item. The robot offers one while it keeps carrying the juice, and the person says which one it should be."],
  ["cancel", "Cancel a later step", "“The butter won’t be served.” Step 2 is dropped, and step 1 goes on without a pause."],
  ["fail", "A run that fails", "The dialogue goes right: the robot asks, the person agrees. The run still fails, because the cream cheese ends up leaning on the milk and does not count as in the basket."]
];
const tabs = document.querySelector(".tabs"), video = document.getElementById("clip"), text = document.getElementById("cliptext");
function show(k, play) {
  const [id, , words] = RUNS[k];
  video.poster = `static/videos/${id}.jpg`;
  video.src = `static/videos/${id}.mp4`;
  text.textContent = words;
  [...tabs.children].forEach((b, j) => { b.setAttribute("aria-selected", j === k); b.tabIndex = j === k ? 0 : -1; });
  if (play) video.play().catch(() => {});
}
RUNS.forEach(([, name], k) => {
  const b = document.createElement("button");
  b.type = "button"; b.role = "tab"; b.textContent = name; b.setAttribute("role", "tab"); b.setAttribute("aria-controls", "clip");
  b.onclick = () => show(k, true);
  b.onkeydown = e => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (d) { const n = (k + d + RUNS.length) % RUNS.length; show(n, false); tabs.children[n].focus(); }
  };
  tabs.append(b);
});
show(0, false);
