(function initContactForm() {
  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    const statusBox = document.getElementById('contact-status');
    const submitBtn = document.getElementById('contact-submit');
    if (!form || !statusBox || !submitBtn) return;

    function showStatus(type, text) {
      statusBox.className = `form-status ${type === 'success' ? 'is-success' : 'is-error'}`;
      statusBox.textContent = text;
    }

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();

      if (name.length < 2) {
        showStatus('error', 'Please enter your name (at least 2 characters).');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        showStatus('error', 'Please enter a valid email address.');
        return;
      }
      if (subject.length < 3) {
        showStatus('error', 'Please enter a subject (at least 3 characters).');
        return;
      }
      if (message.length < 10) {
        showStatus('error', 'Please enter a message (at least 10 characters).');
        return;
      }

      submitBtn.disabled = true;
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, subject, message }),
        });

        const data = await response.json();
        if (!response.ok || !data.success) {
          showStatus('error', data.message || 'Unable to send message. Please try again.');
        } else {
          showStatus('success', data.message || 'Thank you! Your message has been sent.');
          form.reset();
        }
      } catch {
        showStatus('error', 'Backend server unreachable. Start the Node.js server to submit messages.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  });
})();
