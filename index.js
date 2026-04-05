function GerarQRCode() {
    let inputUsuario = document.querySelector('#inputTexto').value;
    let qrcodeContainer = document.querySelector('#qrcode');

    // Limpa o QRCode anterior
    qrcodeContainer.innerHTML = "";

    // Gera o novo QRCode
    new QRCode(qrcodeContainer, {
        text: inputUsuario,
        width: 256,
        height: 256
    });
}