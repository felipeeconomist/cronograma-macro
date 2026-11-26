// Configurações do site. Edite só este arquivo.
window.CONFIG = {
  // Cole aqui o link CSV da planilha publicada (Arquivo > Compartilhar > Publicar na web > aba "Entregas" > CSV).
  // Enquanto estiver vazio, o site mostra os dados de exemplo de data.json.
  planilhaCsv: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRYBfS7wLO0gNX1hfuXm1GcWORGDowhbWOlOA8TDpfZoTso86R7wPRQH1GL9GIZNFRGF8Zb2ZVIVF5g/pub?gid=1743431296&single=true&output=csv",
  titulo: "Cronograma de Entregas",
  subtitulo: "Equipe de Macroeconomia · Cepea",
  semanaComecaNa: 0,   // 0 = domingo, 1 = segunda
  mostrarFeriados: true,   // feriados nacionais já vêm prontos; o botão "Feriados" liga/desliga na tela
  // Feriados estaduais/municipais ou recessos: "MM-DD" repete todo ano, "AAAA-MM-DD" vale só naquele dia.
  // Exemplo: [{ data: "07-09", nome: "Revolução Constitucionalista" }, { data: "2026-12-24", nome: "Recesso" }]
  feriadosExtras: [
    { data: "07-09", nome: "Revolução Constitucionalista" },   // estadual (SP)
    { data: "06-13", nome: "Santo Antônio (padroeiro)" },      // municipal (Piracicaba)
    { data: "08-01", nome: "Aniversário de Piracicaba" },      // municipal (Piracicaba)
    { data: "12-08", nome: "Imaculada Conceição" }             // municipal (Piracicaba), confirmar com a prefeitura
  ]
};
