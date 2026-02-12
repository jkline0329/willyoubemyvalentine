(function () {
  'use strict';

  var NO_MESSAGES = [
    'Interesting... this button seems to be broken',
    'Are you sure?',
    'Are you serious right now?',
    'So you want to choose violence?',
    'You hate me',
    'PICK YES NOW NOW NOW'
  ];

  var EFFECTS = [
    'effect-shake',
    'effect-bounce',
    'effect-pop',
    'effect-wiggle',
    'effect-flip',
    'effect-pulse'
  ];

  var noClickIndex = 0;
  var noMessageEl = document.getElementById('no-message');
  var noMessageWrap = document.getElementById('no-message-wrap');
  var btnNo = document.getElementById('btn-no');
  var btnYes = document.getElementById('btn-yes');
  var askScreen = document.getElementById('ask-screen');
  var yesScreen = document.getElementById('yes-screen');
  var yesMessageEl = document.getElementById('yes-message');
  var yesGifEl = document.getElementById('yes-gif');

  function getNextNoMessage() {
    var msg = NO_MESSAGES[noClickIndex];
    noClickIndex = (noClickIndex + 1) % NO_MESSAGES.length;
    return msg;
  }

  function triggerFunnyEffect() {
    var effect = EFFECTS[Math.floor(Math.random() * EFFECTS.length)];
    noMessageEl.classList.remove.apply(noMessageEl.classList, EFFECTS);
    noMessageEl.offsetHeight;
    noMessageEl.classList.add(effect);
    setTimeout(function () {
      noMessageEl.classList.remove(effect);
    }, 600);
  }

  function showNoMessage() {
    var text = getNextNoMessage();
    noMessageEl.textContent = text;
    triggerFunnyEffect();
  }

  function showYesScreen() {
    askScreen.classList.remove('active');
    yesScreen.classList.add('active');
    yesScreen.setAttribute('aria-hidden', 'false');
  }

  btnNo.addEventListener('click', function () {
    showNoMessage();
  });

  btnYes.addEventListener('click', function () {
    showYesScreen();
  });

  // Optional: keyboard accessibility
  btnYes.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      showYesScreen();
    }
  });

  btnNo.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      showNoMessage();
    }
  });
})();
