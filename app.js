document.addEventListener('DOMContentLoaded', () => {
  
  // --- MOBILE NAVIGATION MENU ---
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
    
    // Close nav menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  // --- INTERACTIVE TERMINAL SIMULATOR ---
  const termTyping = document.getElementById('term-typing');
  const termStaticResult = document.getElementById('term-static-result');
  const termInputLine = document.getElementById('term-input-line');
  const termInput = document.getElementById('term-input');
  const termBody = document.getElementById('terminal-body');
  
  const initialCommandText = 'aplus book --with anthony';
  let charIndex = 0;
  
  // Terminal state tracking
  let terminalState = 'idle'; // 'idle', 'awaiting_booking_selection'

  // Typing animation for initial command
  if (termTyping) {
    termTyping.textContent = '';
    
    function typeCommand() {
      if (charIndex < initialCommandText.length) {
        termTyping.textContent += initialCommandText.charAt(charIndex);
        charIndex++;
        setTimeout(typeCommand, 60);
      } else {
        // Typing finished: show static result after a brief delay
        setTimeout(() => {
          if (termStaticResult) {
            termStaticResult.innerHTML = '<span style="color: #FFFFFF;">✓ you\'re in the room</span>';
          }
          // Enable interactive input line
          setTimeout(() => {
            if (termInputLine) {
              termInputLine.style.display = 'flex';
              if (termInput) termInput.focus();
            }
          }, 800);
        }, 300);
      }
    }
    
    // Start typing after a short delay
    setTimeout(typeCommand, 500);
  }

  // Handle command submissions
  if (termInput) {
    // Keep focus inside terminal if clicked
    termBody.addEventListener('click', () => {
      termInput.focus();
    });

    termInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const cmd = termInput.value.trim();
        if (cmd) {
          executeCommand(cmd);
        }
        termInput.value = '';
      }
    });
  }

  function printLine(text, className = '') {
    const line = document.createElement('div');
    if (className) {
      line.className = className;
    } else {
      line.style.marginBottom = '6px';
    }
    line.innerHTML = text;
    
    // Insert before the input line
    termBody.insertBefore(line, termInputLine);
    termBody.scrollTop = termBody.scrollHeight;
  }

  function executeCommand(input) {
    const sanitizedInput = input.toLowerCase();
    
    // Print user's command
    printLine(`<span class="term-prompt" style="color: #E0A458;">aplus&gt;</span> <span>${escapeHtml(input)}</span>`, 'term-line');
    
    // State machine checks
    if (terminalState === 'awaiting_booking_selection') {
      if (sanitizedInput.startsWith('select ')) {
        const name = sanitizedInput.substring(7).trim();
        if (name === 'anthony' || name === 'jai') {
          printLine('Scheduling reservation...', 'term-comment');
          setTimeout(() => {
            printLine(`<span style="color: #FFFFFF;">✓ Booking confirmed with ${name.charAt(0).toUpperCase() + name.slice(1)}!</span>`);
            printLine('<span style="color: #7fb89f;">✓ you\'re in the room! A calendar invitation has been sent to your Collective email.</span>');
            terminalState = 'idle';
          }, 600);
        } else {
          printLine('Engineer not recognized. Type "select anthony" or "select jai". To abort, type "clear".');
        }
      } else {
        printLine('Invalid option. Please type "select anthony" or "select jai" to schedule your office hours. To abort, type "clear".');
      }
      return;
    }

    // Standard commands
    if (sanitizedInput === 'help') {
      printLine('<div class="term-comment"># Available commands:</div>' +
                '<div>  <span style="color: #E0A458;">help</span>         - Display this list of choices</div>' +
                '<div>  <span style="color: #E0A458;">book</span>         - Book 1:1 office hours with an engineer</div>' +
                '<div>  <span style="color: #E0A458;">masterclass</span>  - Check the details for this week\'s masterclass</div>' +
                '<div>  <span style="color: #E0A458;">templates</span>    - List available AI template accelerators</div>' +
                '<div>  <span style="color: #E0A458;">clear</span>        - Clear the terminal screen</div>');
    } else if (sanitizedInput === 'clear') {
      // Clear lines except the input line
      const lines = Array.from(termBody.children);
      lines.forEach(line => {
        if (line !== termInputLine) {
          termBody.removeChild(line);
        }
      });
      terminalState = 'idle';
    } else if (sanitizedInput === 'book' || sanitizedInput === 'aplus book' || sanitizedInput === 'aplus book --with anthony') {
      printLine('Initializing scheduling assistant...', 'term-comment');
      setTimeout(() => {
        printLine('<span style="color: #FFFFFF;">Select an engineer:</span><br>' + 
                  '  - <span style="color: #E0A458;">anthony</span> (Available: Thu 2pm)<br>' + 
                  '  - <span style="color: #E0A458;">jai</span> (Available: Mon 9am)<br>' +
                  'Type <span style="color: #7fb89f;">"select &lt;name&gt;"</span> to complete your booking.');
        terminalState = 'awaiting_booking_selection';
      }, 300);
    } else if (sanitizedInput === 'masterclass') {
      printLine('<div class="term-comment">&rsaquo; Next Free Masterclass:</div>' +
                '<div><span style="color: #FFFFFF;">SDOH intake &rarr; care plan in 11 seconds</span></div>' +
                '<div>Time: Thursday, 12:00pm (45 min)</div>' +
                '<div>Status: Link sent to registered Collective members.</div>');
    } else if (sanitizedInput === 'templates') {
      printLine('<div class="term-comment"># Active template library repositories:</div>' +
                '<div>  - <span style="color: #FFFFFF;">careflow-soap-scribe</span> (Claude 3.5 Sonnet pipeline)</div>' +
                '<div>  - <span style="color: #FFFFFF;">claims-autogen-pack</span> (GPT-4o claim validation script)</div>' +
                '<div>  - <span style="color: #FFFFFF;">sdoh-intake-processor</span> (Codex clinical matching playbook)</div>');
    } else {
      printLine(`command not found: ${escapeHtml(input)}. Type <span style="color: #E0A458;">'help'</span> for options.`);
    }
  }

  function escapeHtml(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, function(m) { return map[m]; });
  }

  // --- NEWSLETTER SIGNUP SIMULATION ---
  const newsForm = document.getElementById('newsletter-form');
  const newsEmail = document.getElementById('news-email');
  const btnSubscribe = document.getElementById('btn-subscribe');

  if (newsForm && newsEmail && btnSubscribe) {
    newsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const email = newsEmail.value.trim();
      if (email) {
        // Change button state
        btnSubscribe.disabled = true;
        btnSubscribe.textContent = 'Subscribing...';
        btnSubscribe.style.opacity = '0.7';

        // Simulate network delay
        setTimeout(() => {
          btnSubscribe.textContent = '✓ Subscribed!';
          btnSubscribe.style.backgroundColor = '#2C5446';
          btnSubscribe.style.color = '#FFFFFF';
          btnSubscribe.style.opacity = '1';
          newsEmail.value = '';
          newsEmail.placeholder = 'Welcome to the room!';
          newsEmail.disabled = true;
        }, 1200);
      }
    });
  }

  // --- INTRO OFFER SCROLL TO SIGNUP ---
  const btnJoinTrigger = document.getElementById('btn-join-trigger');
  if (btnJoinTrigger) {
    btnJoinTrigger.addEventListener('click', (e) => {
      e.preventDefault();
      // Scroll to newsletter for checkout demo setup or trigger modal alert
      alert("Welcome to the Collective! Checkout sandbox triggered ($197). An invoice has been initialized.");
    });
  }

});
