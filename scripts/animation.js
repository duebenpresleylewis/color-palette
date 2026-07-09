const textElement = document.getElementById('title');
const text = textElement.textContent;

// Clear the original text
textElement.textContent = '';

// Loop through each letter and wrap it
text.split('').forEach((letter, index) => {
  const span = document.createElement('span');
  
  // If it's a space, preserve it so words don't collapse together
  span.textContent = letter === ' ' ? '\u00A0' : letter;
  
  // Stagger the animation delay based on the letter's position
  span.style.animationDelay = `${index * 0.1}s`;
  
  textElement.appendChild(span);
});


const toggle = document.querySelector('.toggle');
toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    toggle.classList.toggle('active');

    textElement.style.color = document.body.classList.contains('dark-mode') ? '#f5f5f5' : '#000000';
});
