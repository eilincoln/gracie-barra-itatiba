/* =========================================================
   Pix "Copia e Cola" estático (padrão EMV / BR Code do Banco Central)
   Gera o payload sem backend e sem API de banco.
   ========================================================= */

function campoEMV(id, valor) {
  const tamanho = String(valor.length).padStart(2, '0');
  return id + tamanho + valor;
}

function semAcento(texto) {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();
}

function crc16(payload) {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
      crc &= 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

function gerarPayloadPix({ chave, nome, cidade, valor, descricao, txid = '***' }) {
  const contaPix =
    campoEMV('00', 'br.gov.bcb.pix') +
    campoEMV('01', chave) +
    (descricao ? campoEMV('02', semAcento(descricao).slice(0, 40)) : '');

  let payload =
    campoEMV('00', '01') +
    campoEMV('26', contaPix) +
    campoEMV('52', '0000') +
    campoEMV('53', '986') +
    (valor ? campoEMV('54', Number(valor).toFixed(2)) : '') +
    campoEMV('58', 'BR') +
    campoEMV('59', semAcento(nome).slice(0, 25)) +
    campoEMV('60', semAcento(cidade).slice(0, 15)) +
    campoEMV('62', campoEMV('05', txid)) +
    '6304';

  return payload + crc16(payload);
}
