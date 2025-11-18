document.addEventListener("DOMContentLoaded", function() {
    
    
    function initMenuToggle() {
        const menuToggleButton = document.getElementById('menu-toggle');
        const mainNav = document.getElementById('main-nav');
        const body = document.body;

        if (menuToggleButton && mainNav) {
            
            menuToggleButton.addEventListener('click', function() {
                body.classList.toggle('menu-aberto');
                
                const isMenuAberto = body.classList.contains('menu-aberto');
                menuToggleButton.setAttribute('aria-expanded', isMenuAberto);
                
                if (isMenuAberto) {
                    menuToggleButton.setAttribute('aria-label', 'Fechar menu');
                } else {
                    menuToggleButton.setAttribute('aria-label', 'Abrir menu');
                }
            });
        }
    }

    
    function initFormValidation() {
        const form = document.getElementById('form-cadastro');

        
        if (!form) {
            return;
        }

        form.addEventListener('submit', function(event) {
            
            event.preventDefault(); 
            
            let isFormValid = true;

            
            const fieldsToValidate = form.querySelectorAll('input[required], select[required]');

            
            form.querySelectorAll('.error-message').forEach(span => {
                span.textContent = '';
                span.classList.remove('visible');
            });
            form.querySelectorAll('.invalid').forEach(input => {
                input.classList.remove('invalid');
            });

          
            fieldsToValidate.forEach(field => {
                
                if (field.validity.valid) {
                   
                    field.classList.remove('invalid');
                } else {
             
                    isFormValid = false;
                    field.classList.add('invalid');
                    
                    
                    const errorMessageSpan = field.nextElementSibling;
                    if (errorMessageSpan && errorMessageSpan.classList.contains('error-message')) {
                        errorMessageSpan.textContent = getErrorMessage(field);
                        errorMessageSpan.classList.add('visible');
                    }
                }
            });

           
            if (isFormValid) {
                alert('Cadastro enviado com sucesso!');
                form.reset(); 
            } else {
                alert('Por favor, corrija os erros no formulário.');
            }
        });

       
        function getErrorMessage(field) {
           
            if (field.validity.valueMissing) {
                return 'Este campo é obrigatório.';
            }
          
            if (field.validity.typeMismatch) {
                if (field.type === 'email') return 'Por favor, insira um e-mail válido.';
            }
           
            if (field.validity.patternMismatch) {
                if (field.id === 'cpf') return 'Formato de CPF inválido. Use 000.000.000-00.';
                if (field.id === 'telefone') return 'Formato de telefone inválido. Use (00) 90000-0000.';
                if (field.id === 'cep') return 'Formato de CEP inválido. Use 00000-000.';
            }
            
            if (field.validity.tooShort) {
                return `Este campo deve ter no mínimo ${field.minLength} caracteres.`;
            }
           
            return 'O valor inserido é inválido.'; 
        }
    }

    initMenuToggle();

    initFormValidation();

});