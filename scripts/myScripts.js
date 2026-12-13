document.addEventListener('DOMContentLoaded', function () {
    const navEl = document.getElementById('mainNav');
    if (navEl && window.bootstrap && bootstrap.ScrollSpy) {
        bootstrap.ScrollSpy.getOrCreateInstance(document.body, {
            target: '#mainNav'
        });
    }

    //Contact Form Validation
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (contactForm && formSuccess) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();
            formSuccess.classList.add('d-none');
            contactForm.classList.add('was-validated');

            if (!contactForm.checkValidity()) {
                const firstInvalid = contactForm.querySelector(':invalid');
                if (firstInvalid) {
                    firstInvalid.focus();
                }
                return;
            }

            const formData = new FormData(contactForm);
            const rawName = String(formData.get('fullName') || '').trim();
            const firstName = rawName.split(/\s+/)[0] || 'there';

            formSuccess.textContent =
                'Thanks, ' +
                firstName +
                '! Your message passed validation. (Demo form: no email was sent.)';
            formSuccess.classList.remove('d-none');

            contactForm.reset();
            contactForm.classList.remove('was-validated');
            formSuccess.focus();
        });
    }

    //  Close collapsed mobile navbar when a nav link is clicked
    const navbarCollapse = document.getElementById('navbarContent');
    document.querySelectorAll('.navbar-nav .nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
            }
        });
    });


    // Copy email
const copyEmailBtn = document.getElementById('copyEmailBtn');
const directEmailEl = document.getElementById('directEmail');
const copyStatusEl = document.getElementById('copyStatus');

function setCopyStatus(message, isError) {
    if (!copyStatusEl) return;
    copyStatusEl.textContent = message;
    copyStatusEl.classList.remove('d-none', 'text-success', 'text-danger', 'text-muted');
    copyStatusEl.classList.add(isError ? 'text-danger' : 'text-success');
}

function fallbackCopyText(text) {
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    let copied = false;
    try {
        copied = document.execCommand('copy');
    } catch (err) {
        copied = false;
    }
    document.body.removeChild(helper);
    return copied;
}

if (copyEmailBtn && directEmailEl) {
    copyEmailBtn.addEventListener('click', function () {
        const emailText = directEmailEl.textContent.trim();
        if (!emailText) return;

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(emailText).then(
                function () {
                    setCopyStatus('Email copied to clipboard', false);
                },
                function () {
                    const ok = fallbackCopyText(emailText);
                    setCopyStatus(
                        ok ? 'Email copied to clipboard' : 'Could not copy email automatically',
                        !ok
                    );
                }
            );
        } else {
            const ok = fallbackCopyText(emailText);
            setCopyStatus(
                ok ? 'Email copied to clipboard' : 'Could not copy email automatically',
                !ok
            );
        }
    });
}
});

