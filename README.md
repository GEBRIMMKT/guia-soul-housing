# Guia Soul Housing

Guia digital do hóspede do Studio Soul Housing, no Noroeste, em Brasília. Em português e inglês.

- Todos os textos ficam em `js/conteudo.js`. As fotos ficam em `fotos/` (cada uma em até três tamanhos: `-p` é o menor, `-m` o médio e sem final o maior).
- Os PDFs são gerados a partir de `imprimir.html?lang=pt` e `imprimir.html?lang=en`, com o mesmo conteúdo do site. Depois de mudar um texto, gere os dois de novo, em A4, sem cabeçalho nem rodapé.
- Não publique o código da porta nem dados de hóspedes: isso vai pelo chat da plataforma. O número da vaga aparece a pedido da Laila (27/12/2026).
- Wi-Fi: a rede e a senha aparecem no site a pedido da Laila (26/12/2026). Para tirar, apague a linha `wifi` no começo de `js/conteudo.js`. Os PDFs não trazem a senha.
- Foto nova: inclua a largura e a altura em `js/medidas.js`.
- O guia é o mesmo para todos os hóspedes e não precisa mudar a cada reserva.

Fotos do Studio e do prédio: acervo da hospedagem. Fotos de Brasília: Unsplash, com créditos na página. Ícones: Lucide (ISC). Fontes: Mona Sans e Italiana (OFL).

## Ao publicar uma mudança

Troque o `?v=` dos cinco arquivos no `index.html` (por exemplo, `?v=20261228a`). Assim o celular baixa tudo novo e não mistura versões.
