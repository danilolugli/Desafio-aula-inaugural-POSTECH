document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('group-form');

    form.addEventListener('submit', async event => {
        event.preventDefault();
        const names = collectNames();
        const message = getMessageText();
        const payload = { names, message };

        try {
            await sendPayload('https://fsdt-contact.onrender.com/contact', payload);
            alert('Dados enviados com sucesso!');
            form.reset();

        } catch (error) {
            console.error('Erro no envio:', error);
            alert('Falha ao enviar. Veja o console para detalhes.');
        }
    });
});

 
function collectNames() {
    const results = [];

    for (let i = 1; i <= 5; i++) {
        const input = document.getElementById(`member${i}`);
        if (input && input.value.trim()) {
            results.push(input.value.trim());
        }
    }

    return results;
}

function getMessageText() {
    const textarea = document.getElementById('history');

    return textarea ? textarea.value.trim() : '';
}

async function sendPayload(url, data) {
    const response = await fetch(url, {

        method: 'POST',

        headers: { 'Content-Type': 'application/json' },

        body: JSON.stringify(data)

    });

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
}