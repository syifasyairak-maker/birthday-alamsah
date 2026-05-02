// ENTER WEBSITE
function enterWebsite() {

  const intro =
    document.getElementById('introScreen');

  const loading =
    document.getElementById('loadingScreen');

  // tampilkan loading
  loading.classList.add('show');

  // hilangkan intro
  intro.style.display = 'none';

  // setelah loading selesai
  setTimeout(() => {

    loading.style.display = 'none';

    // tampilkan website utama
    document.body.classList.add('loaded');

  }, 2200);

}

// STAR GENERATOR
const stars = document.getElementById('stars');

for (let i = 0; i < 150; i++) {

  const star = document.createElement('div');

  star.classList.add('star');

  star.style.left = Math.random() * 100 + 'vw';

  star.style.top = Math.random() * 100 + 'vh';

  star.style.animationDelay = Math.random() * 3 + 's';

  stars.appendChild(star);
}

// HEART RAIN
function createHeart() {

  const heart = document.createElement('div');

  heart.classList.add('heart');

  heart.innerHTML = '❤';

  heart.style.left = Math.random() * 100 + 'vw';

  heart.style.fontSize = (Math.random() * 20 + 10) + 'px';

  heart.style.animationDuration = (Math.random() * 3 + 3) + 's';

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}

setInterval(createHeart, 350);

// LETTER ANIMATION
const messages = document.querySelectorAll('.message');

const observer = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }

  });

}, {
  threshold: 0.3
});

messages.forEach((msg) => {
  observer.observe(msg);
});

// GIFT BUTTON
function openGift() {

  document.getElementById('giftBox').style.display = 'block';
}

// COUNTDOWN
const nextBirthday = new Date('May 3, 2027 00:00:00').getTime();

setInterval(() => {

  const now = new Date().getTime();

  const distance = nextBirthday - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));

  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (distance % (1000 * 60 * 60)) / (1000 * 60)
  );

  const seconds = Math.floor(
    (distance % (1000 * 60)) / 1000
  );

  document.getElementById('days').innerHTML = days;
  document.getElementById('hours').innerHTML = hours;
  document.getElementById('minutes').innerHTML = minutes;
  document.getElementById('seconds').innerHTML = seconds;

}, 1000);

window.onload = () => {

  const music = document.getElementById('bgMusic');

  music.volume = 0.7;

  document.body.addEventListener('click', () => {
    music.play();
  });

};

// CURSOR GLOW
const glow = document.querySelector('.cursor-glow');

document.addEventListener('mousemove', (e) => {

  glow.style.left = e.clientX + 'px';

  glow.style.top = e.clientY + 'px';

});

// SCROLL REVEAL
const revealElements = document.querySelectorAll(
  '.count-item, .photo-card, .open-card, .ending-text'
);

const revealObserver = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if(entry.isIntersecting){

      entry.target.classList.add('show');

    }

  });

}, {
  threshold: 0.2
});

revealElements.forEach((el) => {
  revealObserver.observe(el);
});

// OPEN WHEN FLIP
const openCards =
  document.querySelectorAll('.open-card');

openCards.forEach(card => {

  card.addEventListener('click', () => {

    card.classList.toggle('active');

  });

});

// TYPING INTRO
const typingText = document.getElementById('typingText');

const text =
  "Helloo Sayanggg";

let index = 0;

function typeText() {

  if(index < text.length){

    typingText.innerHTML += text.charAt(index);

    index++;

    setTimeout(typeText, 90);

  }

}

typeText();

// FINAL LINE REVEAL
const finalLine =
  document.querySelector('.final-line');

revealObserver.observe(finalLine);
// TYPEWRITER LETTER
const allMessages =
  document.querySelectorAll('.message');

allMessages.forEach((msg, index) => {

  const original =
    msg.innerHTML;

  msg.innerHTML = '';

  setTimeout(() => {

    let i = 0;

    const typing =
      setInterval(() => {

      if(i < original.length){

        msg.innerHTML +=
          original.charAt(i);

        i++;

      } else {

        clearInterval(typing);

      }

    }, 18);

  }, index * 1200);

});

// FLOATING HEART TRAIL
document.addEventListener('mousemove', (e) => {

  const heart =
    document.createElement('div');

  heart.className = 'heart-trail';

  heart.innerHTML = '❤';

  heart.style.left =
    e.pageX + 'px';

  heart.style.top =
    e.pageY + 'px';

  document.body.appendChild(heart);

  setTimeout(() => {

    heart.remove();

  }, 1200);

});

// SECRET LETTER
function openSecretLetter() {

  document
    .querySelector('.secret-envelope')
    .classList.toggle('open');

}

// BLOW CANDLE

function blowCandle() {

  const flame =
    document.getElementById('flame');

  const smoke =
    document.getElementById('smoke');

  const confettiContainer =
    document.querySelector('.confetti-container');

  const wishParticles =
    document.querySelector('.wish-particles');

  // FLAME OFF
  flame.classList.add('off');

  // SMOKE
  smoke.classList.add('show');

  // CONFETTI BURST
  for(let i = 0; i < 80; i++){

    const confetti =
      document.createElement('div');

    confetti.classList.add('confetti');

    confetti.style.width =
      Math.random() * 8 + 4 + 'px';

    confetti.style.height =
      Math.random() * 18 + 8 + 'px';

    confetti.style.left = '50%';

    confetti.style.top = '45%';

    confetti.style.opacity =
      Math.random();

    confetti.style.setProperty(
      '--x',
      Math.random()
    );

    confetti.style.setProperty(
      '--y',
      Math.random()
    );

    confetti.style.animationDelay =
      Math.random() * 0.3 + 's';

    confettiContainer.appendChild(confetti);

    setTimeout(() => {

      confetti.remove();

    }, 3000);

  }

  // FLOATING WISHES
  const wishes = [

    'more soft days',
    'keep shining ✨',
    'stay warm always',
    'you deserve happiness',
    'be proud of yourself',
    'more peaceful nights',
    'stay happy 🤍'

  ];

  wishes.forEach((text, index) => {

    setTimeout(() => {

      const wish =
        document.createElement('div');

      wish.classList.add('wish-particle');

      wish.innerText = text;

      // START FROM TOP OF CAKE
wish.style.left =
  35 + Math.random() * 30 + '%';

wish.style.top =
  15 + Math.random() * 10 + '%';

  wish.style.setProperty(
  '--drift',
  Math.random()
);

      wishParticles.appendChild(wish);

      setTimeout(() => {

        wish.remove();

      }, 5000);

    }, index * 400);

  });

}