// A+ Active Services - Interactive Site JavaScript Behavior

document.addEventListener('DOMContentLoaded', () => {
  
  // --- 1. STICKY HEADER ---
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- 2. MOBILE MENU ---
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  
  mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    // Rotate toggle icon or change path representation
    const isOpen = navMenu.classList.contains('open');
    mobileMenuToggle.innerHTML = isOpen 
      ? `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>`
      : `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16m-7 6h7" /></svg>`;
  });

  // Close mobile menu when a nav link is clicked
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        mobileMenuToggle.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16m-7 6h7" /></svg>`;
      }
    });
  });

  // --- 3. SCROLL REVEAL ANIMATIONS ---
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve once shown
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- 4. CLINICAL SIMULATOR DATA ---
  const simulatorData = {
    cardiology: {
      dialogue: [
        { speaker: 'clinician', text: "Hello Arthur, how have you been since we adjusted your Lisinopril dosage last month?" },
        { speaker: 'patient', text: "To be honest, doctor, I've had this persistent dry cough that won't go away. It's keeping me awake. Also, I noticed some mild swelling in my ankles in the evening." },
        { speaker: 'clinician', text: "I see. The dry cough is a known side effect of Lisinopril. The ankle swelling is new, however. Are you experiencing any shortness of breath when walking?" },
        { speaker: 'patient', text: "Yes, a bit. Walking up the stairs to my bedroom leaves me quite winded now, which didn't happen last month." },
        { speaker: 'clinician', text: "Okay, Arthur. We need to perform an EKG today in the office, check your vitals, and order a basic metabolic panel to check your renal function. I'll also swap your Lisinopril to Losartan to resolve the cough, and we'll check back in two weeks." }
      ],
      soap: {
        subjective: "67yo male reports persistent dry cough (onset post-Lisinopril adjustment) and progressive exertional dyspnea (now winded climbing stairs). Endorses new evening bilateral ankle edema.",
        objective: "Vitals: BP 142/88 mmHg, HR 76 bpm regular. Physical exam: Mild 1+ bilateral pitting pedal edema noted. Chest is clear to auscultation. Heart rate regular with no murmurs.",
        assessment: "Exertional dyspnea and pedal edema, query mild heart failure vs Lisinopril intolerance. Discontinuing Lisinopril. Rx: Losartan 50mg PO daily. Ordering ECG and BMP. Follow up in 14 days."
      },
      tasks: [
        { text: "Perform in-clinic 12-lead Electrocardiogram (ECG)", priority: "high" },
        { text: "Submit order to lab for Basic Metabolic Panel (BMP)", priority: "high" },
        { text: "Transmit prescription: Losartan 50mg daily (Lisinopril discontinued)", priority: "high" },
        { text: "Schedule clinic follow-up in 14 days", priority: "normal" }
      ]
    },
    pediatrics: {
      dialogue: [
        { speaker: 'clinician', text: "Hi Grace, hello Liam! What brings us into the clinic today?" },
        { speaker: 'patient', text: "Liam woke up yesterday with a really high fever, around 102, and he's complaining that his throat hurts. He didn't even want to drink his juice or eat his soup." },
        { speaker: 'clinician', text: "Oh, poor guy. Let's take a look. Liam, can you open your mouth wide like a lion? Ah, yes. Your tonsils are quite red and I see white spots on them. Let me feel your neck... swollen lymph nodes here." },
        { speaker: 'patient', text: "Could it be strep throat? His preschool had a flyer out about a strep outbreak last week." },
        { speaker: 'clinician', text: "It's highly likely pharyngitis. We'll do a rapid strep swab right now. If it's positive, we'll start him on a course of liquid Amoxicillin. Make sure he rests, drinks plenty of cold fluids, and we'll give him pediatric Acetaminophen for the fever." }
      ],
      soap: {
        subjective: "5yo male presented by mother with a 24-hour history of sore throat, subjective fever (102°F), and decreased appetite. Known exposure to streptococcal pharyngitis at preschool.",
        objective: "Vitals: Temp 101.8°F. Physical exam: Oropharynx reveals prominent tonsillar erythema with white exudates. Bilateral anterior cervical lymphadenopathy present and tender to palpation.",
        assessment: "Acute exudative pharyngitis, rule out Streptococcal Pharyngitis. Rapid strep test performed in-office. Rx: Amoxicillin suspension 400mg/5mL, 5mL BID for 10 days if swab is positive. Ibuprofen/Acetaminophen PRN."
      },
      tasks: [
        { text: "Perform in-office Rapid Strep Swab test", priority: "high" },
        { text: "Transmit prescription Amoxicillin 400mg/5mL to CVS Pharmacy (pending swab result)", priority: "high" },
        { text: "Draft school attendance clearance note (effective 24 hours post-fever)", priority: "normal" },
        { text: "Provide mother with pediatric strep care brochure", priority: "normal" }
      ]
    },
    gp: {
      dialogue: [
        { speaker: 'clinician', text: "Hi Sarah, how can I help you today?" },
        { speaker: 'patient', text: "I've been feeling extremely fatigued for the past two months. Even after sleeping 8 or 9 hours, I wake up exhausted. I'm also feeling cold all the time and my hair seems thin." },
        { speaker: 'clinician', text: "I'm sorry to hear that. Any changes in your weight, bowel movements, or skin?" },
        { speaker: 'patient', text: "Yes, actually. I've gained about 8 pounds without changing my diet, and my skin feels really dry, almost flaky." },
        { speaker: 'clinician', text: "These symptoms—fatigue, weight gain, cold intolerance, dry skin, and hair thinning—suggest thyroid issues. We will run a comprehensive thyroid panel, checking TSH and free T4 levels. We'll also check your iron and Vitamin D levels to rule out deficiencies." }
      ],
      soap: {
        subjective: "34yo female reports generalized fatigue of 2 months duration. Endorses cold intolerance, dry skin, hair thinning, and unexplained weight gain (approx. 8 lbs). Vitals stable.",
        objective: "Vitals: BP 118/74, Pulse 62. Physical exam: Thyroid non-tender, no palpable nodules. Skin appears dry on upper extremities. Hair thinning noted along midline. Reflexes intact.",
        assessment: "Fatigue with associated clinical signs of hypothyroidism. Plan: Order Thyroid Panel (TSH, Free T4), CBC, Serum Iron, Ferritin, and Vitamin D. Review labs at follow-up in 7 days."
      },
      tasks: [
        { text: "Send lab order for Thyroid Panel (TSH, Free T4), Vitamin D, CBC, and Iron", priority: "high" },
        { text: "Schedule clinic follow-up in 7 days to review lab results", priority: "normal" },
        { text: "Transmit lab draw instructions to patient (fasting required)", priority: "normal" }
      ]
    }
  };

  // --- 5. SIMULATOR INTERACTIVITY CONTROL ---
  const scenarioBtns = document.querySelectorAll('.scenario-btn');
  const dialogueViewport = document.getElementById('dialogue-viewport');
  const btnGenerateEMR = document.getElementById('btn-generate-emr');
  const outputPulse = document.getElementById('output-pulse');
  const outputStatus = document.getElementById('output-status');
  
  const stateEmpty = document.getElementById('state-empty');
  const stateProcessing = document.getElementById('state-processing');
  const stateEMR = document.getElementById('state-emr');
  
  const emrSubj = document.getElementById('emr-subj');
  const emrObj = document.getElementById('emr-obj');
  const emrAssess = document.getElementById('emr-assess');
  const emrTaskList = document.getElementById('emr-task-list');

  const emrTabs = document.querySelectorAll('.emr-tab');
  const paneSoap = document.getElementById('pane-soap');
  const paneWorkflow = document.getElementById('pane-workflow');

  let activeScenario = 'cardiology';

  // Function to load conversation bubbles into dialogue view
  function loadScenario(scenarioId) {
    activeScenario = scenarioId;
    dialogueViewport.innerHTML = '';
    const dialogue = simulatorData[scenarioId].dialogue;

    dialogue.forEach(bubble => {
      const bubbleDiv = document.createElement('div');
      bubbleDiv.className = `bubble ${bubble.speaker}`;
      
      const speakerSpan = document.createElement('span');
      speakerSpan.className = 'bubble-speaker';
      speakerSpan.textContent = bubble.speaker === 'clinician' ? 'Dr. Sarah Mercer, MD' : 'Patient';
      
      const textDiv = document.createElement('div');
      textDiv.textContent = bubble.text;
      
      bubbleDiv.appendChild(speakerSpan);
      bubbleDiv.appendChild(textDiv);
      dialogueViewport.appendChild(bubbleDiv);
    });

    // Reset output display when changing scenarios
    stateEMR.classList.remove('active');
    stateProcessing.classList.remove('active');
    stateEmpty.classList.add('active');
    
    outputStatus.textContent = 'Waiting';
    outputStatus.className = 'output-status idle';
    outputPulse.className = 'output-pulse';

    // Auto-scroll dialogue viewport
    dialogueViewport.scrollTop = dialogueViewport.scrollHeight;
  }

  // Load initial cardiology case
  loadScenario('cardiology');

  // Handle Scenario tab clicks
  scenarioBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      scenarioBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      loadScenario(btn.dataset.scenario);
    });
  });

  // Handle Generate EMR button click
  btnGenerateEMR.addEventListener('click', () => {
    // Switch to processing state
    stateEmpty.classList.remove('active');
    stateEMR.classList.remove('active');
    stateProcessing.classList.add('active');
    
    outputStatus.textContent = 'Scribing';
    outputStatus.className = 'output-status processing';
    outputPulse.className = 'output-pulse processing';

    // Disable button during processing simulation
    btnGenerateEMR.disabled = true;
    btnGenerateEMR.style.opacity = '0.7';

    // Simulate AI analysis delay
    setTimeout(() => {
      const activeData = simulatorData[activeScenario];
      
      // Load SOAP texts
      emrSubj.textContent = activeData.soap.subjective;
      emrObj.textContent = activeData.soap.objective;
      emrAssess.textContent = activeData.soap.assessment;

      // Load CareFlow checklist tasks
      emrTaskList.innerHTML = '';
      activeData.tasks.forEach(task => {
        const taskItem = document.createElement('div');
        taskItem.className = 'emr-task-item';
        
        const prioritySpan = document.createElement('span');
        prioritySpan.className = `emr-task-priority ${task.priority}`;
        prioritySpan.textContent = task.priority;

        const textSpan = document.createElement('span');
        textSpan.textContent = task.text;

        taskItem.appendChild(prioritySpan);
        taskItem.appendChild(textSpan);
        emrTaskList.appendChild(taskItem);
      });

      // Switch to EMR content pane
      stateProcessing.classList.remove('active');
      stateEMR.classList.add('active');

      outputStatus.textContent = 'Ready';
      outputStatus.className = 'output-status';
      outputPulse.className = 'output-pulse';

      // Re-enable button
      btnGenerateEMR.disabled = false;
      btnGenerateEMR.style.opacity = '1';
    }, 1500);
  });

  // Handle EMR tab switching (SOAP Note vs Careflow tasks)
  emrTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      emrTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      if (tab.dataset.tab === 'soap') {
        paneWorkflow.classList.remove('active');
        paneSoap.classList.add('active');
      } else {
        paneSoap.classList.remove('active');
        paneWorkflow.classList.add('active');
      }
    });
  });

  // --- 6. CONTACT FORM HANDLING ---
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  const btnSubmitForm = document.getElementById('btn-submit-form');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Reset validity classes
    const inputs = contactForm.querySelectorAll('.form-input');
    let isValid = true;

    inputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
        input.style.borderColor = 'var(--accent-red)';
      } else {
        input.style.borderColor = 'rgba(10, 29, 58, 0.15)';
      }
    });

    // Email validation helper
    const emailInput = document.getElementById('form-email');
    if (emailInput.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
      isValid = false;
      emailInput.style.borderColor = 'var(--accent-red)';
    }

    if (!isValid) return;

    // Simulate submission flow
    btnSubmitForm.disabled = true;
    btnSubmitForm.textContent = 'Submitting Request...';

    setTimeout(() => {
      // Fade out form and fade in success pane
      contactForm.style.display = 'none';
      formSuccess.style.display = 'flex';
    }, 1000);
  });

  // Reset border colors on type focus
  const formInputs = document.querySelectorAll('.form-input');
  formInputs.forEach(input => {
    input.addEventListener('focus', () => {
      input.style.borderColor = 'var(--accent-blue)';
    });
    input.addEventListener('blur', () => {
      if (input.value.trim()) {
        input.style.borderColor = 'rgba(10, 29, 58, 0.15)';
      }
    });
  });

  // --- 7. NEWSLETTER FORM HANDLING ---
  const newsletterForm = document.getElementById('newsletter-form');
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('.newsletter-input');
    if (input.value.trim()) {
      alert(`Success! ${input.value.trim()} has been registered to the A+ Clinical AI Newsletter.`);
      input.value = '';
    }
  });

});
