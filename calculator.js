// Lógica de la calculadora
(function () {
    const pantalla = document.getElementById('calcPantalla');
    const botones = document.querySelectorAll('.calc-buttons button');
    let expresion = '0';

    function actualizar() {
        pantalla.value = expresion;
    }

    function agregar(valor) {
        if (expresion === '0' && /[0-9.]/.test(valor)) {
            expresion = valor;
        } else {
            expresion += valor;
        }
    }

    function limpiar() {
        expresion = '0';
    }

    function borrar() {
        if (expresion.length <= 1) {
            expresion = '0';
        } else {
            expresion = expresion.slice(0, -1);
        }
    }

    function calcular() {
        try {
            // Validación simple para evitar eval malicioso: solo números, operadores y paréntesis
            if (!/^[-+*/().0-9\s]+$/.test(expresion)) return;
            // Reemplazos visuales (÷ ×) SI se hubieran insertado (en este caso usamos / *)
            const resultado = Function('return (' + expresion + ')')();
            expresion = String(resultado);
        } catch (e) {
            expresion = 'Error';
            setTimeout(() => { expresion = '0'; actualizar(); }, 1200);
        }
    }

    botones.forEach(btn => {
        btn.addEventListener('click', () => {
            const val = btn.dataset.value;
            const action = btn.dataset.action;

            if (action === 'clear') { limpiar(); actualizar(); return; }
            if (action === 'back') { borrar(); actualizar(); return; }
            if (action === 'equal') { calcular(); actualizar(); return; }

            if (val) {
                // Evitar duplicar operadores consecutivos
                if (/[-+*/.]/.test(val) && /[-+*/.]$/.test(expresion)) {
                    expresion = expresion.slice(0, -1) + val;
                } else {
                    agregar(val);
                }
                actualizar();
            }
        });
    });

    // Teclado
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); calcular(); actualizar(); }
        else if (e.key === 'Escape') { limpiar(); actualizar(); }
        else if (e.key === 'Backspace') { borrar(); actualizar(); }
        else if (/[0-9()+\-*/.]/.test(e.key)) {
            agregar(e.key);
            actualizar();
        }
    });

    actualizar();
})();
