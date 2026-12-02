// Offline fixtures only. Live negotiated charges and customer policy belong on the server.
const sampleRateCents = { '03': 1000, '02': 2400 };
const markupPercent = { a: 10, b: 15 };
const field = id => document.getElementById(id);
const money = cents => (cents / 100).toLocaleString('en-US', {style:'currency', currency:'USD'});
function refresh() {
  const client = field('client'), service = field('service'), boxes = field('boxes');
  const unit = Math.round(sampleRateCents[service.value] * (100 + markupPercent[client.value]) / 100);
  field('customer').textContent = client.selectedOptions[0].text;
  field('method').textContent = service.selectedOptions[0].text;
  field('unit').textContent = money(unit);
  field('total').textContent = boxes.validity.valid ? money(unit * boxes.valueAsNumber) : '1~99개 입력';
}
document.addEventListener('input', refresh);
refresh();
