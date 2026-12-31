/* Naeem Sabir | Web Technologies portfolio */
// Project records supply the gallery, live workbench and case study.
const projects = [
  {
    id: "chai",
    line: 84,
    evidence:
      "A 5% tip on Rs 1,000 brings the total to Rs 1,050. Three people each pay Rs 350.",
    title: "Chai Split",
    type: "Tools",
    alt: "A steaming cup of chai above Lahore at sunset",
    description:
      "Split a café bill with friends, right down to the last rupee.",
    tech: "HTML, CSS and JavaScript",
    problem:
      "Friends sharing a table need to agree on a tip and settle one bill. Rounding every share separately can leave money missing.",
    method:
      "Enter a whole-rupee bill and choose a tip. The calculator rounds the tip once, divides the total by the number of people and gives the first few people one extra rupee each until the remainder runs out.",
    test: "Rs 1,000 divided by three is a useful check. The result shows one share of Rs 334 and two of Rs 333. Setting the group size to zero hides the result and asks for a correction.",
    lesson:
      "The shares add up to the bill plus tip. Separating the remainder makes the answer easy to check. Only equal splits in whole rupees are supported. I’d add named, item-by-item orders next.",
    html: `<div class="workbench chai"><div class="scene cover0"></div><div class="tools">
 <div class="pair"><label>Bill (Rs)<input id="bill" type="number" min="1" max="1000000" value="1000"></label><label>People<input id="people" type="number" min="1" max="50" value="3"></label></div>
 <fieldset><legend>Tip</legend><div class="options" id="tips">${[0, 5, 10, 15].map((n) => `<button aria-pressed="${!n}" value="${n}">${n}%</button>`).join("")}</div></fieldset>
 <output id="shares" aria-live="polite"></output><button id="reset">Reset bill</button></div></div>`,
    start: splitBill,
  },
  {
    id: "pixel",
    line: 126,
    evidence:
      "A quick drag from left to right fills all 12 cells in the top row. Undo removes the line in one step.",
    title: "Pixel Pad",
    type: "Creative",
    alt: "Pencil drawing a rainbow in a lavender sky",
    description: "Draw a tiny pixel illustration and save it as a PNG.",
    tech: "HTML Canvas, CSS and JavaScript",
    problem:
      "A student making an icon needs a small drawing surface that works without installing an editor.",
    method:
      "An array stores 144 colours for a 12 by 12 grid. Pointer positions map to cells using the visible canvas rectangle. Keyboard users can move with arrow keys and paint with Space. Undo restores the last stroke.",
    test: "A quick drag filled only three of 12 cells. Connecting consecutive pointer positions filled the entire row. Undo removed the line in one step. The export uses a second canvas so the PNG has no grid lines.",
    lesson:
      "A drawing can stay intact while the display changes size. The result is a 480 by 480 PNG on white. Closing the demo discards changes. I’d save a draft locally next.",
    html: `<div class="workbench pixel"><div class="tools">
 <div class="palette" aria-label="Paint colours" role="group"></div>
 <canvas width="480" height="480" tabindex="0" aria-label="Pixel drawing. Arrow keys move, Space paints."></canvas>
 <p class="hint">Drag to draw, or use arrow keys and Space.</p>
 <div class="options"><button id="undo" disabled>Undo</button><button id="clear">Clear</button><button id="save">Save PNG</button></div></div></div>`,
    start: drawPixels,
  },
  {
    id: "focus",
    line: 290,
    evidence:
      "The ten-second session ends at 00:00 with one completed session and a full progress bar.",
    title: "Focus Grove",
    type: "Study",
    alt: "Bright green seedling in a clay pot in a forest",
    description:
      "Set a study timer and watch a little plant grow as you focus.",
    tech: "HTML, CSS and JavaScript timers",
    problem:
      "Students revising between classes may only have a few minutes. A growing plant makes the remaining time visible without reading a clock.",
    method:
      "Pick a session length, start and pause as needed. A deadline controls the time left. The plant grows in steps, and each complete session adds one plant to the count for this visit.",
    test: "A background tab may delay updates. The timer subtracts the current time from its deadline on every tick. A ten-second test checks pause, resume, reset and one completion without waiting for a full study session.",
    lesson:
      "The display catches up after a delay because the interval only redraws the clock. Closing the demo stops the timer. A future version could restore unfinished sessions after a refresh.",
    html: `<div class="workbench focus"><div class="forest"><div class="plant cover2"></div></div><div class="tools">
 <div class="options" id="lengths">${[10, 300, 900, 1500].map((n) => `<button aria-pressed="${n === 1500}" value="${n}">${n === 10 ? "10 sec" : n / 60 + " min"}</button>`).join("")}</div>
 <div id="clock" role="timer"></div><progress aria-label="Session progress" max="1" value="0"></progress>
 <p role="status" id="growth"></p><div class="options"><button id="start">Start</button><button id="reset">Reset</button></div>
 <p class="hint">Keep this project open to finish the session.</p></div></div>`,
    start: growPlant,
  },
];

function selectOption(buttons, active) {
  buttons.forEach((button) =>
    button.setAttribute("aria-pressed", button === active),
  );
}
function splitBill() {
  const bill = $("#bill"),
    people = $("#people"),
    out = $("#shares"),
    buttons = all("#tips button");
  let tip = 0;
  function calculate() {
    const b = bill.valueAsNumber,
      n = people.valueAsNumber;
    if (!Number.isInteger(b) || !bill.validity.valid || b < 1) {
      out.textContent = "Enter a whole bill from Rs 1 to Rs 1,000,000.";
      return;
    }
    if (!Number.isInteger(n) || !people.validity.valid || n < 1) {
      out.textContent = "Choose 1 to 50 people in whole numbers.";
      return;
    }
    const extra = Math.round((b * tip) / 100),
      total = b + extra,
      base = Math.floor(total / n),
      rest = total % n;
    const share = (count, amount) =>
      `${count} × Rs ${amount.toLocaleString("en-US")}`;
    out.innerHTML = `<small>Total Rs ${total.toLocaleString("en-US")} including Rs ${extra.toLocaleString("en-US")} tip</small><strong>${rest ? share(rest, base + 1) + "<br>" : ""}${share(n - rest, base)}</strong>`;
  }
  buttons.forEach(
    (b) =>
      (b.onclick = () => {
        tip = Number(b.value);
        selectOption(buttons, b);
        calculate();
      }),
  );
  bill.oninput = people.oninput = calculate;
  $("#reset").onclick = () => {
    bill.value = 1000;
    people.value = 3;
    buttons[0].click();
  };
  calculate();
}

function drawPixels() {
  const colors = {
    Coral: "#f35863",
    Gold: "#ffbf44",
    Mint: "#35bf95",
    Blue: "#5681fa",
    Purple: "#a471ed",
    Ink: "#161a3e",
    Eraser: "#ffffff",
  };
  const board = $("canvas"),
    undo = $("#undo"),
    white = colors.Eraser;
  const size = 12,
    unit = board.width / size,
    history = [];
  let ink = colors.Coral,
    cells = Array(size * size).fill(white),
    cursor = 0,
    painting = false,
    keyboard = false;
  [
    "01100110",
    "11111111",
    "11111111",
    "01111110",
    "00111100",
    "00011000",
  ].forEach((row, y) =>
    [...row].forEach((v, x) => {
      if (v === "1") cells[(y + 3) * size + x + 2] = ink;
    }),
  );
  for (const [name, hex] of Object.entries(colors)) {
    const b = document.createElement("button");
    b.title = name;
    b.setAttribute("aria-label", name);
    b.setAttribute("aria-pressed", ink === hex);
    b.style.background = hex;
    b.onclick = () => {
      ink = hex;
      selectOption(all(".palette button"), b);
    };
    $(".palette").append(b);
  }
  function render(target = board) {
    const ctx = target.getContext("2d");
    cells.forEach((color, i) => {
      const x = (i % size) * unit,
        y = Math.floor(i / size) * unit;
      ctx.fillStyle = color;
      ctx.fillRect(x, y, unit, unit);
      if (target === board) {
        ctx.strokeStyle = "#c3c7df";
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, unit, unit);
        if (keyboard && i === cursor) {
          ctx.strokeStyle = "#15173a";
          ctx.lineWidth = 5;
          ctx.strokeRect(x + 4, y + 4, unit - 8, unit - 8);
        }
      }
    });
    undo.disabled = !history.length;
  }
  function snapshot() {
    history.push(cells.slice());
    if (history.length > 60) history.shift();
  }
  let previous = null;
  function paint(e) {
    const r = board.getBoundingClientRect();
    const x = Math.floor(((e.clientX - r.left) / r.width) * size),
      y = Math.floor(((e.clientY - r.top) / r.height) * size);
    if (x < 0 || x >= size || y < 0 || y >= size) {
      previous = null;
      return;
    }
    // A fast gesture can skip cells between pointer events. Walk the longer axis.
    const from = previous || { x, y };
    const dx = x - from.x,
      dy = y - from.y;
    const steps = Math.max(Math.abs(dx), Math.abs(dy), 1);
    for (let i = 1; i <= steps; i++) {
      const col = from.x + Math.round((dx * i) / steps);
      const row = from.y + Math.round((dy * i) / steps);
      cells[row * size + col] = ink;
    }
    previous = { x, y };
    cursor = y * size + x;
    render();
  }
  board.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    previous = null;
    keyboard = false;
    painting = true;
    board.setPointerCapture(e.pointerId);
    snapshot();
    paint(e);
  };
  board.onpointermove = (e) => {
    if (painting && e.isPrimary) paint(e);
  };
  board.onpointerup = (e) => {
    if (e.isPrimary && painting) {
      paint(e);
      painting = false;
    }
  };
  board.onlostpointercapture = board.onpointercancel = () => {
    painting = false;
    previous = null;
  };
  board.onfocus = () => {
    keyboard = !painting;
    render();
  };
  board.onblur = () => {
    keyboard = false;
    render();
  };
  board.onkeydown = (e) => {
    const moves = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -size,
      ArrowDown: size,
    };
    if (!moves[e.key] && e.key !== " ") return;
    e.preventDefault();
    keyboard = true;
    if (e.key === " ") {
      snapshot();
      cells[cursor] = ink;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      const rowStart = cursor - (cursor % size);
      cursor = rowStart + (((cursor % size) + moves[e.key] + size) % size);
    } else cursor = (cursor + moves[e.key] + cells.length) % cells.length;
    render();
  };
  undo.onclick = () => {
    if (history.length) {
      cells = history.pop();
      render();
    }
  };
  $("#clear").onclick = () => {
    snapshot();
    cells.fill(white);
    render();
  };
  $("#save").onclick = () => {
    const image = document.createElement("canvas");
    image.width = image.height = board.width;
    render(image);
    const link = document.createElement("a");
    link.href = image.toDataURL();
    link.download = "pixel-pad.png";
    link.click();
  };
  render();
}

function growPlant() {
  const options = all("#lengths button"),
    start = $("#start"),
    status = $("#growth");
  let duration = 1500000,
    left = duration,
    end,
    interval,
    count = 0;
  function render() {
    const seconds = Math.ceil(left / 1000);
    $("#clock").textContent = [Math.floor(seconds / 60), seconds % 60]
      .map((n) => String(n).padStart(2, "0"))
      .join(":");
    const ratio = 1 - left / duration;
    $("progress").value = ratio;
    $(".plant").style.transform = `scale(${1 + Math.floor(ratio * 4) * 0.025})`;
    start.textContent = interval
      ? "Pause"
      : !left
        ? "Start again"
        : left === duration
          ? "Start"
          : "Resume";
    const message =
      (!left
        ? "Fully grown!"
        : interval
          ? "Growing…"
          : left === duration
            ? "Ready to grow"
            : "Paused") +
      " · Sessions finished: " +
      count;
    if (status.textContent !== message) status.textContent = message;
  }
  function stop() {
    clearInterval(interval);
    interval = null;
  }
  function tick() {
    left = Math.max(0, end - performance.now());
    if (!left) {
      stop();
      count++;
    }
    render();
  }
  function reset() {
    stop();
    left = duration;
    render();
  }
  options.forEach(
    (b) =>
      (b.onclick = () => {
        duration = Number(b.value) * 1000;
        selectOption(options, b);
        reset();
      }),
  );
  start.onclick = () => {
    if (interval) {
      stop();
      tick();
      return;
    }
    if (!left) left = duration;
    end = performance.now() + left;
    interval = setInterval(tick, 150);
    render();
  };
  $("#reset").onclick = reset;
  render();
  return stop;
}
