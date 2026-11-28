/* Modelos de contrato. Sintaxe do corpo:
   "# Título" abre uma cláusula numerada automaticamente.
   Linhas comuns viram parágrafos. {{campo}} puxa o valor do formulário.
   {{PA}} / {{PB}} = nome do papel de cada parte; {{A.nome}} / {{B.nome}} = nome da parte. */
window.MODELOS = [
{id:'audiovisual',cat:'Serviços e audiovisual',nome:'Filmagem e Edição de Vídeo',papeis:['CONTRATANTE','CONTRATADO(A)'],eu:1,tituloServico:true,basico:{servico:'Filmagem e Edição de Vídeo',executado:'captação audiovisual (filmagem) e edição de vídeo'},
opcPadrao:['alim','desloc','horaextra'],
campos:[
{k:'finalidade',l:'Para que é o vídeo',t:'area',d:'a produção de peça publicitária destinada à veiculação na rede social Instagram do(a) CONTRATANTE'},
{k:'descgrav',l:'Como será a gravação',t:'area',d:'A gravação será realizada no estabelecimento do(a) CONTRATANTE, registrando o processo completo do serviço oferecido'},
{k:'data',l:'Data da gravação/evento',t:'data'},
{k:'hora',l:'Horário de início',d:'08h00'},
{k:'local',l:'Endereço onde será feito o serviço',t:'area',d:''},
{k:'entrega',l:'O que será entregue',t:'area',d:'tanto os arquivos captados separadamente quanto o material audiovisual final devidamente editado e concluído, ambos disponibilizados via Google Drive em formato digital adequado para publicação nas redes sociais'},
{k:'obriga',l:'O que o contratante deve providenciar',t:'area',d:'disponibilizar o espaço físico, os profissionais envolvidos, os modelos/clientes e a iluminação adequada'},
{k:'prazoaj',l:'Prazo para pedir ajustes (horas)',t:'num',d:'48'},
{k:'rev',l:'Rodadas de revisão grátis',t:'num',d:'02 (duas)'},
{k:'valor',l:'Valor total',t:'moeda'},
{k:'sinal',l:'Sinal antecipado (%)',t:'num',d:'50'},
{k:'forma',l:'Forma de pagamento',d:'PIX'},
{k:'dcanc',l:'Cancelamento sem multa até (dias antes)',t:'num',d:'3 (três)'},
{k:'mcanc',l:'Multa por cancelamento (%)',t:'num',d:'20'}],
corpo:`# DO OBJETO E ESCOPO DOS SERVIÇOS
O presente contrato tem como objeto a prestação de serviços de {{executado}} pelo(a) {{PB}} para {{finalidade}}.
{{descgrav}}, no dia {{data}}, com início previsto para as {{hora}} e duração estimada de {{horas}} horas de serviço.
O local de execução dos serviços será: {{local}}.
Como entrega final, o(a) {{PB}} compromete-se a enviar {{entrega}}.
# DAS OBRIGAÇÕES DAS PARTES E CONDIÇÕES DE GRAVAÇÃO
O(A) {{PA}} compromete-se a {{obriga}} no horário agendado ({{hora}}), garantindo que não haja atrasos que comprometam o cronograma de captação.
O(A) {{PB}} atuará com equipamentos próprios de captação e edição, comprometendo-se a entregar o material dentro do padrão técnico e estético acordado entre as partes.
Eventuais solicitações de ajustes pontuais na edição (alterações de cortes, textos ou trilha) deverão ser comunicadas pelo(a) {{PA}} em até {{prazoaj}} horas após o envio da primeira versão, limitando-se a até {{rev}} rodadas de revisão sem custo adicional.
# DA AUTORIZAÇÃO DE USO DE IMAGEM, SOM E DIREITOS AUTORAIS
O(A) {{PA}} declara e garante que possui plena autorização formal e gratuita de todas as pessoas, profissionais, clientes ou modelos que aparecerem nas gravações, autorizando a captação, fixação e veiculação de suas imagens, som e voz.
A autorização abrange o uso do material produzido para fins comerciais, promocionais e publicitários nas redes sociais e demais plataformas digitais do(a) {{PA}}, isentando o(a) {{PB}} de qualquer reclamação de terceiros relacionada a direitos de imagem.
O(A) {{PB}} reserva-se o direito de utilizar trechos ou a versão final do material em seu portfólio profissional e redes sociais próprias, exclusivamente para fins de divulgação de seu trabalho audiovisual, salvo manifestação expressa em contrário.
# DOS VALORES E FORMA DE PAGAMENTO
Pela prestação total dos serviços descritos neste instrumento, o(a) {{PA}} pagará ao(à) {{PB}} o valor total de {{valor}}, via {{forma}}, conforme a tabela abaixo:
{{tabela}}
# DA RESCISÃO E DO REAGENDAMENTO
O cancelamento injustificado por qualquer uma das partes com menos de {{dcanc}} dias de antecedência da data agendada sujeitará a parte infratora à multa rescisória de {{mcanc}}% sobre o valor total do contrato, sem prejuízo da retenção do sinal em caso de desistência do(a) {{PA}} sem aviso prévio hábil.
Caso haja necessidade de reagendamento por motivo de força maior, a nova data deverá ser definida em comum acordo, conforme a disponibilidade de agenda do(a) {{PB}}.`},
{id:'aovivo',cat:'Serviços e audiovisual',nome:'Transmissão ao Vivo',papeis:['CONTRATANTE','CONTRATADO(A)'],eu:1,tituloServico:true,basico:{servico:'Transmissão ao Vivo',executado:'transmissão ao vivo (live), com captação, corte de câmeras e operação da transmissão'},
opcPadrao:['alim','desloc','horaextra','equip'],
campos:[
{k:'evento',l:'Evento que será transmitido',d:''},
{k:'plataformas',l:'Onde será transmitido',d:'Instagram e YouTube do(a) CONTRATANTE'},
{k:'data',l:'Data do evento',t:'data'},
{k:'hora',l:'Horário de início da transmissão',d:'19h00'},
{k:'chegada',l:'Chegada da equipe para montagem',d:'com 2 (duas) horas de antecedência'},
{k:'local',l:'Endereço do evento',t:'area',d:''},
{k:'cameras',l:'Estrutura da transmissão',t:'area',d:'2 (duas) câmeras, mesa de corte, captação de áudio e inserção de vinhetas e letreiros'},
{k:'internet',l:'Internet',t:'sel',o:['O(A) CONTRATANTE fornecerá internet cabeada exclusiva para a transmissão, com velocidade mínima de 20 Mbps de upload.','A internet (roteador 4G/5G) será fornecida pelo(a) CONTRATADO(A), já incluída no valor.']},
{k:'gravacao',l:'Entrega da gravação',d:'a gravação integral da transmissão, via Google Drive, em até 3 (três) dias úteis'},
{k:'valor',l:'Valor total',t:'moeda'},
{k:'sinal',l:'Sinal antecipado (%)',t:'num',d:'50'},
{k:'forma',l:'Forma de pagamento',d:'PIX'},
{k:'dcanc',l:'Cancelamento sem multa até (dias antes)',t:'num',d:'5 (cinco)'},
{k:'mcanc',l:'Multa por cancelamento (%)',t:'num',d:'30'}],
corpo:`# DO OBJETO
O presente contrato tem como objeto a prestação de serviços de {{executado}} pelo(a) {{PB}} para a transmissão ao vivo do evento {{evento}}, em {{plataformas}}.
O evento ocorrerá no dia {{data}}, com início da transmissão previsto para as {{hora}} e duração estimada de {{horas}} horas, no endereço: {{local}}.
A equipe do(a) {{PB}} chegará ao local {{chegada}}, para montagem e testes.
# DA ESTRUTURA E DA INTERNET
A transmissão contará com a seguinte estrutura: {{cameras}}.
{{internet}}
O(A) {{PB}} não se responsabiliza por interrupções causadas por queda de energia, falha da internet fornecida por terceiros, instabilidade das plataformas ou bloqueios por direitos autorais de músicas executadas no evento.
# DAS OBRIGAÇÕES DO(A) {{PA}}
Garantir acesso ao local, ponto de energia estável próximo à estrutura, espaço seguro para os equipamentos e as senhas ou acessos de transmissão das contas, com antecedência mínima de 24 (vinte e quatro) horas.
O(A) {{PA}} declara possuir autorização de uso de imagem e voz das pessoas que participarão do evento e dos direitos das músicas executadas.
# DA ENTREGA DA GRAVAÇÃO
O(A) {{PB}} entregará {{gravacao}}. O(A) {{PB}} poderá usar trechos do material em seu portfólio, salvo manifestação expressa em contrário.
# DOS VALORES E FORMA DE PAGAMENTO
Pela prestação dos serviços, o(a) {{PA}} pagará ao(à) {{PB}} o valor total de {{valor}}, via {{forma}}, conforme a tabela abaixo:
{{tabela}}
# DA RESCISÃO E DO REAGENDAMENTO
O cancelamento injustificado com menos de {{dcanc}} dias de antecedência sujeitará a parte infratora à multa de {{mcanc}}% sobre o valor total, sem prejuízo da retenção do sinal em caso de desistência do(a) {{PA}}.
Em caso de força maior, o evento poderá ser reagendado em comum acordo, conforme a disponibilidade de agenda do(a) {{PB}}.`},

{id:'fotografia',cat:'Serviços e audiovisual',nome:'Fotografia',papeis:['CONTRATANTE','CONTRATADO(A)'],eu:1,tituloServico:true,basico:{servico:'Fotografia',executado:'captação e tratamento de fotografias'},
opcPadrao:['alim','desloc','horaextra'],
campos:[
{k:'tipofoto',l:'Tipo de ensaio/cobertura',d:'cobertura fotográfica de evento'},
{k:'data',l:'Data',t:'data'},
{k:'hora',l:'Horário de início',d:'19h00'},
{k:'local',l:'Endereço',t:'area',d:''},
{k:'qtdfotos',l:'Quantidade de fotos entregues',d:'no mínimo 150 (cento e cinquenta) fotos tratadas'},
{k:'prazoent',l:'Prazo de entrega',d:'até 15 (quinze) dias após o serviço'},
{k:'meio',l:'Como será entregue',d:'galeria on-line ou Google Drive, em alta resolução'},
{k:'brutos',l:'Fotos sem tratamento',t:'sel',o:['As fotos sem tratamento (brutas) não fazem parte da entrega.','As fotos sem tratamento (brutas) também serão entregues.']},
{k:'valor',l:'Valor total',t:'moeda'},
{k:'sinal',l:'Sinal antecipado (%)',t:'num',d:'50'},
{k:'forma',l:'Forma de pagamento',d:'PIX'},
{k:'dcanc',l:'Cancelamento sem multa até (dias antes)',t:'num',d:'3 (três)'},
{k:'mcanc',l:'Multa por cancelamento (%)',t:'num',d:'20'}],
corpo:`# DO OBJETO
O presente contrato tem como objeto a prestação de serviços de {{executado}} pelo(a) {{PB}}, na modalidade de {{tipofoto}}.
O serviço será realizado no dia {{data}}, com início previsto para as {{hora}} e duração de {{horas}} horas, no endereço: {{local}}.
# DA ENTREGA
O(A) {{PB}} entregará {{qtdfotos}}, selecionadas e editadas conforme seu estilo profissional, {{prazoent}}, por meio de {{meio}}.
{{brutos}}
Cabe ao(à) {{PA}} baixar e guardar os arquivos, que ficarão disponíveis por 30 (trinta) dias após o envio.
# DAS OBRIGAÇÕES DAS PARTES
O(A) {{PA}} garantirá o acesso do(a) {{PB}} ao local e informará com antecedência os momentos e pessoas que deseja ver registrados. O(A) {{PB}} atuará com equipamentos próprios e não se responsabiliza por registros impedidos por falta de acesso, de luz ou por condições alheias à sua vontade.
# DO USO DE IMAGEM E DIREITOS AUTORAIS
O(A) {{PA}} declara possuir autorização das pessoas fotografadas para captação e uso de suas imagens. As fotos poderão ser usadas pelo(a) {{PA}} para fins pessoais e de divulgação, mantidos os direitos autorais do(a) {{PB}}, que poderá usá-las em seu portfólio, salvo manifestação expressa em contrário.
# DOS VALORES E FORMA DE PAGAMENTO
Pela prestação dos serviços, o(a) {{PA}} pagará ao(à) {{PB}} o valor total de {{valor}}, via {{forma}}, conforme a tabela abaixo:
{{tabela}}
# DA RESCISÃO E DO REAGENDAMENTO
O cancelamento injustificado com menos de {{dcanc}} dias de antecedência sujeitará a parte infratora à multa de {{mcanc}}% sobre o valor total, sem prejuízo da retenção do sinal em caso de desistência do(a) {{PA}}.
Em caso de força maior, a nova data será definida em comum acordo, conforme a disponibilidade de agenda do(a) {{PB}}.`},

{id:'servicos',cat:'Serviços e audiovisual',nome:'Prestação de Serviços',papeis:['CONTRATANTE','CONTRATADO(A)'],eu:1,
campos:[
{k:'objeto',l:'Serviço a ser prestado',t:'area',d:'prestação de serviços de produção de conteúdo e edição de vídeos para redes sociais'},
{k:'inicio',l:'Início',t:'data'},
{k:'prazo',l:'Prazo de vigência',d:'12 (doze) meses'},
{k:'valor',l:'Valor',t:'moeda'},
{k:'period',l:'Forma de cobrança',t:'sel',o:['por mês','pelo serviço completo','por entrega realizada']},
{k:'pagamento',l:'Como e quando paga',d:'via PIX, até o dia 10 (dez) de cada mês'},
{k:'aviso',l:'Aviso prévio para cancelar (dias)',t:'num',d:'30'},
{k:'multa',l:'Multa por descumprimento (%)',t:'num',d:'10'}],
corpo:`# DO OBJETO
O presente contrato tem por objeto a {{objeto}}, a ser executada pelo(a) {{PB}} em favor do(a) {{PA}}, nos termos aqui estabelecidos.
# DO PRAZO
O presente contrato vigorará pelo prazo de {{prazo}}, com início em {{inicio}}, podendo ser renovado por acordo entre as partes.
# DO VALOR E DA FORMA DE PAGAMENTO
Pelos serviços prestados, o(a) {{PA}} pagará ao(à) {{PB}} o valor de {{valor}} {{period}}, {{pagamento}}.
O atraso no pagamento sujeitará o(a) {{PA}} à multa de 2% (dois por cento) sobre o valor devido, acrescida de juros de mora de 1% (um por cento) ao mês e correção monetária.
# DAS OBRIGAÇÕES DO(A) {{PB}}
Executar os serviços com zelo, qualidade técnica e dentro dos prazos combinados; manter o(a) {{PA}} informado(a) sobre o andamento dos trabalhos; e guardar sigilo sobre as informações a que tiver acesso.
# DAS OBRIGAÇÕES DO(A) {{PA}}
Fornecer as informações, materiais e acessos necessários à execução dos serviços; aprovar ou solicitar ajustes nos prazos combinados; e efetuar os pagamentos nas datas acordadas.
# DA AUSÊNCIA DE VÍNCULO EMPREGATÍCIO
O presente contrato não gera vínculo empregatício entre as partes, sendo o(a) {{PB}} responsável pela organização do seu próprio trabalho e pelos tributos incidentes sobre sua atividade.
# DA RESCISÃO
Qualquer das partes poderá rescindir este contrato mediante aviso prévio por escrito de {{aviso}} dias, sem ônus, ficando quitados os serviços já prestados até a data do encerramento.
O descumprimento de qualquer cláusula permitirá à parte prejudicada rescindir imediatamente o contrato, com aplicação de multa de {{multa}}% sobre o valor total do contrato.`},

{id:'social',cat:'Serviços e audiovisual',nome:'Gestão de Redes Sociais (Social Media)',papeis:['CONTRATANTE','CONTRATADO(A)'],eu:1,
campos:[
{k:'redes',l:'Redes sociais',d:'Instagram e Facebook'},
{k:'entregas',l:'Entregas por mês',t:'area',d:'12 (doze) publicações no feed, 20 (vinte) stories e 4 (quatro) vídeos curtos (Reels)'},
{k:'extras',l:'Inclui também',t:'area',d:'planejamento do calendário editorial, criação de legendas, resposta a comentários em horário comercial e relatório mensal de desempenho'},
{k:'aprov',l:'Prazo para aprovar conteúdos (dias úteis)',t:'num',d:'2'},
{k:'anuncios',l:'Anúncios pagos',t:'sel',o:['O valor investido em anúncios pagos (tráfego) não está incluso e será pago pelo(a) CONTRATANTE diretamente às plataformas.','A gestão de anúncios pagos não faz parte deste contrato.','A gestão de anúncios pagos está inclusa, sendo o valor investido pago pelo(a) CONTRATANTE diretamente às plataformas.']},
{k:'valor',l:'Valor mensal',t:'moeda'},
{k:'venc',l:'Vencimento',d:'todo dia 5 (cinco) de cada mês, via PIX'},
{k:'inicio',l:'Início',t:'data'},
{k:'prazo',l:'Vigência',d:'6 (seis) meses'},
{k:'aviso',l:'Aviso prévio para cancelar (dias)',t:'num',d:'30'}],
corpo:`# DO OBJETO
O presente contrato tem por objeto a prestação de serviços de gestão de redes sociais ({{redes}}) do(a) {{PA}} pelo(a) {{PB}}.
# DAS ENTREGAS
O(A) {{PB}} se compromete a entregar mensalmente: {{entregas}}.
Estão incluídos ainda: {{extras}}.
Demandas além das previstas nesta cláusula serão orçadas e cobradas à parte, mediante aprovação prévia.
# DA APROVAÇÃO DOS CONTEÚDOS
Os conteúdos serão enviados para aprovação do(a) {{PA}}, que terá {{aprov}} dias úteis para aprovar ou pedir ajustes. Sem resposta nesse prazo, o conteúdo poderá ser considerado aprovado para manter o calendário de publicações.
# DOS MATERIAIS E ACESSOS
O(A) {{PA}} fornecerá os acessos às contas, logotipos, fotos e informações necessárias, sendo responsável pela veracidade e pelos direitos de uso dos materiais que fornecer. O(A) {{PB}} manterá sigilo sobre senhas e dados recebidos, que serão usados exclusivamente para este contrato.
# DOS ANÚNCIOS
{{anuncios}}
O(A) {{PB}} não garante número de seguidores, alcance ou vendas, comprometendo-se com a qualidade e regularidade do trabalho.
# DO VALOR
Pelos serviços, o(a) {{PA}} pagará ao(à) {{PB}} o valor mensal de {{valor}}, com vencimento {{venc}}. O atraso superior a 10 (dez) dias autoriza a suspensão dos serviços até a regularização, além de multa de 2% (dois por cento) e juros de 1% (um por cento) ao mês.
# DO PRAZO
Este contrato vigorará por {{prazo}}, a partir de {{inicio}}, renovando-se automaticamente por iguais períodos caso nenhuma das partes se manifeste em contrário.
# DOS DIREITOS SOBRE AS CRIAÇÕES
Após o pagamento, as artes e vídeos produzidos poderão ser usados livremente pelo(a) {{PA}}. O(A) {{PB}} poderá exibir os trabalhos em seu portfólio, salvo pedido expresso em contrário.
# DA RESCISÃO
Qualquer das partes poderá encerrar este contrato com aviso prévio por escrito de {{aviso}} dias, sendo devidos os valores proporcionais aos serviços prestados até o encerramento.`},

{id:'video',cat:'Serviços e audiovisual',nome:'Produção e Edição de Vídeo',papeis:['CONTRATANTE','CONTRATADO(A)'],eu:1,
campos:[
{k:'desc',l:'Descrição do trabalho',t:'area',d:'edição de vídeos verticais para redes sociais (Reels, TikTok e Shorts) a partir de material bruto fornecido pelo(a) CONTRATANTE, com cortes, legendas, trilha e efeitos'},
{k:'qtd',l:'Quantidade',d:'8 (oito) vídeos por mês'},
{k:'dur',l:'Duração de cada vídeo',d:'até 90 (noventa) segundos'},
{k:'formato',l:'Formato de entrega',d:'arquivo MP4, resolução 1080x1920'},
{k:'entrega',l:'Prazo de entrega',d:'até 3 (três) dias úteis após o recebimento do material bruto'},
{k:'rev',l:'Rodadas de ajustes incluídas',t:'num',d:'2'},
{k:'valor',l:'Valor',t:'moeda'},
{k:'pagamento',l:'Pagamento',d:'mensalmente, via PIX, até o dia 10 (dez) de cada mês'},
{k:'prazo',l:'Vigência',d:'6 (seis) meses'},
{k:'inicio',l:'Início',t:'data'}],
corpo:`# DO OBJETO
O presente contrato tem por objeto a {{desc}}, a serem executados pelo(a) {{PB}}.
# DAS ENTREGAS E PRAZOS
Serão entregues {{qtd}}, com duração de {{dur}}, no formato {{formato}}, {{entrega}}.
Atrasos causados pelo envio tardio de material, informações ou aprovações pelo(a) {{PA}} prorrogam automaticamente os prazos de entrega.
# DOS AJUSTES
Cada vídeo inclui {{rev}} rodadas de ajustes sem custo adicional. Ajustes além desse limite ou mudanças de roteiro após a aprovação serão cobrados à parte, mediante orçamento prévio.
# DO MATERIAL FORNECIDO
O(A) {{PA}} declara possuir os direitos e autorizações de uso das imagens, vozes, marcas e demais materiais que fornecer, assumindo integral responsabilidade por eles.
# DAS TRILHAS E RECURSOS
O(A) {{PB}} utilizará músicas, fontes e efeitos licenciados ou de uso livre, ou disponíveis nas próprias plataformas de publicação.
# DOS DIREITOS AUTORAIS
Após a quitação, ficam cedidos ao(à) {{PA}} os direitos de uso dos vídeos finais entregues, para divulgação em quaisquer meios. Os arquivos de projeto (timeline de edição) permanecem com o(a) {{PB}}, salvo acordo em contrário. O(A) {{PB}} poderá exibir os trabalhos em seu portfólio.
# DO VALOR E PAGAMENTO
O(A) {{PA}} pagará ao(à) {{PB}} o valor de {{valor}}, {{pagamento}}. O atraso implicará multa de 2% (dois por cento) e juros de 1% (um por cento) ao mês, podendo os serviços ser suspensos até a regularização.
# DO PRAZO E RESCISÃO
Este contrato vigora por {{prazo}}, a partir de {{inicio}}, podendo ser encerrado por qualquer das partes com aviso prévio de 30 (trinta) dias, pagando-se os serviços já realizados.`},

{id:'evento',cat:'Serviços e audiovisual',nome:'Cobertura de Evento (Foto e Vídeo)',papeis:['CONTRATANTE','CONTRATADO(A)'],eu:1,
campos:[
{k:'evento',l:'Evento',d:'evento de lançamento'},
{k:'dataev',l:'Data do evento',t:'data'},
{k:'local',l:'Local',d:''},
{k:'horario',l:'Horário de cobertura',d:'das 19h às 23h'},
{k:'entregas',l:'O que será entregue',t:'area',d:'200 (duzentas) fotos tratadas em alta resolução e 1 (um) vídeo resumo de até 3 (três) minutos'},
{k:'prazoent',l:'Prazo de entrega',d:'até 20 (vinte) dias após o evento'},
{k:'valor',l:'Valor total',t:'moeda'},
{k:'sinal',l:'Sinal na assinatura (%)',t:'num',d:'50'},
{k:'hextra',l:'Hora extra',t:'moeda'},
{k:'desloc',l:'Deslocamento',d:'incluso no valor'}],
corpo:`# DO OBJETO
O presente contrato tem por objeto a cobertura fotográfica e de vídeo do {{evento}}, a realizar-se em {{dataev}}, no local {{local}}, {{horario}}.
# DAS ENTREGAS
O(A) {{PB}} entregará {{entregas}}, {{prazoent}}, por meio digital (link de download).
# DO VALOR E PAGAMENTO
O valor total dos serviços é de {{valor}}, sendo {{sinal}}% pagos na assinatura deste contrato, a título de sinal e reserva da data, e o restante até a data do evento. Deslocamento: {{desloc}}.
A permanência além do horário contratado será cobrada à razão de {{hextra}} por hora ou fração.
# DO CANCELAMENTO E REMARCAÇÃO
Em caso de cancelamento pelo(a) {{PA}}, o sinal não será devolvido, por remunerar a reserva da data. Em caso de força maior que impeça qualquer das partes, o evento poderá ser remarcado em comum acordo, mantidos os valores pagos.
# DO USO DAS IMAGENS
As imagens destinam-se ao uso do(a) {{PA}}. O(A) {{PB}} poderá utilizar parte do material em seu portfólio e redes sociais, salvo pedido expresso em contrário.
# DAS CONDIÇÕES DE TRABALHO
O(A) {{PA}} garantirá o acesso do(a) {{PB}} ao local e às áreas necessárias à cobertura. O(A) {{PB}} não se responsabiliza por momentos não registrados em razão de impedimentos de acesso, falta de luz ou condições alheias à sua vontade.`},

{id:'imagem',cat:'Serviços e audiovisual',nome:'Autorização de Uso de Imagem e Voz',papeis:['CEDENTE','CESSIONÁRIO(A)'],eu:1,
campos:[
{k:'final',l:'Onde a imagem será usada',t:'area',d:'vídeos e fotografias de divulgação publicados em redes sociais, sites, aplicativos de mensagem e materiais impressos'},
{k:'prazouso',l:'Prazo de uso',d:'5 (cinco) anos'},
{k:'terr',l:'Território',d:'território nacional e internet'},
{k:'remun',l:'Remuneração',t:'sel',o:['A presente autorização é concedida a título gratuito, nada sendo devido ao(à) CEDENTE.','Pela autorização, o(a) CESSIONÁRIO(A) pagará ao(à) CEDENTE o valor de {{valor}}, em parcela única.']},
{k:'valor',l:'Valor (se for pago)',t:'moeda'}],
corpo:`# DO OBJETO
O(A) {{PA}} autoriza o(a) {{PB}} a captar, utilizar e divulgar sua imagem, nome e voz, em fotos e vídeos, para a seguinte finalidade: {{final}}.
# DO PRAZO E TERRITÓRIO
A autorização vale por {{prazouso}}, em {{terr}}. Materiais publicados durante esse prazo poderão permanecer nos arquivos e publicações já realizadas.
# DA REMUNERAÇÃO
{{remun}}
# DAS VEDAÇÕES
É vedado o uso da imagem de forma que atente contra a honra, a reputação ou a dignidade do(a) {{PA}}, ou para fins diversos dos aqui autorizados.
# DOS DADOS PESSOAIS
Os dados pessoais do(a) {{PA}} serão tratados apenas para as finalidades deste termo, conforme a Lei nº 13.709/2018 (LGPD), podendo o(a) {{PA}} solicitar informações sobre seu uso a qualquer momento.`},

{id:'publi',cat:'Serviços e audiovisual',nome:'Publicidade com Criador de Conteúdo',papeis:['ANUNCIANTE','CRIADOR(A) DE CONTEÚDO'],eu:1,
campos:[
{k:'marca',l:'Marca / produto divulgado',d:''},
{k:'entregas',l:'Entregas',t:'area',d:'1 (um) vídeo curto (Reels) e 3 (três) stories com link, no perfil do(a) CRIADOR(A) DE CONTEÚDO'},
{k:'datas',l:'Datas de publicação',d:'a combinar, dentro de 15 (quinze) dias após a assinatura'},
{k:'remun',l:'Forma de pagamento',t:'sel',o:['pagamento em dinheiro, no valor de {{valor}}, sendo 50% (cinquenta por cento) na assinatura e 50% (cinquenta por cento) após a publicação','permuta, mediante o fornecimento de {{permuta}}, sem pagamento em dinheiro','pagamento de {{valor}} após a publicação, acrescido da permuta de {{permuta}}']},
{k:'valor',l:'Valor',t:'moeda'},
{k:'permuta',l:'Produto ou serviço da permuta',d:''},
{k:'usodias',l:'Uso do conteúdo pelo anunciante',d:'90 (noventa) dias, em suas redes sociais orgânicas'},
{k:'exclus',l:'Exclusividade',t:'sel',o:['Não haverá exclusividade.','O(A) CRIADOR(A) DE CONTEÚDO não divulgará marcas concorrentes durante 30 (trinta) dias após a publicação.']}],
corpo:`# DO OBJETO
O presente contrato tem por objeto a criação e publicação de conteúdo publicitário sobre {{marca}} pelo(a) {{PB}}, em suas redes sociais.
# DAS ENTREGAS
Serão produzidas e publicadas as seguintes entregas: {{entregas}}. Datas: {{datas}}.
# DA APROVAÇÃO
O roteiro ou a prévia do conteúdo será enviado ao(à) {{PA}} para aprovação antes da publicação, respeitando-se o estilo e a linguagem do(a) {{PB}}.
# DA IDENTIFICAÇÃO PUBLICITÁRIA
Todo conteúdo será identificado como publicidade (por exemplo, #publi ou parceria paga), conforme as normas do CONAR e das plataformas.
# DA REMUNERAÇÃO
Pelos serviços, o(a) {{PB}} receberá {{remun}}.
# DO USO DO CONTEÚDO
O(A) {{PA}} poderá republicar o conteúdo por {{usodias}}. O uso em anúncios pagos ou por prazo maior depende de nova negociação.
# DA EXCLUSIVIDADE
{{exclus}}
# DA RESCISÃO
O descumprimento das entregas ou dos pagamentos permite à parte prejudicada rescindir o contrato, devolvendo-se valores recebidos por entregas não realizadas.`},

{id:'assessoria',cat:'Serviços e audiovisual',nome:'Assessoria de Comunicação',papeis:['CONTRATANTE','CONTRATADO(A)'],eu:1,
campos:[
{k:'servicos',l:'Serviços incluídos',t:'area',d:'produção de conteúdo para redes sociais, cobertura fotográfica e em vídeo de agendas, edição de vídeos, redação de textos e releases e atendimento à imprensa'},
{k:'carga',l:'Limite mensal',d:'cobertura de até 8 (oito) agendas por mês'},
{k:'valor',l:'Valor mensal',t:'moeda'},
{k:'venc',l:'Vencimento',d:'até o dia 5 (cinco) de cada mês'},
{k:'inicio',l:'Início',t:'data'},
{k:'prazo',l:'Vigência',d:'12 (doze) meses'}],
corpo:`# DO OBJETO
O presente contrato tem por objeto a prestação de serviços de assessoria de comunicação ao(à) {{PA}}, compreendendo: {{servicos}}.
# DOS LIMITES
Os serviços abrangem {{carga}}. Demandas excedentes serão orçadas à parte, mediante aprovação prévia.
# DA CONFORMIDADE
Os conteúdos serão aprovados pelo(a) {{PA}}, que responde pelas informações divulgadas. As partes observarão a legislação aplicável, inclusive a eleitoral, quando for o caso.
# DO VALOR
Pelos serviços, o(a) {{PA}} pagará ao(à) {{PB}} o valor mensal de {{valor}}, {{venc}}, sob pena de multa de 2% (dois por cento) e juros de 1% (um por cento) ao mês.
# DO PRAZO
O contrato vigora por {{prazo}}, a partir de {{inicio}}, podendo ser renovado por acordo entre as partes.
# DO SIGILO
O(A) {{PB}} manterá sigilo sobre informações estratégicas, agendas e dados a que tiver acesso, durante e após a vigência deste contrato.
# DA AUSÊNCIA DE VÍNCULO E RESCISÃO
Este contrato não gera vínculo empregatício. Qualquer parte poderá rescindi-lo mediante aviso prévio de 30 (trinta) dias, pagando-se os serviços já prestados.`},

{id:'locres',cat:'Imóveis e bens',nome:'Locação Residencial',papeis:['LOCADOR(A)','LOCATÁRIO(A)'],eu:0,
campos:[
{k:'imovel',l:'Imóvel (endereço e descrição)',t:'area',d:''},
{k:'prazo',l:'Prazo',d:'30 (trinta) meses'},
{k:'inicio',l:'Início',t:'data'},
{k:'aluguel',l:'Aluguel mensal',t:'moeda'},
{k:'venc',l:'Vencimento',d:'todo dia 10 (dez) de cada mês'},
{k:'reajuste',l:'Índice de reajuste',t:'sel',o:['IPCA/IBGE','IGP-M/FGV','INPC/IBGE']},
{k:'contas',l:'Contas pagas pelo(a) locatário(a)',d:'água, energia elétrica, gás, IPTU e taxa de condomínio'},
{k:'garantia',l:'Garantia',t:'sel',o:['caução em dinheiro no valor de {{caucao}}, a ser devolvida ao final da locação, corrigida, descontados eventuais débitos','fiança prestada por fiador(a) que assina este contrato como devedor(a) solidário(a), renunciando ao benefício de ordem','seguro-fiança contratado pelo(a) LOCATÁRIO(A) durante toda a locação','nenhuma garantia, podendo o(a) LOCADOR(A) exigir o aluguel antecipado conforme o art. 42 da Lei nº 8.245/1991']},
{k:'caucao',l:'Valor da caução (se houver)',t:'moeda'}],
corpo:`# DO OBJETO
O(A) {{PA}} dá em locação ao(à) {{PB}} o imóvel situado em {{imovel}}, destinado exclusivamente a fins residenciais.
# DO PRAZO
A locação vigorará por {{prazo}}, a partir de {{inicio}}, regendo-se pela Lei nº 8.245/1991.
# DO ALUGUEL
O aluguel mensal é de {{aluguel}}, com vencimento {{venc}}. O atraso implicará multa de 10% (dez por cento) sobre o valor devido, juros de 1% (um por cento) ao mês e correção monetária.
# DO REAJUSTE
O aluguel será reajustado a cada 12 (doze) meses pela variação do {{reajuste}}, ou outro índice que o substitua.
# DOS ENCARGOS
Ficam a cargo do(a) {{PB}} as despesas de {{contas}}, que deverão ser pagas em dia, com apresentação dos comprovantes quando solicitado.
# DA CONSERVAÇÃO E VISTORIA
O(A) {{PB}} declara receber o imóvel em bom estado, conforme vistoria, obrigando-se a devolvê-lo nas mesmas condições, ressalvado o desgaste natural do uso.
# DAS BENFEITORIAS E SUBLOCAÇÃO
Obras ou modificações dependem de autorização escrita do(a) {{PA}} e não geram direito a indenização, salvo acordo em contrário. É proibida a sublocação, cessão ou empréstimo do imóvel sem consentimento por escrito.
# DA GARANTIA
Em garantia das obrigações deste contrato, fica estabelecida {{garantia}}.
# DA DEVOLUÇÃO ANTECIPADA
Se o(a) {{PB}} devolver o imóvel antes do prazo, pagará multa equivalente a 3 (três) aluguéis, proporcional ao tempo restante do contrato, conforme o art. 4º da Lei nº 8.245/1991.`},

{id:'loccom',cat:'Imóveis e bens',nome:'Locação Comercial',papeis:['LOCADOR(A)','LOCATÁRIO(A)'],eu:0,
campos:[
{k:'imovel',l:'Imóvel (endereço e descrição)',t:'area',d:''},
{k:'atividade',l:'Atividade que será exercida',d:''},
{k:'prazo',l:'Prazo',d:'36 (trinta e seis) meses'},
{k:'inicio',l:'Início',t:'data'},
{k:'aluguel',l:'Aluguel mensal',t:'moeda'},
{k:'venc',l:'Vencimento',d:'todo dia 10 (dez) de cada mês'},
{k:'reajuste',l:'Índice de reajuste',t:'sel',o:['IPCA/IBGE','IGP-M/FGV','INPC/IBGE']},
{k:'carencia',l:'Carência',d:'não haverá carência'}],
corpo:`# DO OBJETO
O(A) {{PA}} dá em locação ao(à) {{PB}} o imóvel situado em {{imovel}}, destinado exclusivamente à atividade de {{atividade}}.
# DO PRAZO
A locação vigorará por {{prazo}}, a partir de {{inicio}}, regendo-se pela Lei nº 8.245/1991.
# DO ALUGUEL
O aluguel mensal é de {{aluguel}}, com vencimento {{venc}}. Quanto à carência: {{carencia}}. O atraso implicará multa de 10% (dez por cento), juros de 1% (um por cento) ao mês e correção monetária.
# DO REAJUSTE
O aluguel será reajustado anualmente pela variação do {{reajuste}}.
# DOS ENCARGOS E LICENÇAS
Correm por conta do(a) {{PB}} o IPTU, as contas de consumo, a taxa de condomínio e a obtenção de alvarás e licenças necessárias ao funcionamento de sua atividade, não respondendo o(a) {{PA}} por eventual indeferimento.
# DA CONSERVAÇÃO E ADAPTAÇÕES
O imóvel é entregue conforme vistoria. Adaptações dependem de autorização escrita do(a) {{PA}}; ao final, o imóvel será devolvido no estado em que foi recebido, salvo acordo em contrário.
# DA CESSÃO
É proibida a sublocação ou cessão do imóvel e do contrato sem autorização escrita do(a) {{PA}}.
# DA DEVOLUÇÃO ANTECIPADA
A devolução antes do prazo sujeitará o(a) {{PB}} à multa de 3 (três) aluguéis, proporcional ao tempo restante.`},

{id:'locequip',cat:'Imóveis e bens',nome:'Locação de Equipamentos',papeis:['LOCADOR(A)','LOCATÁRIO(A)'],eu:0,
campos:[
{k:'equip',l:'Equipamentos (marca, modelo, série)',t:'area',d:''},
{k:'reposicao',l:'Valor de reposição dos equipamentos',t:'moeda'},
{k:'periodo',l:'Período da locação',d:''},
{k:'valor',l:'Valor da locação',t:'moeda'},
{k:'pagamento',l:'Pagamento',d:'na retirada dos equipamentos, via PIX'},
{k:'diaria',l:'Diária por atraso na devolução',t:'moeda'}],
corpo:`# DO OBJETO
O(A) {{PA}} loca ao(à) {{PB}} os seguintes equipamentos: {{equip}}, testados e em perfeito funcionamento.
# DO PRAZO
A locação compreende o período de {{periodo}}.
# DO VALOR
Pela locação, o(a) {{PB}} pagará {{valor}}, {{pagamento}}.
# DA RESPONSABILIDADE
O(A) {{PB}} é responsável pela guarda e uso adequado dos equipamentos, respondendo por perda, roubo, furto ou dano, inclusive por terceiros, até o valor de reposição de {{reposicao}}.
# DA DEVOLUÇÃO
Os equipamentos serão devolvidos no prazo e nas condições em que foram recebidos. O atraso implicará cobrança de {{diaria}} por dia.
# DO USO
É vedado emprestar, sublocar ou levar os equipamentos para fora do local combinado sem autorização do(a) {{PA}}.`},

{id:'compravenda',cat:'Imóveis e bens',nome:'Compra e Venda de Bem Móvel',papeis:['VENDEDOR(A)','COMPRADOR(A)'],eu:0,
campos:[
{k:'bem',l:'Bem vendido (descrição completa)',t:'area',d:''},
{k:'estado',l:'Estado do bem',d:'usado, em perfeito funcionamento, no estado em que se encontra'},
{k:'valor',l:'Preço',t:'moeda'},
{k:'pagamento',l:'Forma de pagamento',d:'à vista, via PIX, na assinatura deste contrato'},
{k:'entrega',l:'Entrega',d:'na data da assinatura deste contrato'},
{k:'garantia',l:'Garantia',t:'sel',o:['O bem é vendido sem garantia, além das previstas em lei.','O(A) VENDEDOR(A) garante o funcionamento do bem por 90 (noventa) dias a partir da entrega.']}],
corpo:`# DO OBJETO
O(A) {{PA}}, legítimo(a) proprietário(a), vende ao(à) {{PB}} o seguinte bem: {{bem}}, {{estado}}.
# DO PREÇO
O preço certo e ajustado é de {{valor}}, pago {{pagamento}}.
# DA ENTREGA E PROPRIEDADE
A entrega ocorrerá {{entrega}}, transferindo-se nesse ato a posse e a propriedade do bem ao(à) {{PB}}, que passa a responder por ele.
# DAS DECLARAÇÕES
O(A) {{PA}} declara que o bem está livre de ônus, dívidas, penhoras ou restrições, responsabilizando-se por qualquer reivindicação de terceiros anterior à venda.
# DA GARANTIA
{{garantia}}
# DO DESCUMPRIMENTO
A parte que descumprir este contrato pagará à outra multa de 10% (dez por cento) sobre o preço, sem prejuízo de perdas e danos.`},

{id:'veiculo',cat:'Imóveis e bens',nome:'Compra e Venda de Veículo',papeis:['VENDEDOR(A)','COMPRADOR(A)'],eu:0,
campos:[
{k:'modelo',l:'Marca / modelo',d:''},
{k:'ano',l:'Ano de fabricação/modelo',d:''},
{k:'cor',l:'Cor',d:''},
{k:'placa',l:'Placa',d:''},
{k:'renavam',l:'Renavam',d:''},
{k:'chassi',l:'Chassi',d:''},
{k:'km',l:'Quilometragem',d:''},
{k:'valor',l:'Preço',t:'moeda'},
{k:'pagamento',l:'Forma de pagamento',d:'à vista, via transferência bancária, na assinatura deste contrato'},
{k:'dataent',l:'Data da entrega',t:'data'}],
corpo:`# DO OBJETO
O(A) {{PA}} vende ao(à) {{PB}} o veículo {{modelo}}, ano {{ano}}, cor {{cor}}, placa {{placa}}, Renavam {{renavam}}, chassi {{chassi}}, com {{km}} km rodados.
# DO PREÇO
O preço é de {{valor}}, pago {{pagamento}}.
# DA ENTREGA E DOCUMENTAÇÃO
O veículo será entregue em {{dataent}}, com o documento de transferência (ATPV-e) devidamente preenchido. O(A) {{PB}} providenciará a transferência junto ao DETRAN no prazo de 30 (trinta) dias, conforme o art. 123 do Código de Trânsito Brasileiro, e o(a) {{PA}} fará a comunicação de venda.
# DOS DÉBITOS E MULTAS
Impostos, multas e débitos com fatos geradores até a data da entrega são de responsabilidade do(a) {{PA}}; os posteriores, do(a) {{PB}}.
# DO ESTADO DO VEÍCULO
O(A) {{PB}} declara ter vistoriado o veículo e recebê-lo no estado em que se encontra. O(A) {{PA}} declara que o veículo está livre de ônus, alienação ou restrição judicial.
# DA RESPONSABILIDADE
A partir da entrega, o(a) {{PB}} responde civil e criminalmente pelo uso do veículo.`},

{id:'comodato',cat:'Imóveis e bens',nome:'Comodato (empréstimo gratuito)',papeis:['COMODANTE','COMODATÁRIO(A)'],eu:0,
campos:[
{k:'bem',l:'Bem emprestado',t:'area',d:''},
{k:'final',l:'Finalidade do uso',d:''},
{k:'prazo',l:'Prazo',d:'12 (doze) meses'},
{k:'inicio',l:'Início',t:'data'}],
corpo:`# DO OBJETO
O(A) {{PA}} empresta gratuitamente ao(à) {{PB}} o seguinte bem: {{bem}}, para uso exclusivo em {{final}}, nos termos dos arts. 579 a 585 do Código Civil.
# DO PRAZO
O comodato vigorará por {{prazo}}, a partir de {{inicio}}, devendo o bem ser devolvido ao final, no estado em que foi recebido.
# DAS OBRIGAÇÕES
O(A) {{PB}} conservará o bem como se seu fosse, arcando com as despesas de uso e manutenção, e não poderá emprestá-lo, alugá-lo ou cedê-lo a terceiros.
# DA DEVOLUÇÃO
O atraso na devolução sujeitará o(a) {{PB}} ao pagamento de aluguel arbitrado pelo(a) {{PA}} enquanto durar a mora, além de responder por danos ao bem.`},

{id:'parceria',cat:'Negócios',nome:'Parceria Comercial',papeis:['PARCEIRO(A) 1','PARCEIRO(A) 2'],eu:0,
campos:[
{k:'objeto',l:'Objetivo da parceria',t:'area',d:''},
{k:'respa',l:'Responsabilidades do(a) parceiro(a) 1',t:'area',d:''},
{k:'respb',l:'Responsabilidades do(a) parceiro(a) 2',t:'area',d:''},
{k:'divisao',l:'Divisão do resultado',d:'50% (cinquenta por cento) do resultado líquido para cada parte'},
{k:'contas',l:'Prestação de contas',d:'mensal, até o dia 10 (dez) do mês seguinte'},
{k:'prazo',l:'Prazo',d:'12 (doze) meses'}],
corpo:`# DO OBJETO
As partes firmam parceria com o objetivo de {{objeto}}.
# DAS RESPONSABILIDADES
Caberá ao(à) {{PA}}: {{respa}}.
Caberá ao(à) {{PB}}: {{respb}}.
# DO RESULTADO E DESPESAS
O resultado será dividido na proporção de {{divisao}}, após a dedução das despesas comprovadas e previamente aprovadas por ambas as partes. A prestação de contas será {{contas}}.
# DA INDEPENDÊNCIA DAS PARTES
Esta parceria não constitui sociedade, vínculo empregatício ou representação, respondendo cada parte por seus próprios tributos, funcionários e obrigações.
# DA CONFIDENCIALIDADE E MARCAS
As partes manterão sigilo sobre as informações trocadas e só usarão a marca da outra parte nos limites desta parceria.
# DO PRAZO E RESCISÃO
A parceria vigora por {{prazo}}, podendo ser encerrada por qualquer das partes com aviso de 30 (trinta) dias, apurando-se e dividindo-se os resultados até a data do encerramento.`},

{id:'nda',cat:'Negócios',nome:'Confidencialidade (NDA)',papeis:['PARTE REVELADORA','PARTE RECEBEDORA'],eu:0,
campos:[
{k:'final',l:'Finalidade (por que as informações serão compartilhadas)',t:'area',d:''},
{k:'prazo',l:'Prazo do sigilo',d:'5 (cinco) anos'},
{k:'multa',l:'Multa por quebra de sigilo',t:'moeda'}],
corpo:`# DO OBJETO
Este termo protege as informações confidenciais que a {{PA}} compartilhar com a {{PB}} para a seguinte finalidade: {{final}}.
# DAS INFORMAÇÕES CONFIDENCIAIS
São confidenciais todos os dados, projetos, roteiros, estratégias, listas de contatos, valores e materiais, em qualquer formato, revelados em razão da finalidade acima.
# DAS OBRIGAÇÕES
A {{PB}} se obriga a usar as informações apenas para a finalidade prevista, não divulgá-las a terceiros e limitar o acesso às pessoas que delas precisem, que também deverão guardar sigilo.
# DAS EXCEÇÕES
Não são confidenciais as informações já públicas, já conhecidas pela {{PB}} antes da revelação ou exigidas por ordem judicial, caso em que a {{PA}} será avisada imediatamente.
# DA DEVOLUÇÃO
Ao final da relação ou a pedido da {{PA}}, a {{PB}} devolverá ou apagará todos os materiais recebidos.
# DO PRAZO E DA MULTA
O sigilo vigora por {{prazo}} a partir da assinatura. A quebra de sigilo sujeitará a {{PB}} à multa de {{multa}}, sem prejuízo de indenização por perdas e danos.`},

{id:'mutuo',cat:'Negócios',nome:'Empréstimo de Dinheiro (Mútuo)',papeis:['MUTUANTE','MUTUÁRIO(A)'],eu:0,
campos:[
{k:'valor',l:'Valor emprestado',t:'moeda'},
{k:'entrega',l:'Como o dinheiro foi entregue',d:'via PIX, na data da assinatura deste contrato'},
{k:'parcelas',l:'Parcelamento',d:'10 (dez) parcelas mensais e iguais'},
{k:'primeira',l:'Vencimento da 1ª parcela',t:'data'},
{k:'juros',l:'Juros',t:'sel',o:['O empréstimo é feito sem cobrança de juros.','Sobre o valor incidirão juros de 1% (um por cento) ao mês.']}],
corpo:`# DO OBJETO
O(A) {{PA}} empresta ao(à) {{PB}} a quantia de {{valor}}, entregue {{entrega}}, servindo este contrato como recibo.
# DA DEVOLUÇÃO
O(A) {{PB}} devolverá o valor em {{parcelas}}, vencendo a primeira em {{primeira}} e as demais no mesmo dia dos meses seguintes.
# DOS JUROS
{{juros}}
# DO ATRASO
O atraso de qualquer parcela implicará multa de 2% (dois por cento) e juros de 1% (um por cento) ao mês. O atraso de 2 (duas) parcelas ou mais autoriza o(a) {{PA}} a cobrar de imediato todo o saldo devedor.
# DA QUITAÇÃO
Cada pagamento deverá ser comprovado por recibo ou comprovante de transferência.`},

{id:'distrato',cat:'Negócios',nome:'Distrato (encerrar contrato)',papeis:['PRIMEIRO(A) DISTRATANTE','SEGUNDO(A) DISTRATANTE'],eu:1,
campos:[
{k:'original',l:'Contrato que está sendo encerrado',d:'Contrato de Prestação de Serviços'},
{k:'dataorig',l:'Data de assinatura do contrato original',t:'data'},
{k:'fim',l:'Data do encerramento',t:'data'},
{k:'pend',l:'Pendências / acertos finais',t:'area',d:'nada mais sendo devido por qualquer das partes'}],
corpo:`# DO OBJETO
As partes resolvem, de comum acordo, encerrar o {{original}} firmado entre elas em {{dataorig}}, com efeitos a partir de {{fim}}.
# DOS ACERTOS
Quanto às obrigações do contrato encerrado, fica ajustado: {{pend}}.
# DA QUITAÇÃO
Cumprido o disposto acima, as partes dão uma à outra plena, geral e irrevogável quitação, para nada mais reclamarem a qualquer título relativo ao contrato encerrado.`},

{id:'recibo',cat:'Negócios',nome:'Recibo de Pagamento',papeis:['PAGADOR(A)','RECEBEDOR(A)'],eu:1,doc:true,
campos:[
{k:'valor',l:'Valor recebido',t:'moeda'},
{k:'ref',l:'Referente a',d:'prestação de serviços de edição de vídeos'},
{k:'forma',l:'Forma de pagamento',d:'PIX'}],
corpo:`Eu, {{B}}, declaro que recebi de {{A}}, a importância de {{valor}}, referente a {{ref}}, paga via {{forma}}.
Pelo que dou plena e geral quitação do valor acima.`},

{id:'branco',cat:'Negócios',nome:'Contrato Personalizado (em branco)',papeis:['CONTRATANTE','CONTRATADO(A)'],eu:1,livre:true,
campos:[
{k:'titulo',l:'Título do contrato',d:'Contrato de Prestação de Serviços'},
{k:'papelA',l:'Nome do papel da 1ª parte',d:'CONTRATANTE'},
{k:'papelB',l:'Nome do papel da 2ª parte',d:'CONTRATADO(A)'},
{k:'clausulas',l:'Cláusulas (comece cada cláusula com # Título)',t:'area',rows:10,d:'# DO OBJETO\nEscreva aqui o objeto.\n# DO VALOR\nEscreva aqui o valor e a forma de pagamento.'}],
corpo:`{{clausulas}}`}
];
