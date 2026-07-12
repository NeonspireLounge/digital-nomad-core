const terminalInput = document.getElementById('terminalInput');
const consoleLog = document.getElementById('consoleLog');

// Custom interactive terminal commands
terminalInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        const command = this.value.trim().toLowerCase();
        
        // Create user input printout
        const userLine = document.createElement('p');
        userLine.textContent = `> ${this.value}`;
        consoleLog.appendChild(userLine);

        // Logic routing parser for commands
        const responseLine = document.createElement('p');
        if (command === 'help') {
            responseLine.className = 'cyan-log';
            responseLine.textContent = 'SYSTEM CHANNELS Available: [breach] / [clear] / [about]';
        } else if (command === 'breach') {
            responseLine.className = 'magenta-log';
            responseLine.textContent = '⚠️ CRITICAL WARNING: Blackwall gateway compromised. Run daemon.';
        } else if (command === 'about') {
            responseLine.textContent = 'Digital Nomad Systems v1.0.0. Processing modern media algorithms.';
        } else if (command === 'clear') {
            consoleLog.innerHTML = '';
            this.value = '';
            return;
        } else {
            responseLine.style.color = '#ffaa00';
            responseLine.textContent = 'ERR: Command sequence unrecognized.';
        }

        consoleLog.appendChild(responseLine);
        this.value = '';
        
        // Auto-scroll mechanics
        consoleLog.scrollTop = consoleLog.scrollHeight;
    }
});
