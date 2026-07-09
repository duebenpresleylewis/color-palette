const colorPreview = document.querySelector('.color-preview');
const codeDisplay = document.getElementById('code-display');
const copyBtn = document.querySelector('.copy-btn');
const generateBtn = document.querySelector('.generate-btn');

function generateRandomColor() {
    const randomColor = '#' + Math.floor(Math.random() * 10000000).toString(16);
    colorPreview.style.backgroundColor = randomColor;
    codeDisplay.textContent = randomColor;    
    codeDisplay.style.color = getContrastColor(randomColor);
}  

if (generateBtn) {
    generateBtn.addEventListener('click', generateRandomColor);
}

window.addEventListener('keydown', (event) => {
    if(event.key === ' ' || event.key === 'Spacebar') {
        generateRandomColor();
    }
});

function getContrastColor(hexColor) {
    // from 1 because we want to ignore the '#' character at the start of the hex color
    const rgb = getRGB(hexColor);
    const r = rgb[0];
    const g = rgb[1];
    const b = rgb[2];
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 128 ? '#000000' : '#FFFFFF';
}


function getRGB(hexColor) {
    const r = parseInt(hexColor.substr(1, 2), 16);
    const g = parseInt(hexColor.substr(3, 2), 16);
    const b = parseInt(hexColor.substr(5, 2), 16);
    return [r, g, b];
}


function showToast(message) {
    const toastContainer = document.querySelector('.toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast show';
    toast.textContent = message;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.remove('show');
        toast.classList.add('hide');
        setTimeout(() => {
            toastContainer.removeChild(toast);
        }, 300);
    }, 3000);
}

async function copyTextToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (err) {
            console.warn('Clipboard API failed, trying fallback:', err);
        }
    }

    // if Clipboard API is not available or fails, use the fallback method
    const tempInput = document.createElement('textarea');
    tempInput.value = text;
    tempInput.setAttribute('readonly', '');
    tempInput.style.position = 'fixed';
    tempInput.style.top = '-9999px';
    document.body.appendChild(tempInput);
    tempInput.focus();
    tempInput.select();

    try {
        document.execCommand('copy');
        return true;
    } catch (err) {
        console.error('Failed to copy:', err);
        return false;
    } finally {
        document.body.removeChild(tempInput);
    }
}

if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
        const colorCode = codeDisplay.textContent.trim();
        const copied = await copyTextToClipboard(colorCode);

        if (copied) {
            showToast('Copied to clipboard!');
        } else {
            showToast('Copy failed. Please try again.');
        }
    });
}




// you may want to add a rgb box to display the rgb value of the color as well. You can do that by adding a new element in the HTML and updating its text content in the generateRandomColor function.


