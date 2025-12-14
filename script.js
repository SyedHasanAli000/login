document.addEventListener('DOMContentLoaded', () => {
	const hero = document.getElementById('hero');

	// Replace these URLs with your own beach images if you have local assets
	const images = [
		'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80&auto=format&fit=crop',
		'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600&q=80&auto=format&fit=crop',
		'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=1600&q=80&auto=format&fit=crop',
		'https://images.unsplash.com/photo-1503342452485-86f7f5f2f5b1?w=1600&q=80&auto=format&fit=crop',
		'https://images.unsplash.com/photo-1493558103817-58b2924bce98?w=1600&q=80&auto=format&fit=crop'
	];

	let idx = 0;
	let timer = null;
	const intervalMs = 700;

	function setHero(i){
		hero.style.backgroundImage = `linear-gradient(rgba(6,38,44,0.18), rgba(6,38,44,0.06)), url("${images[i]}")`;
	}

	function startCycle(){
		if(timer) return;
		timer = setInterval(() => {
			idx = (idx + 1) % images.length;
			setHero(idx);
		}, intervalMs);
	}

	function stopCycle(){
		if(timer) { clearInterval(timer); timer = null; }
		idx = 0;
		setHero(idx);
	}

	// init
	setHero(0);

	// interactions: hover (mouseenter/mouseleave) and keyboard focus/blur
	hero.addEventListener('mouseenter', startCycle);
	hero.addEventListener('mouseleave', stopCycle);
	hero.addEventListener('focus', startCycle);
	hero.addEventListener('blur', stopCycle);

	// small optimization: pause when tab is hidden
	document.addEventListener('visibilitychange', () => {
		if (document.hidden) stopCycle();
	});

	// touch: start on touchstart, stop after touchend
	let touchActive = false;
	hero.addEventListener('touchstart', (e) => { touchActive = true; startCycle(); }, {passive:true});
	hero.addEventListener('touchend', (e) => { touchActive = false; stopCycle(); }, {passive:true});
});
