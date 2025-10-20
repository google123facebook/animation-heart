const bodyElm = document.querySelector("body");

const heart = document.querySelector(".heart");

let prevTime = 0;

const digit = [];
function randInt(min = 0, max = 15) {
  return digit[Math.floor(Math.random() * (max - min + 1) + min)];
}

function randFac(min = 0, max = 1) {
  return Math.random() * (max - min) + min;
}

function getRandomColor() {
  return `#${randInt()}${randInt()}${randInt()}${randInt()}${randInt()}${randInt()}`;
}

for (let i = 0; i < 10; ++i) {
  digit.push(`${i}`);
}

for (let i = 0; i < 6; ++i) {
  digit.push(`${String.fromCharCode(97 + i)}`);
}

window.addEventListener("mousemove", (event) => {
  const nowTime = Date.now();

  prevTime = nowTime;

  const x = event.clientX;
  const y = event.clientY;

  for (let i = 0; i < 1; ++i) {
    const val = randFac(0, 1.5);
    const obj = {
      top: y + "px",
      left: x + "px",
      animationDuration: randFac(1.5, 2) + "s",
      color: getRandomColor(),
      transfrom: `scale(${val})`,
      animationDuration: `${1 / (val + 0.00001)}s`,
    };
    addHeart(obj);
  }
});

function addHeart(obj) {
  const newHeartElm = document.createElement("i");

  newHeartElm.setAttribute("class", "fa-solid fa-heart heart");

  newHeartElm.style.left = obj.left;
  newHeartElm.style.top = obj.top;
  newHeartElm.style.color = obj.color;
  newHeartElm.style.transform = `${obj.transfrom} translate(-50%, -50%)`;
  newHeartElm.style.animationDuration = obj.animationDuration;

  bodyElm.appendChild(newHeartElm);

  setTimeout(() => {
    newHeartElm.remove();
  }, 3000);
}
