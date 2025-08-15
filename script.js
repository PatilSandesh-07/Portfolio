const imgBox = document.querySelector('.img-box');
let rotationY = 0;
let rotationX = 0;
let autoRotate = true;

// Mouse Tilt Effect
document.addEventListener('mousemove', (e) => {
    autoRotate = false; // Stop auto-spin when user moves mouse
    let x = (window.innerWidth / 2 - e.pageX) / 25;
    let y = (window.innerHeight / 2 - e.pageY) / 25;
    imgBox.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});

// Reset on mouse leave
document.addEventListener('mouseleave', () => {
    autoRotate = true;
});

// Auto Rotation
setInterval(() => {
    if (autoRotate) {
        rotationY += 0.5;
        imgBox.style.transform = `rotateY(${rotationY}deg) rotateX(${rotationX}deg)`;
    }
}, 30);

// Button Alert
document.querySelector('.btn').addEventListener('click', () => {
    alert("Your CV download will start soon! 🚀");
});
