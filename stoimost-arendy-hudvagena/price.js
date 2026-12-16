(() => {
  const section = document.getElementById('calc');
  const form = section.querySelector('form');
  const output = form.querySelector('output');
  const {hours, km, gen} = form.elements;
  function render() {
    const total = 14000 + hours.valueAsNumber * 1400 + km.valueAsNumber * 65 + (gen.checked ? 5000 : 0);
    output.value = form.checkValidity() && Number.isSafeInteger(total)
      ? total.toLocaleString('ru-RU') + ' ₽'
      : 'Введите целые неотрицательные числа';
  }
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', render);
  render();
  section.hidden = false;
})();
