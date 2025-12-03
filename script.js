document.addEventListener('mousemove', (event) => {
    const xPercent = event.clientX / window.innerWidth;
    const imageIndex = Math.round(xPercent * 10);
    const imageElement = document.getElementById('display-image');

    if (imageElement.src != `img/${imageIndex}.png`) {
        imageElement.src = `img/${imageIndex}.png`;
    }
});
