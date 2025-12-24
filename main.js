
        // Form validation on blur
        const inputs = document.querySelectorAll('input[type="text"], input[type="email"], textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                if (this.value.trim() !== '') {
                    this.classList.add('input-success');
                    this.classList.remove('input-error');
                }
            });

            input.addEventListener('focus', function() {
                this.classList.remove('input-success');
            });
        });

        // Button click effects
        const buttons = document.querySelectorAll('button.btn');
        buttons.forEach(button => {
            if (!button.onclick && !button.disabled) {
                button.addEventListener('click', function(e) {
                    console.log('Button clicked: ' + this.textContent);
                    this.style.transform = 'scale(0.98)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 150);
                });
            }
        });

        // Form submission
        document.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('Form submitted');
        });
