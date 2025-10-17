function submitForm(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const msg = document.getElementById('formMsg');
  if(!name || !email || !message){
    msg.textContent = 'Please fill all fields.';
    return;
  }
  msg.textContent = 'Thanks ' + name + '! This is a demo contact form; please email damilareshodeke4@gmail.com to reach me.';
  document.getElementById('contactForm').reset();
}
