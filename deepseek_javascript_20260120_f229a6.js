// Element data with electron configurations
const elements = {
    H: { name: "Hydrogen", atomicNumber: 1, config: "1s¹", electrons: 1 },
    He: { name: "Helium", atomicNumber: 2, config: "1s²", electrons: 2 },
    Li: { name: "Lithium", atomicNumber: 3, config: "1s² 2s¹", electrons: 3 },
    Be: { name: "Beryllium", atomicNumber: 4, config: "1s² 2s²", electrons: 4 },
    B: { name: "Boron", atomicNumber: 5, config: "1s² 2s² 2p¹", electrons: 5 },
    C: { name: "Carbon", atomicNumber: 6, config: "1s² 2s² 2p²", electrons: 6 },
    N: { name: "Nitrogen", atomicNumber: 7, config: "1s² 2s² 2p³", electrons: 7 },
    O: { name: "Oxygen", atomicNumber: 8, config: "1s² 2s² 2p⁴", electrons: 8 },
    F: { name: "Fluorine", atomicNumber: 9, config: "1s² 2s² 2p⁵", electrons: 9 },
    Ne: { name: "Neon", atomicNumber: 10, config: "1s² 2s² 2p⁶", electrons: 10 },
    Na: { name: "Sodium", atomicNumber: 11, config: "1s² 2s² 2p⁶ 3s¹", electrons: 11 },
    Mg: { name: "Magnesium", atomicNumber: 12, config: "1s² 2s² 2p⁶ 3s²", electrons: 12 },
    Al: { name: "Aluminum", atomicNumber: 13, config: "1s² 2s² 2p⁶ 3s² 3p¹", electrons: 13 },
    Si: { name: "Silicon", atomicNumber: 14, config: "1s² 2s² 2p⁶ 3s² 3p²", electrons: 14 },
    P: { name: "Phosphorus", atomicNumber: 15, config: "1s² 2s² 2p⁶ 3s² 3p³", electrons: 15 },
    S: { name: "Sulfur", atomicNumber: 16, config: "1s² 2s² 2p⁶ 3s² 3p⁴", electrons: 16 },
    Cl: { name: "Chlorine", atomicNumber: 17, config: "1s² 2s² 2p⁶ 3s² 3p⁵", electrons: 17 },
    Ar: { name: "Argon", atomicNumber: 18, config: "1s² 2s² 2p⁶ 3s² 3p⁶", electrons: 18 },
    K: { name: "Potassium", atomicNumber: 19, config: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹", electrons: 19 },
    Ca: { name: "Calcium", atomicNumber: 20, config: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s²", electrons: 20 },
    Sc: { name: "Scandium", atomicNumber: 21, config: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹", electrons: 21 },
    Ti: { name: "Titanium", atomicNumber: 22, config: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d²", electrons: 22 },
    V: { name: "Vanadium", atomicNumber: 23, config: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d³", electrons: 23 },
    Cr: { name: "Chromium", atomicNumber: 24, config: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d⁵", electrons: 24 },
    Mn: { name: "Manganese", atomicNumber: 25, config: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁵", electrons: 25 },
    Fe: { name: "Iron", atomicNumber: 26, config: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶", electrons: 26 },
    Co: { name: "Cobalt", atomicNumber: 27, config: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁷", electrons: 27 },
    Ni: { name: "Nickel", atomicNumber: 28, config: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁸", electrons: 28 },
    Cu: { name: "Copper", atomicNumber: 29, config: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d¹⁰", electrons: 29 },
    Zn: { name: "Zinc", atomicNumber: 30, config: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰", electrons: 30 },
    Ga: { name: "Gallium", atomicNumber: 31, config: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p¹", electrons: 31 },
    Ge: { name: "Germanium", atomicNumber: 32, config: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p²", electrons: 32 },
    As: { name: "Arsenic", atomicNumber: 33, config: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p³", electrons: 33 },
    Se: { name: "Selenium", atomicNumber: 34, config: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁴", electrons: 34 },
    Br: { name: "Bromine", atomicNumber: 35, config: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁵", electrons: 35 },
    Kr: { name: "Krypton", atomicNumber: 36, config: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁶", electrons: 36 },
    Ag: { name: "Silver", atomicNumber: 47, config: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁶ 5s¹ 4d¹⁰", electrons: 47 },
    U: { name: "Uranium", atomicNumber: 92, config: "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁶ 5s² 4d¹⁰ 5p⁶ 6s² 4f¹⁴ 5d¹⁰ 6p⁶ 7s² 5f³ 6d¹", electrons: 92 }
};

// Orbital filling order
const orbitalOrder = [
    '1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p', '7s', '5f', '6d', '7p'
];

// Noble gas configurations
const nobleGases = {
    'He': '1s²',
    'Ne': '[He] 2s² 2p⁶',
    'Ar': '[Ne] 3s² 3p⁶',
    'Kr': '[Ar] 4s² 3d¹⁰ 4p⁶',
    'Xe': '[Kr] 5s² 4d¹⁰ 5p⁶',
    'Rn': '[Xe] 6s² 4f¹⁴ 5d¹⁰ 6p⁶'
};

// DOM Elements
const elementInput = document.getElementById('element-input');
const searchBtn = document.getElementById('search-btn');
const elementInfo = document.getElementById('element-info');
const configDisplay = document.getElementById('configuration-display');
const orbitalVis = document.getElementById('orbital-visualization');
const shellDiagram = document.getElementById('shell-diagram');
const notationButtons = document.querySelectorAll('.notation-btn');
const exampleButtons = document.querySelectorAll('.example-btn');
const resetBtn = document.getElementById('reset-btn');

let currentElement = null;
let currentNotation = 'full';

// Event Listeners
searchBtn.addEventListener('click', () => {
    const input = elementInput.value.trim();
    if (input) {
        findElement(input);
    }
});

elementInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

notationButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        notationButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentNotation = btn.dataset.notation;
        if (currentElement) {
            updateConfigurationDisplay();
        }
    });
});

exampleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const element = btn.dataset.element;
        elementInput.value = element;
        findElement(element);
    });
});

resetBtn.addEventListener('click', (e) => {
    e.preventDefault();
    resetAll();
});

// Main Functions
function findElement(input) {
    let element = null;
    
    // Check if input is atomic number
    if (/^\d+$/.test(input)) {
        const atomicNumber = parseInt(input);
        element = Object.values(elements).find(e => e.atomicNumber === atomicNumber);
    } else {
        // Check if input is symbol or name
        const searchKey = input.toLowerCase();
        element = elements[input] || 
                 Object.values(elements).find(e => 
                     e.name.toLowerCase() === searchKey || 
                     e.name.toLowerCase().includes(searchKey)
                 );
    }
    
    if (element) {
        currentElement = element;
        displayElementInfo(element);
        updateConfigurationDisplay();
    } else {
        showError("Element not found. Try 'Na', 'Sodium', or '11'");
    }
}

function displayElementInfo(element) {
    const infoHTML = `
        <div class="element-details">
            <div class="element-header">
                <h2>${element.name} (${Object.keys(elements).find(k => elements[k] === element)})</h2>
                <div class="atomic-number">Atomic Number: ${element.atomicNumber}</div>
            </div>
            <div class="electron-info">
                <div class="info-item">
                    <span class="label">Total Electrons:</span>
                    <span class="value">${element.electrons}</span>
                </div>
                <div class="info-item">
                    <span class="label">Valence Shell:</span>
                    <span class="value">${getValenceShell(element.config)}</span>
                </div>
            </div>
        </div>
    `;
    elementInfo.innerHTML = infoHTML;
}

function updateConfigurationDisplay() {
    if (!currentElement) return;
    
    let configHTML = '';
    
    switch(currentNotation) {
        case 'full':
            configHTML = createFullNotation();
            break;
        case 'noble':
            configHTML = createNobleGasNotation();
            break;
        case 'orbital':
            configHTML = createOrbitalDiagram();
            updateOrbitalVisualization();
            updateShellDiagram();
            return;
    }
    
    configDisplay.innerHTML = configHTML;
    orbitalVis.innerHTML = `
        <h3><i class="fas fa-layer-group"></i> Orbital Filling Diagram</h3>
        <p>Switch to "Orbital Diagram" view to see orbital filling visualization</p>
    `;
    shellDiagram.innerHTML = `
        <h3><i class="fas fa-bullseye"></i> Electron Shells</h3>
        <p>Switch to "Orbital Diagram" view to see shell distribution</p>
    `;
}

function createFullNotation() {
    const config = currentElement.config;
    const blocks = config.split(' ');
    const blocksHTML = blocks.map(block => {
        const [orbital, electrons] = block.split(/(?=[¹²³⁴⁵⁶⁷⁸⁹⁰])/);
        return `<span class="config-block">${orbital}<sup>${electrons || ''}</sup></span>`;
    }).join(' ');
    
    return `<div class="full-config">${blocksHTML}</div>`;
}

function createNobleGasNotation() {
    const elementSymbol = Object.keys(elements).find(k => elements[k] === currentElement);
    let nobleGas = '';
    let remainingConfig = currentElement.config;
    
    // Find the appropriate noble gas
    if (currentElement.atomicNumber > 86) {
        nobleGas = '[Rn]';
        remainingConfig = remainingConfig.replace('1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁶ 5s² 4d¹⁰ 5p⁶ 6s² 4f¹⁴ 5d¹⁰ 6p⁶ ', '');
    } else if (currentElement.atomicNumber > 54) {
        nobleGas = '[Xe]';
        remainingConfig = remainingConfig.replace('1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁶ 5s² 4d¹⁰ 5p⁶ ', '');
    } else if (currentElement.atomicNumber > 36) {
        nobleGas = '[Kr]';
        remainingConfig = remainingConfig.replace('1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁶ ', '');
    } else if (currentElement.atomicNumber > 18) {
        nobleGas = '[Ar]';
        remainingConfig = remainingConfig.replace('1s² 2s² 2p⁶ 3s² 3p⁶ ', '');
    } else if (currentElement.atomicNumber > 10) {
        nobleGas = '[Ne]';
        remainingConfig = remainingConfig.replace('1s² 2s² 2p⁶ ', '');
    } else if (currentElement.atomicNumber > 2) {
        nobleGas = '[He]';
        remainingConfig = remainingConfig.replace('1s² ', '');
    }
    
    const blocks = remainingConfig.split(' ').filter(b => b);
    const blocksHTML = blocks.map(block => {
        const [orbital, electrons] = block.split(/(?=[¹²³⁴⁵⁶⁷⁸⁹⁰])/);
        return `<span class="config-block">${orbital}<sup>${electrons || ''}</sup></span>`;
    }).join(' ');
    
    return `<div class="noble-config"><span class="noble-gas">${nobleGas}</span> ${blocksHTML}</div>`;
}

function createOrbitalDiagram() {
    const config = currentElement.config;
    const orbitalData = parseOrbitalConfig(config);
    
    let diagramHTML = '<div class="orbital-diagram">';
    
    orbitalOrder.forEach(orbital => {
        if (orbitalData[orbital]) {
            const electrons = orbitalData[orbital];
            diagramHTML += createOrbitalRow(orbital, electrons);
        }
    });
    
    diagramHTML += '</div>';
    return diagramHTML;
}

function parseOrbitalConfig(config) {
    const orbitalData = {};
    const blocks = config.split(' ');
    
    blocks.forEach(block => {
        const match = block.match(/(\d+)([spdf])([¹²³⁴⁵⁶⁷⁸⁹⁰]*)/);
        if (match) {
            const orbital = match[1] + match[2];
            const electronCount = superscriptToNumber(match[3] || '¹');
            orbitalData[orbital] = electronCount;
        }
    });
    
    return orbitalData;
}

function createOrbitalRow(orbital, electronCount) {
    const orbitalType = orbital[1];
    let boxesCount = 1;
    
    switch(orbitalType) {
        case 's': boxesCount = 1; break;
        case 'p': boxesCount = 3; break;
        case 'd': boxesCount = 5; break;
        case 'f': boxesCount = 7; break;
    }
    
    let boxesHTML = '<div class="orbital-boxes">';
    
    // Create boxes with electrons
    for (let i = 0; i < boxesCount; i++) {
        let boxHTML = '<div class="orbital-box">';
        const maxElectronsInBox = 2;
        const electronsInThisBox = Math.min(electronCount - (i * 2), maxElectronsInBox);
        
        if (electronsInThisBox > 0) {
            boxHTML += '<div class="electron up"></div>';
        }
        if (electronsInThisBox > 1) {
            boxHTML += '<div class="electron down"></div>';
        }
        
        boxHTML += '</div>';
        boxesHTML += boxHTML;
    }
    
    boxesHTML += '</div>';
    
    return `
        <div class="orbital-row">
            <div class="orbital-label">${orbital}</div>
            ${boxesHTML}
            <div class="electron-count">${electronCount} e⁻</div>
        </div>
    `;
}

function updateOrbitalVisualization() {
    const config = currentElement.config;
    const orbitalData = parseOrbitalConfig(config);
    
    let visHTML = '<h3><i class="fas fa-layer-group"></i> Orbital Filling Diagram</h3>';
    
    orbitalOrder.forEach(orbital => {
        if (orbitalData[orbital]) {
            const electrons = orbitalData[orbital];
            visHTML += createOrbitalRow(orbital, electrons);
        }
    });
    
    orbitalVis.innerHTML = visHTML;
}

function updateShellDiagram() {
    const config = currentElement.config;
    const shellData = {};
    
    // Parse electrons per shell
    const blocks = config.split(' ');
    blocks.forEach(block => {
        const match = block.match(/(\d+)([spdf])([¹²³⁴⁵⁶⁷⁸⁹⁰]*)/);
        if (match) {
            const shell = match[1];
            const electrons = superscriptToNumber(match[3] || '¹');
            shellData[shell] = (shellData[shell] || 0) + electrons;
        }
    });
    
    let shellHTML = '<h3><i class="fas fa-bullseye"></i> Electron Shells</h3>';
    shellHTML += '<div class="shells-container">';
    
    // Create shell visualization
    Object.keys(shellData).sort().forEach(shell => {
        const electrons = shellData[shell];
        const maxElectrons = 2 * Math.pow(parseInt(shell), 2);
        const percentage = (electrons / maxElectrons) * 100;
        
        shellHTML += `
            <div class="shell-item">
                <div class="shell-info">
                    <span class="shell-label">Shell ${shell}</span>
                    <span class="shell-electrons">${electrons} / ${maxElectrons} electrons</span>
                </div>
                <div class="shell-bar">
                    <div class="shell-fill" style="width: ${percentage}%"></div>
                </div>
            </div>
        `;
    });
    
    shellHTML += '</div>';
    
    // Add CSS for shell bars
    const style = document.createElement('style');
    style.textContent = `
        .shells-container {
            margin-top: 20px;
        }
        .shell-item {
            margin-bottom: 15px;
        }
        .shell-info {
            display: flex;
            justify-content: space-between;
            margin-bottom: 5px;
        }
        .shell-bar {
            height: 20px;
            background: rgba(40, 40, 60, 0.8);
            border-radius: 10px;
            overflow: hidden;
        }
        .shell-fill {
            height: 100%;
            background: linear-gradient(90deg, #3949ab, #536dfe);
            transition: width 1s ease;
        }
    `;
    document.head.appendChild(style);
    
    shellDiagram.innerHTML = shellHTML;
}

function superscriptToNumber(sup) {
    const supMap = {
        '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5',
        '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁰': '0'
    };
    return parseInt(sup.split('').map(c => supMap[c] || c).join(''));
}

function getValenceShell(config) {
    const blocks = config.split(' ');
    const lastBlock = blocks[blocks.length - 1];
    const match = lastBlock.match(/(\d+)([spdf])/);
    return match ? `n = ${match[1]}` : 'Unknown';
}

function showError(message) {
    configDisplay.innerHTML = `
        <div class="error-message">
            <i class="fas fa-exclamation-triangle"></i>
            <p>${message}</p>
        </div>
    `;
    
    elementInfo.innerHTML = `
        <div class="placeholder">
            <i class="fas fa-info-circle"></i>
            <p>Enter an element to see its electron configuration</p>
        </div>
    `;
    
    orbitalVis.innerHTML = `
        <h3><i class="fas fa-layer-group"></i> Orbital Filling Diagram</h3>
        <div class="placeholder">
            <i class="fas fa-project-diagram"></i>
            <p>Orbital diagram will appear here</p>
        </div>
    `;
    
    shellDiagram.innerHTML = `
        <h3><i class="fas fa-bullseye"></i> Electron Shells</h3>
        <div class="placeholder">
            <i class="fas fa-circle-notch"></i>
            <p>Shell diagram will appear here</p>
        </div>
    `;
}

function resetAll() {
    elementInput.value = '';
    currentElement = null;
    elementInfo.innerHTML = `
        <div class="placeholder">
            <i class="fas fa-info-circle"></i>
            <p>Enter an element to see its electron configuration</p>
        </div>
    `;
    configDisplay.innerHTML = `
        <div class="placeholder">
            <i class="fas fa-sliders-h"></i>
            <p>Configuration will appear here</p>
        </div>
    `;
    orbitalVis.innerHTML = `
        <h3><i class="fas fa-layer-group"></i> Orbital Filling Diagram</h3>
        <div class="placeholder">
            <i class="fas fa-project-diagram"></i>
            <p>Orbital diagram will appear here</p>
        </div>
    `;
    shellDiagram.innerHTML = `
        <h3><i class="fas fa-bullseye"></i> Electron Shells</h3>
        <div class="placeholder">
            <i class="fas fa-circle-notch"></i>
            <p>Shell diagram will appear here</p>
        </div>
    `;
    
    notationButtons.forEach(btn => {
        if (btn.dataset.notation === 'full') {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    currentNotation = 'full';
}

// Initialize with an example
setTimeout(() => {
    elementInput.value = 'Na';
    findElement('Na');
}, 100);