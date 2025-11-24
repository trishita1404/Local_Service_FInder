const serviceCards = document.querySelectorAll('.service-card');
const selectedServicesEl = document.getElementById('selected-services');
const totalPriceEl = document.getElementById('total-price');

const selectedServices = {};

serviceCards.forEach(card => {
  const serviceId = card.dataset.id;
  const subInputs = card.querySelectorAll('.sub-qty');

  subInputs.forEach(input => {
    input.addEventListener('input', () => {
      const title = input.dataset.title;
      const price = parseFloat(input.dataset.price);
      const qty = parseInt(input.value) || 0;

      if (!selectedServices[serviceId]) selectedServices[serviceId] = [];

      // Remove if qty = 0
      selectedServices[serviceId] = selectedServices[serviceId].filter(s => s.title !== title);

      if (qty > 0) selectedServices[serviceId].push({ title, price, qty });

      renderSummary();
    });
  });
});

function renderSummary() {
  selectedServicesEl.innerHTML = '';
  let total = 0;

  Object.values(selectedServices).forEach(subList => {
    subList.forEach(s => {
      const li = document.createElement('li');
      li.textContent = `${s.title} x ${s.qty} = ₹${s.price * s.qty}`;
      selectedServicesEl.appendChild(li);
      total += s.price * s.qty;
    });
  });

  totalPriceEl.textContent = total;
}

document.getElementById('book-now').addEventListener('click', () => {
  if (Object.keys(selectedServices).length === 0) {
    alert('Please select at least one service to book.');
    return;
  }

  console.log('Booking services:', selectedServices);
  // Redirect to booking page or POST selected services
});
