'use strict';

/* Contact page: show a success message once validation passes. */

formHandlers['contact-form'] = (form) => {
  form.hidden = true;
  $('#contact-success').hidden = false;
};
