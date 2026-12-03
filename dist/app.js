'use strict';
const tabs = [...document.querySelectorAll('[role="tab"]')];
function activateTab(tab, focus = false) {
  for (const item of tabs) {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
  }
  if (focus) tab.focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('keydown', (event) => {
    let next;
    if (event.key === 'ArrowDown') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowUp') next = (index + tabs.length - 1) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) { event.preventDefault(); activateTab(tabs[next], true); }
  });
});
document.getElementById('year').textContent = new Date().getFullYear();
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
const submit = form.querySelector('button[type="submit"]');
let sending = false;
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (sending || !form.reportValidity()) return;
  const data = new FormData(form);
  if (data.get('website')) return;
  const name = String(data.get('name')).trim();
  const email = String(data.get('email')).trim();
  const message = String(data.get('message')).trim();
  if (!name || message.length < 10) {
    status.className = 'error';
    status.textContent = 'Please enter your name and a short description of at least 10 characters.';
    (!name ? form.elements.name : form.elements.message).focus();
    return;
  }
  sending = true;
  submit.disabled = true;
  submit.textContent = 'Sending your request…';
  status.className = '';
  status.textContent = '';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: controller.signal,
      body: JSON.stringify({
        service_id: 'service_z8aainp', template_id: 'template_2p8pjkk', user_id: 'r96bsVRG-qW5iQ24t',
        template_params: {
          to_email: 'contact@jasperlabs.in', from_name: name, from_email: email, reply_to: email,
          inquiry_type: 'Jasper Labs Canada — Free intro call',
          message: 'Business: ' + (String(data.get('company')).trim() || 'Not provided') + '\n\n' + message
        }
      })
    });
    if (!response.ok) throw new Error('Request not accepted');
    form.reset();
    status.className = 'success';
    status.textContent = 'Thank you. Your request has been sent. We’ll follow up by email to arrange a time.';
  } catch (error) {
    status.className = 'error';
    status.textContent = error.name === 'AbortError'
      ? 'We couldn’t confirm your request was sent. Your details are still here. Please email contact@jasperlabs.in before retrying.'
      : 'We couldn’t send your request. Your details are still here—please try again or email contact@jasperlabs.in.';
  } finally {
    clearTimeout(timer); sending = false; submit.disabled = false;
    submit.textContent = 'Request a free intro call';
  }
});
