const nome = document.querySelector('#nome');
const sobrenome = document.querySelector('#sobrenome');
const email = document.querySelector('#email');
const idade = document.querySelector('#idade');
const form = document.querySelector('#registro');

// Mostra mensagem de erro
const showsError = (input, message) => {
    const formField = input.parentElement;
    formField.classList.remove('success');
    formField.classList.add('error');
    const error = formField.querySelector('small');
    error.textContent = message;
};

// Mostra mensagem de sucesso
const showsSuccess = (input) => {
    const formField = input.parentElement;
    formField.classList.remove('error');
    formField.classList.add('success');
    const error = formField.querySelector('small');
    error.textContent = '';
};

// Checa entrada obrigatória
const isRequired = value => value === '' ? false : true;

// Checa tamanho da entrada
const isBetween = (length, min, max) => length < min || length > max ? false : true;

// Checa se e-mail é válido (regex do desafio)
const isEmailValid = (email) => {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email);
};

// Checa se idade é válida
const isIdadeValid = (idade) => {
    const idadeNum = parseInt(idade);
    return !isNaN(idadeNum) && idadeNum > 0 && idadeNum < 120 && Number.isInteger(idadeNum);
};

// Valida o campo do nome
const checkNome = () => {
    let valid = false;
    const min = 3, max = 50;
    const nomeVal = nome.value.trim();
    if (!isRequired(nomeVal)) {
        showsError(nome, 'Nome não pode ficar em branco.');
    } else if (!isBetween(nomeVal.length, min, max)) {
        showsError(nome, `Nome deve ter entre ${min} e ${max} caracteres.`)
    } else {
        showsSuccess(nome);
        valid = true;
    }
    return valid;
};

// Valida o campo do sobrenome
const checkSobrenome = () => {
    let valid = false;
    const min = 3, max = 50;
    const sobrenomeVal = sobrenome.value.trim();
    if (!isRequired(sobrenomeVal)) {
        showsError(sobrenome, 'Sobrenome não pode ficar em branco.');
    } else if (!isBetween(sobrenomeVal.length, min, max)) {
        showsError(sobrenome, `Sobrenome deve ter entre ${min} e ${max} caracteres.`)
    } else {
        showsSuccess(sobrenome);
        valid = true;
    }
    return valid;
};

// Valida o campo de e-mail
const checkEmail = () => {
    let valid = false;
    const emailVal = email.value.trim();
    if (!isRequired(emailVal)) {
        showsError(email, 'E-mail não pode ficar em branco.');
    } else if (!isEmailValid(emailVal)) {
        showsError(email, 'E-mail inválido.')
    } else {
        showsSuccess(email);
        valid = true;
    }
    return valid;
};

// Valida o campo de idade
const checkIdade = () => {
    let valid = false;
    const idadeVal = idade.value.trim();
    if (!isRequired(idadeVal)) {
        showsError(idade, 'Idade não pode ficar em branco.');
    } else if (!isIdadeValid(idadeVal)) {
        showsError(idade, 'Idade deve ser menor que 120.');
    } else {
        showsSuccess(idade);
        valid = true;
    }
    return valid;
};

// Modifica o manipulador de eventos de envio
form.addEventListener('submit', function (e) {
    e.preventDefault();
    
    const isNomeValid = checkNome();
    const isSobrenomeValid = checkSobrenome();
    const isEmailValid = checkEmail();
    const isIdadeValid = checkIdade();
    
    if (isNomeValid && isSobrenomeValid && isEmailValid && isIdadeValid) {
        // Prepara dados para enviar para confirmation.html
        const formData = new URLSearchParams();
        formData.append('nome', nome.value.trim());
        formData.append('sobrenome', sobrenome.value.trim());
        formData.append('email', email.value.trim());
        formData.append('idade', idade.value.trim());
        
        // Redireciona para confirmation.html com os dados
        window.location.href = `confirmation.html?${formData.toString()}`;
    }
});

// Validação em tempo real
nome.addEventListener('input', checkNome);
sobrenome.addEventListener('input', checkSobrenome);
email.addEventListener('input', checkEmail);
idade.addEventListener('input', checkIdade);