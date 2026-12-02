// Bairro dos Bigodes: recebe as respostas do jogo e grava na planilha.
// Fase 1 vai para a aba fase1_questionario e Fase 2 para a aba fase2_escala.
// Cole em Extensões > Apps Script da planilha e implante como App da Web
// (Executar como: Eu; Quem pode acessar: Qualquer pessoa).

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var data = JSON.parse(e.postData.contents);
    var aba = String(data.fase) === '2' ? 'fase2_escala' : 'fase1_questionario';
    var sh = ss.getSheetByName(aba) || ss.insertSheet(aba);
    var head = sh.getLastColumn() > 0
      ? sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0] : [];
    Object.keys(data).forEach(function (k) { if (head.indexOf(k) < 0) head.push(k); });
    sh.getRange(1, 1, 1, head.length).setValues([head]);
    var idCol = head.indexOf('id') + 1;
    if (idCol > 0 && sh.getLastRow() > 1) {
      var ids = sh.getRange(2, idCol, sh.getLastRow() - 1, 1).getValues()
        .map(function (r) { return String(r[0]); });
      if (ids.indexOf(String(data.id)) >= 0) return ContentService.createTextOutput('dup');
    }
    sh.appendRow(head.map(function (k) {
      var v = data[k] !== undefined ? data[k] : '';
      return (typeof v === 'string' && /^[=+@-]/.test(v)) ? "'" + v : v;
    }));
    return ContentService.createTextOutput('ok');
  } finally { lock.releaseLock(); }
}

function doGet() {
  return ContentService.createTextOutput('Bairro dos Bigodes: planilha conectada.');
}
