function showNotification(message, duration = 2000) {
  let notif = document.createElement('div');
  notif.className = 'notification';
  notif.textContent = message;
  document.body.appendChild(notif);
  setTimeout(() => {
    notif.remove();
  }, duration);
}

const codes = {
  "FREE100": { reward: 100, claimed: false },
  "FARMS4U": { reward: "farm", claimed: false },
  "AUTOBOOST": { reward: "autoclicker", claimed: false },
    "VVICTEST1": { reward: 100000, claimed: false},
    "VVICTEST2": { reward: -100000, claimed: false},
    "RESETME": { reward: -score, claimed: false }, // Example of a reset code
    "BOOSTME": { reward: "farm", claimed: false },
    "BOOSTME2": { reward: 100, claimed: false },
    "UNCLAIMABLE": { reward: 10000000, claimed: true }, // Example of an unclaimable code
    "MAN THIS AI SUCKS": { reward: 1, claimed: false },
    "MAN THIS AI REALLY SUCKS": { reward: 1, claimed: false },
    "MAN THIS AI HAS A GOOD SENSE OF HUMOR -- VIC :)": { reward: 1, claimed: false },
   "FREECODES": { reward: 1, claimed: false },
   "GOODAICODES": { reward: 1, claimed: false },
    "CHATGPT": { reward: 1, claimed: false },
    "DALLE": { reward: 1, claimed: false },
    "MIDJOURNEY": { reward: 1, claimed: false },
    "STABLEDIFFUSION": { reward: 1, claimed: false },
    "BARD": { reward: 1, claimed: false },
    "CLAIMALLCODES": { reward: 1, claimed: false },
    "ILOVEJOKING": { reward: 1, claimed: false },
    "MAN THIS AI SUCKS A WHOLE FRICKING LOT": { reward: 1, claimed: false },
    "AM I MEANT TO BE A PROGRAMMER": { reward: 1, claimed: false },
    "I HATE BUGS": { reward: 1, claimed: false },
    "DEBUGGING IS THE WORST": { reward: 1, claimed: false },
    "SO MUCH CODES": { reward: 1, claimed: false },
    "6": { reward: 6, claimed: false },
    "7": { reward: 7, claimed: false },
    "67": { reward: 67, claimed: false },
    "CHASESAYS67": { reward: -67, claimed: false },
    "ILOVE67": { reward: 67, claimed: false },
    "CHATGPTDALEWROTEALLTHESECODES": { reward: 1, claimed: false },
    "FREEPOINTS": { reward: 1000, claimed: false },
    "EXTRAPOINTS": { reward: 500, claimed: false },
    "MOREPOINTS": { reward: 250, claimed: false },
    "POINTSPOINTSPOINTS": { reward: 100, claimed: false },
    "CODESCODESCODES": { reward: 50, claimed: false },
    "ILOVECODES": { reward: 25, claimed: false },
   

};

function claimCode(code) {
  const entry = codes[code.toUpperCase()];
  if (!entry) {
    showNotification("Invalid code!");
    return;
  }
  if (entry.claimed) {
    showNotification("Code already claimed!");
    return;
  }
  if (typeof entry.reward === "number") {
    score += entry.reward;
    scoreSpan.textContent = score;
    showNotification(`You received ${entry.reward} points!`);
  } else if (entry.reward === "farm") {
    farmCount += 1;
    farmCountSpan.textContent = farmCount;
    showNotification("You received 1 farm!");
  } else if (entry.reward === "autoclicker") {
    autoClickerCount += 1;
    document.getElementById('autoclicker-count').textContent = autoClickerCount;
    showNotification("You received 1 autoclicker!");
  }
  entry.claimed = true;
  if (typeof saveGame === "function") saveGame();
}

document.getElementById('redeem-code-btn').addEventListener('click', () => {
  const codeInput = document.getElementById('code-input');
  claimCode(codeInput.value);
  codeInput.value = "";
});