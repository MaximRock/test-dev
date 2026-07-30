// animations.js — анимации и микро-взаимодействия
// Intersection Observer, магнитные кнопки, плавный скролл, эффект кода

document.addEventListener('DOMContentLoaded', () => {
	// ─── Появление секций при скролле ───
	const sections = document.querySelectorAll('section[id]');

	if (sections.length > 0) {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add('visible');
					}
				});
			},
			{
				threshold: 0.15,
				rootMargin: '0px 0px -50px 0px',
			}
		);

		sections.forEach((section) => {
			section.classList.add('fade-in');
			observer.observe(section);
		});
	}

	// ─── Магнитный эффект на кнопках ───
	const magneticBtns = document.querySelectorAll('.btn-magnetic');

	magneticBtns.forEach((btn) => {
		btn.addEventListener('mousemove', (e) => {
			const rect = btn.getBoundingClientRect();
			const x = e.clientX - rect.left - rect.width / 2;
			const y = e.clientY - rect.top - rect.height / 2;
			const moveX = Math.max(-8, Math.min(8, x * 0.3));
			const moveY = Math.max(-8, Math.min(8, y * 0.3));
			btn.style.transform = `translate(${moveX}px, ${moveY}px)`;
		});

		btn.addEventListener('mouseleave', () => {
			btn.style.transform = 'translate(0, 0)';
		});
	});

	// ─── Плавный скролл к якорям ───
	document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
		anchor.addEventListener('click', (e) => {
			const targetId = anchor.getAttribute('href');
			if (targetId === '#') return;

			const target = document.querySelector(targetId);
			if (!target) return;

			e.preventDefault();

			const headerHeight = 80;
			const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

			window.scrollTo({
				top: targetPosition,
				behavior: 'smooth',
			});
		});
	});

	// ─── Эффект печати (typing) для подзаголовка в Hero ───
	const typingEl = document.getElementById('typing-text');
	if (typingEl) {
		const text = typingEl.textContent;

		if (window.innerWidth < 1280) {
			typingEl.classList.remove('cursor-blink');
		} else {
			typingEl.textContent = '';
			typingEl.classList.add('cursor-blink');

			let index = 0;
			function typeChar() {
				if (index < text.length) {
					typingEl.textContent += text[index];
					index++;
					const delay = text[index - 1] === ',' || text[index - 1] === '.' ? 120 : 30 + Math.random() * 20;
					setTimeout(typeChar, delay);
				}
			}
			typeChar();
		}
	}

	// ─── Интро «скетч → код → сайт» ───
	async function playIntro() {
		const intro       = document.getElementById('hero-intro');
		const sketchBw    = document.getElementById('hi-sketch-bw');
		const sketchColor = document.getElementById('hi-sketch-color');
		const code        = document.getElementById('hi-code');
		const site        = document.getElementById('hero-content');

		if (!intro || !sketchBw || !sketchColor || !code || !site) return;

		const wait = (ms) => new Promise(r => setTimeout(r, ms));

		// Подготовим эффект набора кода в слое "Код"
		const codeEl = code.querySelector('code');
		const fullCode = codeEl ? codeEl.textContent : '';
		if (codeEl) codeEl.textContent = '';

		// 1. Ч/Б эскиз сайта (изначально opacity: 1)
		await wait(400);

		// 2. Ч/Б → Цвет (bw гаснет, color загорается)
		await wait(1300);
		sketchBw.style.opacity = '0';
		sketchColor.style.opacity = '1';

		// 3. Цвет → Код
		await wait(1400);
		sketchColor.style.opacity = '0';
		code.style.opacity = '1';

		// Анимация набора кода + ожидание завершения
		await new Promise((resolve) => {
			if (codeEl && fullCode) {
				let idx = 0;
				function typeChar() {
					if (idx < fullCode.length) {
						codeEl.textContent += fullCode[idx];
						idx++;
						const ch = fullCode[idx - 1];
						const delay = ch === '\n' ? 35 : ch === ' ' ? 10 : 18 + Math.random() * 18;
						setTimeout(typeChar, delay);
					} else {
						setTimeout(resolve, 2000);
					}
				}
				typeChar();
			} else {
				resolve();
			}
		});

		// 4. Код → Сайт
		code.style.opacity = '0';

		site.style.visibility = 'visible';
		site.style.animation = 'fadeIn 0.8s ease-out forwards';

		await wait(900);
		intro.style.opacity = '0';
		intro.style.transition = 'opacity 0.5s ease-out';

		await wait(500);
		intro.remove();
	}

	if (document.getElementById('hero-intro')) {
		playIntro();
	}

	// ─── Анимация набора кода по строкам (сверху вниз) ───
	const codeEl = document.getElementById('code-typing');
	if (codeEl) {
		const code = [
			'<!--  Дизайн + Код — делаем сайты  -->                              ',
			'',
			'<section class="hero">',
			'  <h1>Ваш проект</h1>',
			'  <p>дизайн + код = результат</p>',
			'  <a href="#contact">start project</a>',
			'</section>',
			'',
			'<style>',
			'  .hero {',
			'    display: flex;',
			'    gap: 2rem;',
			'  }',
			'</style>',
		].join('\n');

		const lines = code.split('\n');
		const maxLineLen = Math.max(...lines.map(l => l.length));
		const placeholder = ' '.repeat(maxLineLen) + '\n';
		codeEl.textContent = placeholder;

		let lineIdx = 0;
		let charIdx = 0;
		let typed = '';

		function typeLine() {
			if (lineIdx >= lines.length) {
				setTimeout(() => {
					codeEl.textContent = placeholder;
					typed = '';
					lineIdx = 0;
					charIdx = 0;
					typeLine();
				}, 3000);
				return;
			}
			const currentLine = lines[lineIdx];
			if (charIdx < currentLine.length) {
				typed += currentLine[charIdx];
				codeEl.textContent = typed + placeholder.slice(typed.length);
				charIdx++;
				const ch = currentLine[charIdx - 1];
				const delay = ch === ' ' ? 8 : 15 + Math.random() * 20;
				setTimeout(typeLine, delay);
			} else {
				typed += '\n';
				codeEl.textContent = typed + placeholder.slice(typed.length);
				lineIdx++;
				charIdx = 0;
				setTimeout(typeLine, 60 + Math.random() * 40);
			}
		}

		setTimeout(typeLine, 600);
	}
});
