document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registration-form');
    const feedbackBox = document.getElementById('form-feedback');
    const fillSampleBtn = document.getElementById('fill-sample-btn');

    function showFieldError(fieldId, message) {
        const errorEl = document.getElementById(`error-${fieldId}`);
        const inputEl = document.getElementById(fieldId);
        if (errorEl) {
            errorEl.textContent = message;
            errorEl.classList.remove('hidden');
        }
        if (inputEl) {
            inputEl.classList.add('border-red-500', 'bg-red-50/40');
            inputEl.classList.remove('border-slate-300');
        }
    }

    function clearErrors() {
        const errorEls = document.querySelectorAll('[id^="error-"]');
        errorEls.forEach(el => {
            el.textContent = '';
            el.classList.add('hidden');
        });
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.classList.remove('border-red-500', 'bg-red-50/40');
            input.classList.add('border-slate-300');
        });
    }

    function showBanner(type, message) {
        feedbackBox.classList.remove('hidden', 'bg-red-50', 'border-red-300', 'text-red-800', 'bg-emerald-50', 'border-emerald-300', 'text-emerald-800');
        if (type === 'error') {
            feedbackBox.classList.add('bg-red-50', 'border-red-300', 'text-red-800');
        } else {
            feedbackBox.classList.add('bg-emerald-50', 'border-emerald-300', 'text-emerald-800');
        }
        feedbackBox.textContent = message;
        feedbackBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    if (fillSampleBtn) {
        fillSampleBtn.addEventListener('click', () => {
            clearErrors();
            feedbackBox.classList.add('hidden');
            document.getElementById('fullName').value = 'Andi Pratama (Sample)';
            document.getElementById('nim').value = '2581099';
            document.getElementById('email').value = 'andi.sample@example.com';
            document.getElementById('faculty').value = 'FTI - Teknik Informatika';
            document.getElementById('dob').value = '2005-08-17';
            const maleRadio = document.querySelector('input[name="gender"][value="Male"]');
            if (maleRadio) maleRadio.checked = true;
            document.getElementById('phone').value = '081234567890';
            document.getElementById('address').value = 'Jl. Kolonel Masturi No. 288, Parongpong, Kab. Bandung Barat';
        });
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        clearErrors();

        const fullName = document.getElementById('fullName').value.trim();
        const nim = document.getElementById('nim').value.trim();
        const email = document.getElementById('email').value.trim();
        const faculty = document.getElementById('faculty').value.trim();
        const dob = document.getElementById('dob').value.trim();
        const genderChecked = document.querySelector('input[name="gender"]:checked');
        const phone = document.getElementById('phone').value.trim();
        const address = document.getElementById('address').value.trim();

        let isValid = true;
        const errors = [];

        if (!fullName) {
            showFieldError('fullName', 'Full Name wajib diisi.');
            errors.push('Full Name');
            isValid = false;
        }
        if (!nim) {
            showFieldError('nim', 'Student ID (NIM) wajib diisi.');
            errors.push('Student ID (NIM)');
            isValid = false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            showFieldError('email', 'Email Address wajib diisi.');
            errors.push('Email Address');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            showFieldError('email', 'Format email tidak valid (contoh: nama@domain.com).');
            errors.push('Email format');
            isValid = false;
        }
        if (!faculty) {
            showFieldError('faculty', 'Silakan pilih Faculty/Major.');
            errors.push('Faculty/Major');
            isValid = false;
        }
        if (!dob) {
            showFieldError('dob', 'Date of Birth wajib diisi.');
            errors.push('Date of Birth');
            isValid = false;
        }
        if (!genderChecked) {
            showFieldError('gender', 'Silakan pilih Gender (Male / Female).');
            errors.push('Gender');
            isValid = false;
        }
        const numericRegex = /^\d+$/;
        if (!phone) {
            showFieldError('phone', 'Phone Number wajib diisi.');
            errors.push('Phone Number');
            isValid = false;
        } else if (!numericRegex.test(phone)) {
            showFieldError('phone', 'Phone Number hanya boleh berisi angka (0-9).');
            errors.push('Phone Number numeric');
            isValid = false;
        } else if (phone.length < 10) {
            showFieldError('phone', 'Phone Number minimal harus terdiri dari 10 digit angka.');
            errors.push('Phone Number length');
            isValid = false;
        }
        if (!address) {
            showFieldError('address', 'Address wajib diisi.');
            errors.push('Address');
            isValid = false;
        }

        if (!isValid) {
            showBanner('error', `Validasi gagal: Mohon perbaiki ${errors.length} kolom yang ditandai merah di bawah ini.`);
            return;
        }

        showBanner('success', 'Validation successful — this is a demonstration form. Semua input valid dan formulir telah dibersihkan.');
        form.reset();
    });
});
