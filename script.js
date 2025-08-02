const fakeSpeeds = [
  "🥔 Your internet is powered by a potato.",
  "🐌 Slower than a snail on vocation.",
  "⚡ Lightning fast! (If lightning was slow.)",
  "📡 Connecting via space pigeon.",
  "🔥 Blazing fast... in Internet Explorer standards.",
  "🧊 So cold, even your bits are frozen.",
  "🚀 you're faster than my motivation on monday.",
  "🧠 Smarter than AI.... but still buffering.",
  "📉 Speed test failed. Try using signals instead."
];

function testSpeed() {
  const result = document.getElementById('result');
  result.innerText = "Testing....";
  setTimeout(() => {
    const random = Math.floor(Math.random() * fakeSpeeds.length);
    result.innerText = fakeSpeeds[random];
  }, 2000); //simulate test delay
}

