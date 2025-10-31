class invoice{
    client :string;
    private details : string;
    amount: number;

    constructor(c: string, d: string, a: number){
        this.client = c;
        this.details = d;
        this.amount = a;
    }

    format(){
        return `${this.client} owes ${this.amount} for ${this.details}`;
    }
}

const invOne = new invoice('mario','work on the mario website',250);
const invTwo = new invoice('luigi','work on the luigi website',300);

console.log(invOne, invTwo)

let invoices: invoice[] = [];
invoices.push(invOne);
invoices.push(invTwo);

invOne.client = 'yoshi';
invTwo.amount = 400;
console.log(invoices)

invoices.forEach(inv =>{
    console.log(inv.client, inv.details,inv.amount, inv.format())
})

const form =document.querySelector('.new-item-form') as HTMLFormElement;
console.log(form.children)

const type = document.querySelector('#type') as HTMLSelectElement;
const toforms = document.querySelector('#toforms') as HTMLInputElement;
const details = document.querySelector('#details') as HTMLInputElement;
const amount = document.querySelector('#amount') as HTMLInputElement;

form.addEventListener('submit',(e: Event)=>{
    e.preventDefault();
    console.log(
        type.value,
        toforms.value,
        details.value,
        amount.valueAsNumber
    )
})
