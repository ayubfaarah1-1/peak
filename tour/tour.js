const form = document.querySelector('#screen');
const steps = Array.from(form.querySelectorAll('fieldset'));
const back = document.querySelector('#back');
const next = document.querySelector('#next');
const progress = document.querySelector('#progress');
const result = document.querySelector('#result');
let index = 0;
function showQuestion(focus) {
  result.hidden = true;
  steps.forEach((step, i) => { step.hidden = step.disabled = i !== index; });
  next.hidden = false;
  back.hidden = index === 0;
  progress.textContent = 'Question ' + (index + 1) + ' of ' + steps.length;
  if (focus) steps[index].querySelector('legend').focus();
}
function finish(heading, explanation, canCall = false) {
  steps[index].hidden = steps[index].disabled = true;
  result.hidden = false;
  back.hidden = false;
  next.hidden = true;
  progress.textContent = '';
  document.querySelector('#outcome').textContent = heading;
  document.querySelector('#explanation').textContent = explanation;
  document.querySelector('#call').hidden = !canCall;
  document.querySelector('#outcome').focus();
}
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!result.hidden) return;
  const step = steps[index];
  const answer = step.querySelector('input:checked')?.value;
  if (!answer) return;
  switch (step.dataset.step) {
    case 'age':
      if (['under','over'].includes(answer)) return finish('This tour is for ages 18 months through 11.', 'Contact Peak to ask about other options.');
      break;
    case 'travel':
      if (answer === 'no') return finish('This tour is for in-person care.', 'Peak offers sessions at its Winter Garden clinic.');
      if (answer === 'unknown') return finish('Check the clinic location first.', 'You can come back and update your answer after checking the location.');
      break;
    case 'payer':
      if (answer === 'other') return finish('This tour is for the listed insurance plans.', 'Contact Peak directly if you have questions about coverage.');
      if (answer === 'unknown') return finish('Check the name on your insurance card.', 'You can come back and update your answer or contact Peak for help.');
      break;
  }
  if (index === steps.length - 1) return finish('Call to request your free tour', 'Peak’s intake team can answer your questions, check individual plan benefits and arrange a visit. A team member will confirm a date and time with you.', true);
  index++;
  showQuestion(true);
});
back.addEventListener('click', () => {
  if (result.hidden && index > 0) index--;
  showQuestion(true);
});
form.hidden = false;
showQuestion(false);
