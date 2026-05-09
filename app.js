const dsgo = window.dsgo;

const form     = document.getElementById('form');
const statusEl = document.getElementById('status');
const submit   = document.getElementById('submit');

function setStatus(msg, kind) {
    statusEl.textContent = msg;
    statusEl.classList.remove('status--good', 'status--bad');
    if (kind === 'good') statusEl.classList.add('status--good');
    if (kind === 'bad')  statusEl.classList.add('status--bad');
}

function plainBody(name, email, message) {
    // Plain-text email body. wp_mail() defaults to text/plain; isHtml: false.
    return [
        'Name:    ' + name,
        'Email:   ' + email,
        '',
        '----- Message -----',
        message,
    ].join('\n');
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (!data.name || !data.email || !data.subject || !data.message) {
        setStatus('Please fill out every field.', 'bad');
        return;
    }
    submit.disabled = true;
    setStatus('Sending...', null);
    try {
        await dsgo.email.send({
            to: 'admin',
            subject: 'Contact form: ' + data.subject,
            body: plainBody(data.name, data.email, data.message),
            replyTo: data.email,
        });
        form.reset();
        setStatus('Thanks. We received your message and will reply by email.', 'good');
    } catch (err) {
        const code = err && err.code ? ' (' + err.code + ')' : '';
        const msg  = err && err.message ? err.message : 'Unknown error';
        setStatus('Could not send: ' + msg + code, 'bad');
    } finally {
        submit.disabled = false;
    }
});
