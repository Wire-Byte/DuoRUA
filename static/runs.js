const RUNS = [
  ["swap", "Swap the next two steps", "“The butter is first of all.” The person cuts in while the robot talks and carries the soup. The two steps trade places 0.93 s after the last word, and the soup arrives as planned. Fast-RUA-9B wrote the plan."],
  ["redirect", "Change the current goal", "“No, pick up the front bowl instead.” The arm glides on while the person speaks and turns to the new bowl before it closes the gripper."],
  ["putback", "Take back the item in the hand", "“The cream cheese is refused.” The robot already holds it, so it puts it back on the table and goes on with the tomato sauce."],
  ["askback", "Answer without a name", "“Incorrect, my friend.” names no item. The robot offers one while it keeps carrying the juice, and the person says which one it should be."],
  ["cancel", "Cancel a later step", "“The butter won’t be served.” Step 2 is dropped, and step 1 goes on without a pause."]
];

const REAL_RUNS = [
  ["real_demo1", "Pick and place", "“Put the tomato into the basket.” DuoRUA announces each step before committing to it. When the person stays silent, the arm completes the pick-and-place without hesitation."],
  ["real_demo2", "Redirect the grasp", "“Wait, the tomato instead.” DuoRUA announces it is picking up the can; the person cuts in mid-reach, and the arm smoothly redirects to the tomato and places it in the basket."],
  ["real_demo3", "Pick “the other one”", "“No, the other one.” Given a choice of red or yellow block, DuoRUA announces the red block. The person rejects it without naming a color, and DuoRUA resolves the reference against its own announcement to pick the yellow block."],
  ["real_demo4", "Place on “the other one”", "“No, the other one.” Carrying the tomato toward the basket, DuoRUA announces the destination. The person corrects it without naming the plate, and the arm steers mid-carry to place the tomato on the plate."],
  ["real_demo5", "Change the destination", "“Wait, put it on the plate instead.” After picking up the tomato for the basket, DuoRUA hears the new target in flight, acknowledges the switch, and delivers the tomato to the plate."],
  ["real_demo6", "Put it back", "“Wait, not the tomato. Put it back.” The robot already holds the tomato on the way to the basket. It aborts the placement mid-air, returns the tomato to the table, and releases it."],
  ["real_demo7", "Slow down, stop, resume", "“Take it slow.” → “Hold on.” → “Go ahead.” Three live controls in one run: the arm slows down in motion, halts immediately on command, and resumes smoothly to finish placing the red block on the plate."],
  ["real_demo8", "Ignore a bystander aside", "“YiCheng Shi, did you buy milk?” While moving the tomato to the plate, the person speaks to someone else nearby. DuoRUA recognizes the remark is not directed at it and keeps moving without pausing."]
];

function mountSingleRuns(runs, tabs, video, text, controlsId) {
  if (!tabs || !video || !text) return;
  function show(k, play) {
    const [id, , words] = runs[k];
    video.poster = `static/videos/${id}.jpg`;
    video.src = `static/videos/${id}.mp4`;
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

function mountDualRuns(runs, tabs, leftVideo, rightVideo, text) {
  if (!tabs || !leftVideo || !rightVideo || !text) return;
  rightVideo.muted = true;
  let syncing = false;

  function syncPair(src, dst) {
    src.addEventListener("play", () => {
      if (syncing) return;
      syncing = true;
      if (Math.abs(dst.currentTime - src.currentTime) > 0.15) {
        dst.currentTime = src.currentTime;
      }
      dst.play().catch(() => {});
      syncing = false;
    });
    src.addEventListener("pause", () => {
      if (syncing) return;
      syncing = true;
      if (!dst.paused) dst.pause();
      syncing = false;
    });
    src.addEventListener("seeked", () => {
      if (syncing) return;
      syncing = true;
      if (Math.abs(dst.currentTime - src.currentTime) > 0.15) {
        dst.currentTime = src.currentTime;
      }
      syncing = false;
    });
    src.addEventListener("ratechange", () => {
      if (syncing) return;
      syncing = true;
      dst.playbackRate = src.playbackRate;
      syncing = false;
    });
  }
  syncPair(leftVideo, rightVideo);
  syncPair(rightVideo, leftVideo);

  function show(k, play) {
    const [id, , words] = runs[k];
    leftVideo.poster = `static/videos/${id}.jpg?v=4`;
    leftVideo.src = `static/videos/${id}.mp4?v=4`;
    rightVideo.poster = `static/videos/${id}_global.jpg?v=4`;
    rightVideo.src = `static/videos/${id}_global.mp4?v=4`;
    rightVideo.muted = true;
    text.textContent = words;
    [...tabs.children].forEach((b, j) => {
      b.setAttribute("aria-selected", j === k);
      b.tabIndex = j === k ? 0 : -1;
    });
    if (play) {
      leftVideo.play().catch(() => {});
    }
  }

  runs.forEach(([, name], k) => {
    const b = document.createElement("button");
    b.type = "button";
    b.role = "tab";
    b.textContent = name;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-controls", "realclip");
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

mountSingleRuns(RUNS, document.getElementById("simtabs") || document.querySelector("#runs .tabs"), document.getElementById("clip"), document.getElementById("cliptext"), "clip");
mountDualRuns(REAL_RUNS, document.getElementById("realtabs"), document.getElementById("realclip"), document.getElementById("realclip-global"), document.getElementById("realcliptext"));

// Pause unrelated video groups when another starts playing
const groups = [
  [document.querySelector("#video video")],
  [document.getElementById("clip")],
  [document.getElementById("realclip"), document.getElementById("realclip-global")],
];
groups.forEach((grp, gi) => {
  grp.filter(Boolean).forEach(v => {
    v.addEventListener("play", () => {
      groups.forEach((other, oi) => {
        if (oi === gi) return;
        other.filter(Boolean).forEach(o => { if (!o.paused) o.pause(); });
      });
    });
  });
});
