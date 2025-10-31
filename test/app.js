var invoice = /** @class */ (function () {
    function invoice(c, d, a) {
        this.client = c;
        this.details = d;
        this.amount = a;
    }
    invoice.prototype.format = function () {
        return "".concat(this.client, " owes ").concat(this.amount, " for ").concat(this.details);
    };
    return invoice;
}());
var invOne = new invoice('mario', 'work on the mario website', 250);
var invTwo = new invoice('luigi', 'work on the luigi website', 300);
console.log(invOne, invTwo);
var form = document.querySelector('.new-item-form');
console.log(form.children);
var type = document.querySelector('#type');
var toforms = document.querySelector('#toforms');
var details = document.querySelector('#details');
var amount = document.querySelector('#amount');
form.addEventListener('submit', function (e) {
    e.preventDefault();
    console.log(type.value, toforms.value, details.value, amount.valueAsNumber);
});
