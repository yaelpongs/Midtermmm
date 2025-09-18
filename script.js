document.getElementById('colorButton').addEventListener('click', function() {
    // Change button color on click
    const button = document.getElementById('colorButton');
    const randomColor = getRandomColor();
    button.style.backgroundColor = randomColor;
});

// Function to generate a random hex color
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}
