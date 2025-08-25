const numberA = document.getElementById('numeroA');
const numberB = document.getElementById('numeroB');
const operation = document.getElementById('operacao');
const result = document.getElementById('resultado');
const btnCalculate = document.getElementById('calcular');
const btnClean = document.getElementById('limpar');


const parseNumber = () => { return Number(Input.value.trim()) };

const isNumberValid = () => { return Number.isFinite(n) }

const formatNumber = n => { return Number.isInteger(n) ? String(n) : n.toString};

function calculate(){
    const a = parseNumber(numberA);
    const b = parseNumber(numberb);
    const op = operation.value;

    if(!a || !b || !isNumberValid(a) || !isNumberValid(b)){
        result.innerHTML = '<span class="erro"> Entrada inválida. Informe dois números válidos </span>';
        return;
    }

    const results = [];

    const soma = a + b;
    const sub = a - b;
    const mul = a * b;

    const div = (b === 0) ? 'Não é possível dividir por zero' : formatNumber( a / b);
    const mod = (b === 0) ? 'Indefinido' : formatNumber(a % b);

    switch (op){
        case 'soma':
           results.push(`Soma: ${formatNumber(a)} + ${formatNumber(b)} = ${formatNumber(soma)}`);
        break;
        case 'sub':
        results.push(`Subtração: ${formatNumber(a)} - ${formatNumber(b)} = ${formatNumber(sub)}`);
        break;
        case 'mult':
            results.push(`multriplicação: ${formatNumber(a)} x ${formatNumber(b)} = ${formatNumber(mult)}`);
            break;
        case 'div':
            results.push(`divisão: ${formatNumber(a)} / ${formatNumber(b)} = ${formatNumber(div)}`);
            break;
        case 'resto':
            results.push(`resto: ${formatNumber(a)} % ${formatNumber(b)} = ${formatNumber(mod)}`);
            break;
        case 'todas':
        default:
            results.push(results.push(`Soma: ${formatNumber(a)} + ${formatNumber(b)} = ${formatNumber(soma)}`),
           results.push(`Subtração: ${formatNumber(a)} - ${formatNumber(b)} = ${formatNumber(sub)}`),
            results.push(`multriplicação: ${formatNumber(a)} x ${formatNumber(b)} = ${formatNumber(mult)}`),
            results.push(`divisão: ${formatNumber(a)} / ${formatNumber(b)} = ${formatNumber(div)}`),
            results.push(`resto: ${formatNumber(a)} % ${formatNumber(b)} = ${formatNumber(mod)}`);

            );
    }
result.textContent = results.join('\n');


}

btnCalculate.addEventListener('click', (e) => {
    e.preventDefault;
    calculate();
});

btnClean.addEventListener('click', (e) =>{
   
})