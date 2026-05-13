const memories = [
    { img: "IMG-20251118-WA0029.jpg", text: "keep smile always like this❤️" },
    { img: "IMG-20251118-WA0037.jpg", text: "you are my protecting partner,be strong always" },
    { img: "IMG-20251119-WA0007.jpg", text: "i am always be with you " },
    { img: "IMG-20251227-WA0012.jpg", text: "Happy 22nd Birthday, Mr. Vinoth! 🎂" }
];

function openGift() {
    document.getElementById('giftBox').classList.add('hidden');
    document.getElementById('memory-field').classList.remove('hidden');
    initConstellation();
    initCanvas();
}

function initConstellation() {
    const container = document.getElementById('stars-container');
    const memoryIndices = [2, 7, 13, 20]; // Adjusted memory placements

    const points = [
        // --- Refined "S" (Stars 1-11) ---
        { x: 35, y: 25 }, // 1 (Top Start)
        { x: 22, y: 25 }, // 2
        { x: 15, y: 35 }, // 3 (Curve)
        { x: 20, y: 45 }, // 4
        { x: 30, y: 48 }, // 5 (Middle)
        { x: 36, y: 55 }, // 6
        { x: 32, y: 65 }, // 7
        { x: 22, y: 72 }, // 8
        { x: 15, y: 78 }, // 9
        { x: 18, y: 88 }, // 10
        { x: 30, y: 88 }, // 11 (Bottom End)

        // --- Clean "V" (Stars 12-22) ---
        { x: 55, y: 25 }, // 12
        { x: 58, y: 38 }, // 13
        { x: 61, y: 51 }, // 14
        { x: 64, y: 64 }, // 15
        { x: 67, y: 77 }, // 16
        { x: 70, y: 88 }, // 17 (Tip)
        { x: 73, y: 77 }, // 18
        { x: 76, y: 64 }, // 19
        { x: 79, y: 51 }, // 20
        { x: 82, y: 38 }, // 21
        { x: 85, y: 25 }  // 22
    ];

    points.forEach((point, i) => {
        const starWrapper = document.createElement('div');
        starWrapper.className = 'star-wrapper';
        starWrapper.style.left = point.x + '%';
        starWrapper.style.top = point.y + '%';

        const star = document.createElement('div');
        const isMem = memoryIndices.indexOf(i);
        star.className = isMem !== -1 ? 'star memory-star' : 'star';
        star.style.setProperty('--t', (Math.random() * 3 + 2) + 's');

        const label = document.createElement('span');
        label.className = 'star-label';
        label.innerText = i + 1;

        if (isMem !== -1) {
            star.onclick = () => {
                const modal = document.getElementById('memoryModal');
                const modalBody = document.getElementById('modalBody');
                modalBody.innerHTML = `
                    <img src="${memories[isMem].img}" alt="Memory">
                    <p>${memories[isMem].text}</p>
                `;
                modal.style.display = 'flex';
            };
        }

        starWrapper.appendChild(star);
        starWrapper.appendChild(label);
        container.appendChild(starWrapper);
    });
}

function initCanvas() {
    const canvas = document.getElementById('constellationCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('touchmove', (e) => {
        ctx.strokeStyle = 'rgba(255, 215, 0, 0.4)';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#ffd700';
        ctx.lineTo(e.touches[0].clientX, e.touches[0].clientY);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
}

function closeModal() {
    document.getElementById('memoryModal').style.display = 'none';
}

window.onclick = (event) => {
    if (event.target == document.getElementById('memoryModal')) closeModal();
};