const RUNS = [
  ["swap", "Swap the next two steps", "“The butter is first of all.” The person cuts in while the robot talks and carries the soup. The two steps trade places 0.93 s after the last word, and the soup arrives as planned. Fast-RUA-9B wrote the plan."],
  ["redirect", "Change the current goal", "“No, pick up the front bowl instead.” The arm glides on while the person speaks and turns to the new bowl before it closes the gripper."],
  ["putback", "Take back the item in the hand", "“The cream cheese is refused.” The robot already holds it, so it puts it back on the table and goes on with the tomato sauce."],
  ["askback", "Answer without a name", "“Incorrect, my friend.” names no item. The robot offers one while it keeps carrying the juice, and the person says which one it should be."],
  ["cancel", "Cancel a later step", "“The butter won’t be served.” Step 2 is dropped, and step 1 goes on without a pause."]
];

const REAL_RUNS = [
  ["real_demo2", "Redirect the grasp", "“Wait, the tomato instead.” DuoRUA announces it is picking up the can; the person cuts in mid-reach, and the arm smoothly redirects to the tomato and places it in the basket."],
  ["real_demo3", "Pick “the other one”", "“No, the other one.” Given a choice of red or yellow block, DuoRUA announces the red block. The person rejects it without naming a color, and DuoRUA resolves the reference against its own announcement to pick the yellow block."],
  ["real_demo4", "Place on “the other one”", "“No, the other one.” Carrying the tomato toward the basket, DuoRUA announces the destination. The person corrects it without naming the plate, and the arm steers mid-carry to place the tomato on the plate."],
  ["real_demo5", "Change the destination", "“Wait, put it on the plate instead.” After picking up the tomato for the basket, DuoRUA hears the new target in flight, acknowledges the switch, and delivers the tomato to the plate."],
  ["real_demo6", "Put it back", "“Wait, not the tomato. Put it back.” The robot already holds the tomato on the way to the basket. It aborts the placement mid-air, returns the tomato to the table, and releases it."],
  ["real_demo7", "Slow down, stop, resume", "“Take it slow.” → “Hold on.” → “Go ahead.” Three live controls in one run: the arm slows down to 0.5× speed in motion, halts immediately on command, and resumes smoothly to finish placing the red block on the plate."],
  ["real_demo8", "Ignore a bystander aside", "“YiCheng Shi, did you buy milk?” While moving the tomato to the plate, the person speaks to someone else nearby. DuoRUA recognizes the remark is not directed at it and keeps moving without pausing."]
];

function mountRuns(runs, tabs, video, text, controlsId, ver) {
  if (!tabs || !video || !text) return;
  const q = ver ? `?v=${ver}` : "";
  function show(k, play) {
    const [id, , words] = runs[k];
    video.poster = `static/videos/${id}.jpg${q}`;
    video.src = `static/videos/${id}.mp4${q}`;
    text.textContent = words;
    [...tabs.children].forEach((b, j) => {
      b.setAttribute("aria-selected", j === k);
      b.tabIndex = j === k ? 0 : -1;
    });
    if (play) video.play().catch(() => {});
  }
  runs.forEach(([, name], k) => {
    const b = document.createElement("button");
    b.type = "button";
    b.role = "tab";
    b.textContent = name;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-controls", controlsId);
    b.onclick = () => show(k, true);
    b.onkeydown = e => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (d) {
        const n = (k + d + runs.length) % runs.length;
        show(n, false);
        tabs.children[n].focus();
      }
    };
    tabs.append(b);
  });
  show(0, false);
}

mountRuns(RUNS, document.getElementById("simtabs") || document.querySelector("#runs .tabs"), document.getElementById("clip"), document.getElementById("cliptext"), "clip", "");
mountRuns(REAL_RUNS, document.getElementById("realtabs"), document.getElementById("realclip"), document.getElementById("realcliptext"), "realclip", "7");

const allVideos = [...document.querySelectorAll("video")];
allVideos.forEach(v => {
  v.addEventListener("play", () => {
    allVideos.forEach(o => { if (o !== v && !o.paused) o.pause(); });
  });
});
