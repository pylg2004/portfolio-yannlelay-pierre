
// recuperation des elements
var mail=document.getElementById('email');
var sujet=document.getElementById('sujet');
var message = document.getElementById('message');
var envoie = document.getElementById('envoyer');

//gestion des erreurs
var e_mail=document.getElementById('e_email');
var e_sujet=document.getElementById('e_sujet');
var e_message = document.getElementById('e_message');

//les regex
var rMail= /^[a-z][a-z0-9]+@[a-z]{3,}\.[a-z]{2,4}$/;
var rSujet = /^[a-zA-Z]/;


envoie.addEventListener('click',envoyer);
// gestion de la validation
function envoyer(e){

	//verification pour le mail

	if (mail.validity.valueMissing) {
		e.preventDefault();
		e_mail.textContent='Le mail ne peut pas etre vide';
		e_mail.style.color='red';
		mail.style.borderBottom='1px solid red';
	}else if(rMail.test(mail.value)==false){
		e.preventDefault();
		e_mail.textContent='Le mail n\'est pas correct ! ';
		e_mail.style.color='orange';
		mail.style.borderBottom='1px solid orange';
	}else{
		e_mail.textContent=' correct ';
		e_mail.style.color='green';
		mail.style.borderBottom='1px solid green';
	}

	//verification pour le sujet
	if (sujet.validity.valueMissing) {
		e.preventDefault();
		e_sujet.textContent='Le sujet ne peut pas etre vide';
		e_sujet.style.color='red';
		sujet.style.borderBottom='1px solid red';
	}else if(rSujet.test(sujet.value)==false){
		e.preventDefault();
		e_sujet.textContent='Le sujet doit commence par une lettre !';
		e_sujet.style.color='orange';
		sujet.style.borderBottom='1px solid orange';
	}else{		
		e_sujet.textContent=' correct ';
		e_sujet.style.color='green';
		sujet.style.borderBottom='1px solid green';
	}

	//verification pour le message
	if (message.validity.valueMissing) {
		e.preventDefault();
		e_message.textContent='Le message ne peut pas etre vide';
		e_message.style.color='red';
		message.style.borderBottom='1px solid red';
	}else{
		e_message.textContent=' correct';
		e_message.style.color='green';
		message.style.borderBottom='1px solid green';
	}

	

}