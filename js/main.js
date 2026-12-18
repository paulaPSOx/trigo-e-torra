(() => {
  'use strict';

  const $ = (seletor, contexto = document) => contexto.querySelector(seletor);
  const $$ = (seletor, contexto = document) => [...contexto.querySelectorAll(seletor)];
  const DIAS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];

  const formatarHora = hora => {
    const horas = Math.floor(hora);
    const minutos = Math.round((hora - horas) * 60);
    return minutos ? `${horas}h${String(minutos).padStart(2, '0')}` : `${horas}h`;
  };

  const moeda = valor => Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  function configurarIdentidade() {
    const tema = ['padaria', 'cafeteria', 'confeitaria'].includes(CONFIG.tema) ? CONFIG.tema : 'padaria';
    document.documentElement.dataset.tema = tema;
    const titulo = CONFIG.seo?.titulo || `${CONFIG.negocio.nome} | ${CONFIG.negocio.descricao}`;
    const descricao = CONFIG.seo?.descricao || CONFIG.negocio.descricao;
    document.title = titulo;
    const meta = (seletor, valor, atributo = 'content') => {
      const elemento = $(seletor);
      if (elemento && valor) elemento.setAttribute(atributo, valor);
    };
    meta('meta[name="description"]', descricao);
    meta('meta[property="og:title"]', titulo);
    meta('meta[property="og:description"]', descricao);
    meta('meta[name="twitter:title"]', titulo);
    meta('meta[name="twitter:description"]', descricao);
    const imagem = CONFIG.seo?.imagemCompartilhamento || CONFIG.imagemCompartilhamento;
    if (imagem) {
      const imagemAbsoluta = CONFIG.siteUrl && !/^https:\/\//i.test(imagem) ? new URL(imagem, `${CONFIG.siteUrl.replace(/\/$/, '')}/`).href : imagem;
      meta('meta[property="og:image"]', imagemAbsoluta);
      meta('meta[name="twitter:image"]', imagemAbsoluta);
    }
    if (CONFIG.siteUrl && /^https:\/\//i.test(CONFIG.siteUrl)) {
      let canonical = $('link[rel="canonical"]');
      if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.append(canonical); }
      canonical.href = CONFIG.siteUrl;
      meta('meta[property="og:url"]', CONFIG.siteUrl);
    }
    const autor = $('meta[name="author"]');
    if (autor) { if (CONFIG.seo?.autor) autor.content = CONFIG.seo.autor; else autor.remove(); }
    const aviso = $('#aviso-demonstracao');
    if (aviso) aviso.hidden = !CONFIG.demonstracao;
    $$('[data-business-description]').forEach(el => { el.textContent = CONFIG.negocio.descricao; });
    $$('[data-business-name]').forEach(el => { el.textContent = CONFIG.negocio.nome; });
    $$('[data-social]').forEach(link => {
      const url = CONFIG.negocio[link.dataset.social];
      if (url && /^https:\/\//i.test(url)) { link.href = url; link.hidden = false; }
      else link.hidden = true;
    });
    const logo = $('[data-business-logo]');
    if (logo) { logo.src = CONFIG.negocio.logo || './imagens/logo.svg'; logo.alt = CONFIG.negocio.nome; }
    const slogan = $('[data-business-slogan]');
    if (slogan) slogan.textContent = CONFIG.negocio.slogan || CONFIG.negocio.descricao;
    const tituloHistoria = $('#historia-titulo');
    if (tituloHistoria) tituloHistoria.textContent = CONFIG.negocio.historiaTitulo || `Conheça ${CONFIG.negocio.nome}`;
    const historia = $('#historia-texto');
    if (historia) {
      historia.replaceChildren();
      (CONFIG.negocio.historia || []).forEach(paragrafo => {
        const p = document.createElement('p'); p.textContent = paragrafo; historia.append(p);
      });
    }
    configurarDadosEstruturados();
  }

  function configurarDadosEstruturados() {
    if (CONFIG.demonstracao || !CONFIG.siteUrl || !CONFIG.negocio.endereco) return;
    const dados = {
      '@context': 'https://schema.org', '@type': CONFIG.negocio.tipo || 'LocalBusiness',
      name: CONFIG.negocio.nome, description: CONFIG.negocio.descricao,
      url: CONFIG.siteUrl, telephone: CONFIG.negocio.telefone,
      address: { '@type': 'PostalAddress', streetAddress: CONFIG.negocio.endereco, addressCountry: 'BR' }
    };
    dados.sameAs = [CONFIG.negocio.instagram, CONFIG.negocio.facebook].filter(url => /^https:\/\//i.test(url || ''));
    if (!dados.sameAs.length) delete dados.sameAs;
    if (CONFIG.negocio.telefone) dados.telephone = CONFIG.negocio.telefone;
    if (CONFIG.negocio.latitude && CONFIG.negocio.longitude) dados.geo = { '@type': 'GeoCoordinates', latitude: Number(CONFIG.negocio.latitude), longitude: Number(CONFIG.negocio.longitude) };
    if (CONFIG.negocio.email) dados.email = CONFIG.negocio.email;
    const diasSchema = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const horariosSchema = Object.entries(CONFIG.horarios).filter(([, horario]) => Array.isArray(horario)).map(([dia, horario]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: diasSchema[Number(dia)], opens: `${String(Math.floor(horario[0])).padStart(2, '0')}:${String(Math.round((horario[0] % 1) * 60)).padStart(2, '0')}`, closes: `${String(Math.floor(horario[1])).padStart(2, '0')}:${String(Math.round((horario[1] % 1) * 60)).padStart(2, '0')}` }));
    if (horariosSchema.length) dados.openingHoursSpecification = horariosSchema;
    const schema = document.createElement('script');
    schema.type = 'application/ld+json'; schema.textContent = JSON.stringify(dados);
    document.head.append(schema);
  }

  function renderizarFornadas() {
    const lista = $('#fornadas');
    if (!lista) return;
    lista.replaceChildren();
    (CONFIG.fornadas || []).forEach(fornada => {
      const item = document.createElement('li'); item.className = 'fornada';
      item.dataset.hora = fornada.hora;
      item.dataset.dias = (fornada.dias || []).join(',');
      const [hora, minuto] = fornada.hora.split(':');
      const time = document.createElement('time'); time.dateTime = fornada.hora;
      time.textContent = `${Number(hora)}h${minuto === '00' ? '' : minuto}`;
      const titulo = document.createElement('h3'); titulo.textContent = fornada.titulo;
      const descricao = document.createElement('p'); descricao.textContent = fornada.descricao || '';
      item.append(time, titulo, descricao); lista.append(item);
    });
  }

  function renderizarCardapio() {
    const abas = $('#abas-cardapio');
    const paineis = $('#paineis-cardapio');
    if (!abas || !paineis) return;
    abas.replaceChildren(); paineis.replaceChildren();
    CONFIG.categorias.forEach((categoria, indice) => {
      const aba = document.createElement('button');
      aba.className = 'aba'; aba.type = 'button'; aba.role = 'tab';
      aba.id = `aba-${categoria.id}`; aba.textContent = categoria.nome;
      aba.setAttribute('aria-controls', `painel-${categoria.id}`);
      aba.setAttribute('aria-selected', String(indice === 0)); aba.tabIndex = indice === 0 ? 0 : -1;
      abas.append(aba);
      const painel = document.createElement('div');
      painel.className = 'painel'; painel.role = 'tabpanel'; painel.id = `painel-${categoria.id}`;
      painel.setAttribute('aria-labelledby', aba.id); painel.tabIndex = 0; painel.hidden = indice !== 0;
      const lista = document.createElement('ul'); lista.className = 'itens';
      categoria.produtos.filter(produto => produto.disponivel !== false).forEach(produto => {
        const item = document.createElement('li');
        const topo = document.createElement('div'); topo.className = 'item-topo';
        const nome = document.createElement('h3'); nome.textContent = produto.nome;
        const preco = document.createElement('span'); preco.className = 'preco';
        preco.append(document.createTextNode(moeda(produto.preco)));
        if (produto.unidade) { const unidade = document.createElement('small'); unidade.textContent = ` ${produto.unidade}`; preco.append(unidade); }
        const descricao = document.createElement('p'); descricao.textContent = produto.descricao || '';
        topo.append(nome, preco); item.append(topo, descricao);
        if (produto.imagem) {
          const imagem = document.createElement('img'); imagem.src = produto.imagem; imagem.alt = produto.alt || produto.nome;
          imagem.loading = 'lazy'; imagem.className = 'produto-imagem'; item.prepend(imagem);
        }
        lista.append(item);
      });
      painel.append(lista); paineis.append(painel);
    });
  }

  function renderizarCombos() {
    const lista = $('#lista-combos');
    if (!lista) return;
    lista.replaceChildren();
    CONFIG.combos.filter(combo => combo.disponivel !== false).forEach(combo => {
      const item = document.createElement('li'); item.className = 'combo';
      const info = document.createElement('div'); info.className = 'combo-info';
      const nome = document.createElement('h3'); nome.textContent = combo.nome;
      const descricao = document.createElement('p'); descricao.textContent = combo.descricao;
      const horario = document.createElement('span'); horario.className = 'combo-hora'; horario.textContent = combo.horario || '';
      info.append(nome, descricao, horario);
      const preco = document.createElement('div'); preco.className = 'combo-preco';
      const valor = document.createElement('strong'); valor.textContent = moeda(combo.preco);
      const pedir = document.createElement('a'); pedir.href = '#encomendas'; pedir.className = 'btn btn-azul';
      pedir.dataset.wa = ''; pedir.dataset.msg = `Olá! Quero pedir o Combo ${combo.nome}.`; pedir.textContent = 'Pedir';
      preco.append(valor, pedir); item.append(info, preco); lista.append(item);
    });
    configurarWhatsApp();
  }

  function dataNoFuso() {
    const partes = new Intl.DateTimeFormat('en-CA', {
      timeZone: CONFIG.negocio.fuso,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    }).formatToParts(new Date());

    const valores = Object.fromEntries(partes.map(parte => [parte.type, parte.value]));
    const dias = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return {
      ano: Number(valores.year),
      mes: Number(valores.month),
      diaMes: Number(valores.day),
      diaSemana: dias.indexOf(valores.weekday),
      hora: Number(valores.hour) + Number(valores.minute) / 60,
      chave: `${valores.year}-${valores.month}-${valores.day}`
    };
  }

  function horarioDoDia(dia, chaveData) {
    if (Object.prototype.hasOwnProperty.call(CONFIG.excecoes, chaveData)) {
      return CONFIG.excecoes[chaveData];
    }
    return CONFIG.horarios[dia] ?? null;
  }

  function atualizarStatus() {
    const status = $('#status');
    const texto = $('#status-texto');
    if (!status || !texto) return;

    const agora = dataNoFuso();
    const horarioHoje = horarioDoDia(agora.diaSemana, agora.chave);
    let mensagem = 'Fechado hoje';

    if (horarioHoje && agora.hora >= horarioHoje[0] && agora.hora < horarioHoje[1]) {
      mensagem = `Aberto agora · fechamos às ${formatarHora(horarioHoje[1])}`;
      status.classList.add('aberto');
      status.classList.remove('fechado');
    } else {
      status.classList.add('fechado');
      status.classList.remove('aberto');

      if (horarioHoje && agora.hora < horarioHoje[0]) {
        mensagem = `Fechado agora · abrimos hoje às ${formatarHora(horarioHoje[0])}`;
      } else {
        for (let deslocamento = 1; deslocamento <= 7; deslocamento += 1) {
          const data = new Date(agora.ano, agora.mes - 1, agora.diaMes + deslocamento);
          const chave = [
            data.getFullYear(),
            String(data.getMonth() + 1).padStart(2, '0'),
            String(data.getDate()).padStart(2, '0')
          ].join('-');
          const dia = data.getDay();
          const proximoHorario = horarioDoDia(dia, chave);
          if (proximoHorario) {
            const quando = deslocamento === 1 ? 'amanhã' : DIAS[dia];
            mensagem = `Fechado agora · abrimos ${quando} às ${formatarHora(proximoHorario[0])}`;
            break;
          }
        }
      }
    }

    if (texto.textContent !== mensagem) texto.textContent = mensagem;
  }

  function atualizarFornadas() {
    const lista = $('#fornadas');
    if (!lista) return;

    const agora = dataNoFuso();
    const horarioHoje = horarioDoDia(agora.diaSemana, agora.chave);
    const itensHoje = $$('.fornada', lista).filter(item => {
      const dias = item.dataset.dias.split(',').map(Number);
      const horario = item.dataset.hora.split(':').map(Number);
      const horaDecimal = horario[0] + horario[1] / 60;
      const disponivel = dias.includes(agora.diaSemana) &&
        horarioHoje && horaDecimal >= horarioHoje[0] && horaDecimal < horarioHoje[1];
      item.hidden = !disponivel;
      item.classList.remove('passou', 'proxima', 'amanha');
      return disponivel;
    });

    const proxima = itensHoje.find(item => {
      const [hora, minuto] = item.dataset.hora.split(':').map(Number);
      return hora + minuto / 60 > agora.hora;
    });

    itensHoje.forEach(item => {
      const [hora, minuto] = item.dataset.hora.split(':').map(Number);
      if (hora + minuto / 60 <= agora.hora) item.classList.add('passou');
    });

    if (proxima) {
      proxima.classList.add('proxima');
      return;
    }

    // Depois da última fornada, destaca a primeira fornada do próximo dia aberto.
    for (let deslocamento = 1; deslocamento <= 7; deslocamento += 1) {
      const data = new Date(agora.ano, agora.mes - 1, agora.diaMes + deslocamento);
      const chave = formatarDataLocal(data);
      const horarioProximoDia = horarioDoDia(data.getDay(), chave);
      if (!horarioProximoDia) continue;

      const proximaFornada = $$('.fornada', lista).find(item => {
        const dias = item.dataset.dias.split(',').map(Number);
        const [hora, minuto] = item.dataset.hora.split(':').map(Number);
        const horaDecimal = hora + minuto / 60;
        return dias.includes(data.getDay()) &&
          horaDecimal >= horarioProximoDia[0] && horaDecimal < horarioProximoDia[1];
      });

      if (proximaFornada) {
        proximaFornada.hidden = false;
        proximaFornada.classList.add('proxima', 'amanha');
      }
      break;
    }
  }

  function configurarMenu() {
    const botao = $('.menu-btn');
    const menu = $('#menu');
    if (!botao || !menu) return;

    const alternar = aberto => {
      menu.classList.toggle('aberto', aberto);
      botao.setAttribute('aria-expanded', String(aberto));
    };

    botao.addEventListener('click', () => alternar(botao.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', evento => {
      if (evento.target.closest('a')) alternar(false);
    });
    document.addEventListener('keydown', evento => {
      if (evento.key === 'Escape') alternar(false);
    });
  }

  function configurarWhatsApp() {
    const numero = String(CONFIG.negocio.whatsapp || '').replace(/\D/g, '');
    $$('[data-wa]').forEach(link => {
      if (!numero) { link.hidden = true; return; }
      const mensagem = link.dataset.msg || 'Olá! Gostaria de mais informações.';
      link.href = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
      link.target = '_blank'; link.rel = 'noopener noreferrer'; link.hidden = false;
    });
  }

  function configurarAbas() {
    const abas = $$('.aba');
    if (!abas.length) return;

    function selecionar(aba, moverFoco = false) {
      abas.forEach(item => {
        const ativa = item === aba;
        item.setAttribute('aria-selected', String(ativa));
        item.tabIndex = ativa ? 0 : -1;
        const painel = document.getElementById(item.getAttribute('aria-controls'));
        if (painel) painel.hidden = !ativa;
      });
      if (moverFoco) aba.focus();
    }

    abas.forEach((aba, indice) => {
      aba.addEventListener('click', () => selecionar(aba));
      aba.addEventListener('keydown', evento => {
        const destinos = {
          ArrowRight: (indice + 1) % abas.length,
          ArrowLeft: (indice - 1 + abas.length) % abas.length,
          Home: 0,
          End: abas.length - 1
        };
        if (!(evento.key in destinos)) return;
        evento.preventDefault();
        selecionar(abas[destinos[evento.key]], true);
      });
    });
  }

  function formatarDataLocal(data) {
    return [
      data.getFullYear(),
      String(data.getMonth() + 1).padStart(2, '0'),
      String(data.getDate()).padStart(2, '0')
    ].join('-');
  }

  function proximaDataDisponivel(dataInicial, antecedencia) {
    const data = new Date(`${dataInicial}T12:00:00`);
    data.setDate(data.getDate() + antecedencia);

    // Procura o próximo dia de funcionamento; considera feriados/exceções.
    for (let tentativa = 0; tentativa < 370; tentativa += 1) {
      const chave = formatarDataLocal(data);
      if (horarioDoDia(data.getDay(), chave)) return chave;
      data.setDate(data.getDate() + 1);
    }
    return dataInicial;
  }

  function renderizarTiposEncomenda() {
    const campo = $('#f-produto');
    if (!campo) return;
    campo.replaceChildren();
    const placeholder = document.createElement('option');
    placeholder.value = ''; placeholder.textContent = 'Escolha uma opção'; campo.append(placeholder);
    (CONFIG.tiposEncomenda || []).forEach(tipo => {
      const opcao = document.createElement('option');
      opcao.value = tipo.nome; opcao.textContent = tipo.nome; campo.append(opcao);
    });
  }

  function configurarEncomendas() {
    const formulario = $('#form-encomenda');
    if (!formulario) return;

    const campoProduto = $('#f-produto');
    const campoData = $('#f-data');
    const campoNome = $('#f-nome');
    const erro = $('#form-erro');

    const atualizarDataMinima = () => {
      const hoje = dataNoFuso().chave;
      const tipo = (CONFIG.tiposEncomenda || []).find(item => item.nome === campoProduto.value);
      const antecedencia = tipo?.antecedenciaDias ?? 0;
      campoData.min = proximaDataDisponivel(hoje, antecedencia);
      if (campoData.value && campoData.value < campoData.min) campoData.value = '';
    };

    campoProduto.addEventListener('change', atualizarDataMinima);
    atualizarDataMinima();

    campoData.addEventListener('change', () => {
      if (!campoData.value) {
        campoData.setCustomValidity('');
        return;
      }
      const escolhida = new Date(`${campoData.value}T12:00:00`);
      const horario = horarioDoDia(escolhida.getDay(), campoData.value);
      campoData.setCustomValidity(
        horario ? '' : 'A cafeteria não funciona nesta data. Escolha outro dia.'
      );
    });

    formulario.addEventListener('submit', evento => {
      evento.preventDefault();
      erro.hidden = true;

      if (!formulario.reportValidity()) return;

      const dados = Object.fromEntries(new FormData(formulario));
      const dataEscolhida = new Date(`${dados.data}T12:00:00`);
      const dataFormatada = dataEscolhida.toLocaleDateString('pt-BR');
      const linhas = [
        `Olá! Gostaria de fazer uma encomenda na ${CONFIG.negocio.nome}:`,
        `Nome: ${dados.nome.trim()}`,
        `Produto: ${dados.produto}`,
        `Retirada: ${dataFormatada}`,
        dados.qtd ? `Quantidade de pessoas: ${dados.qtd}` : '',
        dados.obs.trim() ? `Detalhes: ${dados.obs.trim()}` : ''
      ].filter(Boolean);

      const numero = String(CONFIG.negocio.whatsapp || '').replace(/\D/g, '');
      if (!numero) { erro.hidden = false; erro.textContent = 'O WhatsApp ainda não foi configurado. Entre em contato diretamente com o estabelecimento.'; return; }
      const url = `https://wa.me/${numero}?text=${encodeURIComponent(linhas.join('\n'))}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }


  function configurarDadosDoNegocio() {
    const { endereco, telefone, mapaUrl } = CONFIG.negocio;
    const enderecoElemento = $('#endereco-texto');
    const linkMapa = $('#link-mapa');
    const mapa = $('#mapa-embed');
    if (enderecoElemento) enderecoElemento.textContent = endereco || 'Endereço a confirmar';
    const consultaMapa = encodeURIComponent(endereco || '');
    if (linkMapa) {
      if (endereco) { linkMapa.href = `https://www.google.com/maps/search/?api=1&query=${consultaMapa}`; linkMapa.hidden = false; }
      else linkMapa.hidden = true;
    }
    if (mapa) {
      const urlMapa = mapaUrl || (endereco ? `https://www.google.com/maps?q=${consultaMapa}&output=embed` : '');
      if (urlMapa && /^https:\/\//i.test(urlMapa)) { mapa.src = urlMapa; mapa.parentElement.hidden = false; }
      else mapa.parentElement.hidden = true;
    }
    const telefoneLink = $('#telefone-link');
    if (telefoneLink) {
      if (telefone) { telefoneLink.href = `tel:${telefone.replace(/[^\d+]/g, '')}`; telefoneLink.textContent = telefone; telefoneLink.hidden = false; }
      else telefoneLink.hidden = true;
    }
    const tabela = $('#horarios-tabela');
    if (!tabela) return;
    tabela.replaceChildren();
    DIAS.forEach((dia, indice) => {
      const linha = document.createElement('tr');
      const titulo = document.createElement('th'); const valor = document.createElement('td');
      titulo.scope = 'row'; titulo.textContent = dia.charAt(0).toUpperCase() + dia.slice(1);
      const horario = CONFIG.horarios[indice];
      valor.textContent = horario ? `${formatarHora(horario[0])} às ${formatarHora(horario[1])}` : 'Fechado';
      linha.append(titulo, valor); tabela.append(linha);
    });
  }

  function configurarAno() {
    const ano = $('#ano');
    if (ano) ano.textContent = new Date().getFullYear();
  }

  configurarIdentidade();
  renderizarFornadas();
  renderizarCardapio();
  renderizarCombos();
  renderizarTiposEncomenda();
  configurarDadosDoNegocio();
  configurarMenu();
  configurarWhatsApp();
  configurarAbas();
  configurarEncomendas();
  configurarAno();
  atualizarStatus();
  atualizarFornadas();

  // Atualiza apenas os componentes dependentes do relógio.
  window.setInterval(() => {
    atualizarStatus();
    atualizarFornadas();
  }, 60_000);
})();
