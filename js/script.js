var lightbox = GLightbox();

// Адрес Cloudflare Worker, который пересылает заявки в Telegram (см. worker/).
var FORM_URL = 'https://kastoprav-form.WORKERS_SUBDOMAIN.workers.dev';

function sendForm(data, onSuccess, onError) {
    fetch(FORM_URL, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    })
        .then(function (r) { return r.json(); })
        .then(function (r) { r && r.success === true ? onSuccess() : onError(); })
        .catch(onError);
}
document.addEventListener("DOMContentLoaded", () => {
    var fullFormSuccess = function () {
        var fullFormNameAndContact = document.querySelector('.name-and-contact');
        var fullFormProblemContainer = document.querySelector('.problem-container');
        var fullFormSendQuestion = document.querySelector('.send-question');

        fullFormNameAndContact.style.display = "none";
        fullFormProblemContainer.style.display = "none";
        fullFormSendQuestion.style.display = "none";

        var takeBlock = document.querySelector('div.take-consultation-block');

        var name = document.getElementById("full-form-name").value;
        var phone = document.getElementById("full-form-phone").value;
        var problem = document.getElementById("full-form-problem").value;

        var addResult = document.createElement('p');
        addResult.style.textAlign = "center";
        addResult.innerHTML = ["Ваш запрос:", problem, phone, name, "Успешно отправлен!"]
            .filter((word) => !!word)
            .join('<br>');

        takeBlock.appendChild(addResult)
    }

    var fullFormError = function () {
        var phoneRequired = document.getElementById('full-form-phone-required');
        if (phoneRequired) {
            phoneRequired.remove();
        }
        phoneRequired = document.createElement('p');
        phoneRequired.id = 'full-form-phone-required';
        phoneRequired.innerText = 'Произошла ошибка, попробуйте позже...';
        var phoneContainer = document.querySelector('.phone-container');
        phoneContainer.appendChild(phoneRequired);
    }

    var fullForm = document.getElementById("full-form-send");
    fullForm.addEventListener("click", function () {

        var name = document.getElementById("full-form-name").value;
        var problem = document.getElementById("full-form-problem").value;
        var phone = document.getElementById("full-form-phone").value;

        if (!phone) {
            var phoneRequired = document.getElementById('full-form-phone-required');
            if (!phoneRequired) {
                phoneRequired = document.createElement('p');
                phoneRequired.innerText = 'Необходимо заполнить!';
                phoneRequired.id = 'full-form-phone-required';
                var phoneContainer = document.querySelector('.phone-container');
                phoneContainer.appendChild(phoneRequired);
            }
            return;
        }

        sendForm({name: name, contact: phone, description: problem}, fullFormSuccess, fullFormError);
    })

    var shortFormSuccess = function () {
        var shortHeader = document.getElementById('your-contacts-short-header');
        var phone = document.getElementById("short-form-phone-number");
        var phoneText = phone.value;
        phone.style.display = "none";
        shortHeader.innerText = `Ваш контакт "${phoneText}" успешно отправлен!`;
        document.getElementById("short-form-send").style.display = "none";
        document.querySelector(".your-contacts").style.justifyContent = "center";
    };

    var shortFormError = function () {
        var shortHeader = document.getElementById('your-contacts-short-header');
        shortHeader.innerText = 'Ошибка...';
    };

    var shortForm = document.getElementById("short-form-send")
    shortForm.addEventListener("click", function () {
        var phone = document.getElementById("short-form-phone-number").value;

        if (!phone) {
            var shortHeader = document.getElementById('your-contacts-short-header');
            shortHeader.innerHTML = "Необходимо<br>заполнить:";
            return;
        }

        sendForm({contact: phone}, shortFormSuccess, shortFormError);
    })
});
