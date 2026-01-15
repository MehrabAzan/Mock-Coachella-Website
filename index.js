/*** Dark Mode ***
  
  Purpose:
  - Use this starter code to add a dark mode feature to your website.

  When To Modify:
  - [ ] Project 5 (REQUIRED FEATURE) 
  - [ ] Any time after
***/

// Step 1: Select the theme button
let themeButton = document.getElementById("theme-button");
// Step 2: Write the callback function
const toggleDarkMode = () => {
  // Write your code here
  document.body.classList.toggle("dark-mode");
  // This section will run whenever the button is clicked
}

// Step 3: Register a 'click' event listener for the theme button,
//             and tell it to use toggleDarkMode as its callback function
themeButton.addEventListener("click", toggleDarkMode);


/*** Form Handling ***
  
  Purpose:
  - When the user submits the RSVP form, the name and state they 
    entered should be added to the list of participants.

  When To Modify:
  - [ ] Project 6 (REQUIRED FEATURE)
  - [ ] Project 6 (STRETCH FEATURE) 
  - [ ] Project 7 (REQUIRED FEATURE)
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Any time between / after
***/

// Step 1: Add your query for the submit RSVP button here
const rsvpButton = document.getElementById('rsvp-button');
let count = 3;

const addParticipant = (event, person) => {
  // Step 2: Write your code to manipulate the DOM here
  const participant = document.createElement('p');
  participant.textContent = `🎟️ ${person.name} has joined the concert.`;
  const participants = document.querySelector('.rsvp-participants');
  participants.appendChild(participant);

  const counter = document.getElementById('rsvp-count');
  counter.remove();
  count++;
  const newCounter = document.createElement('p');
  newCounter.id = 'rsvp-count';
  newCounter.textContent = "🎵 " + count + " people have signed up";
  participants.appendChild(newCounter);
  
  event.preventDefault();
}

// Step 3: Add a click event listener to the submit RSVP button here
rsvpButton.addEventListener("click", addParticipant);

/*** Form Validation ***
  
  Purpose:
  - Prevents invalid form submissions from being added to the list of participants.

  When To Modify:
  - [ ] Project 7 (REQUIRED FEATURE)
  - [ ] Project 7 (STRETCH FEATURE)
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Any time between / after
***/

// Step 1: We actually don't need to select the form button again -- we already did it in the RSVP code above.

// Step 2: Write the callback function
const validateForm = (event) => {

  let containsErrors = false;

  var rsvpInputs = document.getElementById("rsvp-form").elements;

  let person = {
    name: rsvpInputs[0].value,
    email: rsvpInputs[1].value,
    phoneNumber: rsvpInputs[2].value
  }
  // TODO: Loop through all inputs
  for (let i = 0; i < rsvpInputs.length; i++) {
    if (rsvpInputs[i].value.length < 2) {
      containsErrors = true;
      rsvpInputs[i].classList.add("error");
    } else {
      rsvpInputs[i].classList.remove("error");
    }
  }
  // TODO: Inside loop, validate the value of each input
  if (!person.email.includes(".com") || !person.email.includes("@")) {
    containsErrors = true;
    document.getElementById("email").classList.add("error");
  } else {
    document.getElementById("email").classList.remove("error");
  }
  // TODO: If no errors, call addParticipant() and clear fields
  if (containsErrors == false) {
    addParticipant(event, person);
    toggleModal(person);
    for (let i = 0; i < rsvpInputs.length; i++) {
      rsvpInputs[i].value = "";
    }
  }
}

// Step 3: Replace the form button's event listener with a new one that calls validateForm()
rsvpButton.removeEventListener("click", addParticipant);
rsvpButton.addEventListener("click", validateForm);
/*** Animations [PLACEHOLDER] [ADDED IN UNIT 8] ***/

/*** Modal ***
  
  Purpose:
  - Use this starter code to add a pop-up modal to your website.

  When To Modify:
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Project 9 (STRETCH FEATURE)
  - [ ] Any time after
***/

const toggleModal = (person) => {
  let modal = 0; // TODO
  modal = document.getElementById("success-modal");
  modalContent = document.getElementById("modal-text");
  // TODO: Update modal display to flex
  modal.style.display = "flex";

  // TODO: Update modal text to personalized message
  modalContent.textContent = "Thanks for signing up for Coachella!";

  // Set modal timeout to 5 seconds
  let intervalId = setInterval(animateImage, 500);
  setTimeout(() => {
    modal.style.display = "none";
  }, 5000);
}

// TODO: animation variables and animateImage() function
let rotateFactor = 0;
const modalImage = document.getElementById("modal-img");
const animateImage = (event) => {
  if (rotateFactor === 0) {
    rotateFactor = -10;
  } else {
    rotateFactor = 0;
  }
  modalImage.style.transform = `rotate(${rotateFactor}deg)`;
}

const closeButton = document.getElementById('modal-text-container');

function modalButton() {
  document.querySelector('.modal').style.display = 'none';
}

closeButton.addEventListener('click', modalButton);