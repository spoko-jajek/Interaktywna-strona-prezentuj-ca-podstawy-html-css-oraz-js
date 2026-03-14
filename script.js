// // ============================================================
    // 1. WŁASNY KURSOR – śledzi pozycję myszy
    // ============================================================
    const cursor     = document.getElementById('cursor');
    const cursorRing = document.getElementById('cursor-ring');

    let curX = 0, curY = 0;   // pozycja kursora
    let ringX = 0, ringY = 0; // pozycja pierścienia (z opóźnieniem)

    // Aktualizujemy pozycję przy każdym ruchu myszy
    document.addEventListener('mousemove', (e) => {
      curX = e.clientX;
      curY = e.clientY;
      cursor.style.left = curX + 'px';
      cursor.style.top  = curY + 'px';
    });

    // Pierścień podąża z małym opóźnieniem – efekt "smug"
    function animateRing() {
      ringX += (curX - ringX) * 0.12;
      ringY += (curY - ringY) * 0.12;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top  = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Powiększamy kursor gdy najedziemy na klikalny element
    document.querySelectorAll('a, button, .lang-card, .demo-ball').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.width     = '30px';
        cursor.style.height    = '30px';
        cursor.style.background = 'rgba(255, 45, 120, 0.5)';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.width     = '16px';
        cursor.style.height    = '16px';
        cursor.style.background = 'var(--accent)';
      });
    });


    // ============================================================
    // 2. ANIMOWANE TŁO – canvas z pływającymi kulami
    // ============================================================
    const canvas = document.getElementById('bg-canvas');
    const ctx    = canvas.getContext('2d');

    // Dopasowujemy rozmiar canvas do okna
    function resizeCanvas() {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Tworzymy 8 kul z losowymi pozycjami i prędkościami
    const NUM_BALLS = 8;
    const balls = [];
    const BALL_BG_COLORS = ['#FF6B35','#4CC9F0','#F7C948','#FF2D78'];

    for (let i = 0; i < NUM_BALLS; i++) {
      balls.push({
        x:  Math.random() * window.innerWidth,
        y:  Math.random() * window.innerHeight,
        r:  80 + Math.random() * 160,          // promień kuli
        dx: (Math.random() - 0.5) * 0.4,       // prędkość pozioma
        dy: (Math.random() - 0.5) * 0.4,       // prędkość pionowa
        color: BALL_BG_COLORS[i % BALL_BG_COLORS.length]
      });
    }

    // Pętla animacyjna – rysuje kule w każdej klatce
    function drawBalls() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      balls.forEach(b => {
        // Gradient radialny = rozmyta, delikatna kula
        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        grad.addColorStop(0, b.color + '22'); // 22 = alfa ~13%
        grad.addColorStop(1, b.color + '00'); // 00 = przezroczysty

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Poruszamy kulę
        b.x += b.dx;
        b.y += b.dy;

        // Odbicie od krawędzi ekranu
        if (b.x < -b.r || b.x > canvas.width  + b.r) b.dx *= -1;
        if (b.y < -b.r || b.y > canvas.height + b.r) b.dy *= -1;
      });

      requestAnimationFrame(drawBalls);
    }
    drawBalls();


    // ============================================================
    // 3. ANIMACJA PRZY PRZEWIJANIU – IntersectionObserver
    //    Obserwuje elementy i dodaje klasę .visible gdy wchodzą w widok
    // ============================================================
    const scrollObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 } // element musi być widoczny w 15%
    );

    // Rejestrujemy karty i demo card do obserwowania
    document.querySelectorAll('.lang-card, .demo-card').forEach(el => {
      scrollObserver.observe(el);
    });


    // ============================================================
    // 4. INTERAKTYWNE DEMO – generator pozdrowień
    // ============================================================
    let clickCount = 0; // zliczamy wszystkie kliknięcia na stronie

    // Różne pozdrowienia – losujemy jedno przy każdym kliknięciu
    const GREETINGS = [
      '👋 Cześć, {name}! Świetnie, że tu jesteś!',
      '🎉 Hej, {name}! Witaj w świecie programowania!',
      '🚀 Wow, {name}! Może zostaniesz programistą?',
      '🌟 Dzień dobry, {name}! JavaScript mówi cześć!',
      '💡 Hejka, {name}! Widzisz? JS to potrafi!',
      '🎓 Brawo, {name}! Właśnie zobaczyłeś JavaScript!',
    ];

    // Wywoływana po kliknięciu przycisku "Powiedz cześć"
    function generateGreeting() {
      const nameInput = document.getElementById('name-input');
      const name      = nameInput.value.trim();
      const output    = document.getElementById('greeting-output');

      // Sprawdzamy czy wpisano imię
      if (!name) {
        output.textContent = '🙈 Najpierw wpisz swoje imię!';
        output.style.color = 'var(--accent)';
        nameInput.focus();
        nameInput.style.borderColor = 'var(--accent)';
        setTimeout(() => { nameInput.style.borderColor = ''; }, 1500);
        return;
      }

      // Losujemy pozdrowienie i wstawiamy imię
      const template = GREETINGS[Math.floor(Math.random() * GREETINGS.length)];
      const greeting = template.replace('{name}', name);

      // Animacja – najpierw reset, potem popIn
      output.style.animation = 'none';
      output.textContent     = greeting;
      output.style.color     = 'var(--js-color)';
      void output.offsetWidth; // wymuszamy reflow (reset animacji)
      output.style.animation = 'popIn 0.5s ease forwards';

      // Zwiększamy globalny licznik kliknięć
      incrementCounter();
    }

    // Pomocnicza funkcja do licznika
    function incrementCounter() {
      clickCount++;
      const counter = document.getElementById('click-counter');
      counter.textContent = clickCount;
      // Animacja "bump" – puls liczby
      counter.classList.remove('bump');
      void counter.offsetWidth;
      counter.classList.add('bump');
    }

    // Obsługa klawisza Enter w polu input
    document.getElementById('name-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') generateGreeting();
    });


    // ============================================================
    // 5. KOLOROWE KULE DO KLIKANIA
    //    Generujemy je przez JavaScript i obsługujemy kliknięcia
    // ============================================================
    const CLICK_COLORS = [
      '#FF6B35','#4CC9F0','#F7C948','#FF2D78',
      '#7B61FF','#00C49F','#FF8C69','#4ECDC4'
    ];

    const ballsContainer = document.getElementById('balls-container');

    // Tworzymy 8 przycisków-kulek
    CLICK_COLORS.forEach((color) => {
      const ball = document.createElement('button');
      ball.classList.add('demo-ball');
      ball.setAttribute('aria-label', 'Kliknij, aby zmienić kolor');
      ball.style.background = color;
      ball.style.boxShadow  = `0 4px 20px ${color}55`;

      // Kliknięcie: losowy nowy kolor + animacja obrotu
      ball.addEventListener('click', () => {
        const newColor = CLICK_COLORS[Math.floor(Math.random() * CLICK_COLORS.length)];
        ball.style.background = newColor;
        ball.style.boxShadow  = `0 4px 20px ${newColor}55`;
        ball.style.transform  = 'scale(1.5) rotate(180deg)';
        ball.style.transition = 'all 0.3s ease';

        // Wracamy do normalnego rozmiaru po 300ms
        setTimeout(() => {
          ball.style.transform = 'scale(1) rotate(0deg)';
        }, 300);

        // Globalny licznik
        incrementCounter();
      });

      ballsContainer.appendChild(ball);
    });