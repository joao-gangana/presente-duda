const dataConquista = new Date(2025, 6, 14, 0, 0, 0); // 14/07/2025
const dataNamoro = new Date(2026, 4, 3, 0, 0, 0);    // 03/05/2026 (mês 4 = maio)

// Arquivos dentro de utils/mp3/ e capas em utils/imagens/
const playlist = [
  {
    nome: "Amor",
    artista: "Emmanuel Cortes",
    capa: "utils/imagens/perfil.jpg",
    src: "utils/mp3/amor.mp3",
  },
  {
    nome: "Bebe e Vem Me Procurar",
    artista: "Turma do Pagode e Menos É Mais",
    capa: "utils/imagens/perfil.jpg",
    src: "utils/mp3/Bebe_e_Vem_Me_Procurar.mp3",
  },
  {
    nome: "Falando Segredo",
    artista: "Art Popular",
    capa: "utils/imagens/perfil.jpg",
    src: "utils/mp3/Falando_Segredo.mp3",
  },
  {
    nome: "Puxa Agarra e Beija (Ao Vivo)",
    artista: "Turma do Pagode",
    capa: "utils/imagens/perfil.jpg",
    src: "utils/mp3/Puxa_Agarra_e_Beija.mp3",
  },
  {
    nome: "Brinda Aê (Ao Vivo)",
    artista: "Grupo Menos É Mais",
    capa: "utils/imagens/perfil.jpg",
    src: "utils/mp3/Brinda_ae.mp3",
  },
];

// 21 fotos (utils/imagens/1.jpg a utils/imagens/21.jpg) e por último utils/imagens/banner.jpg
const fotosGaleria = [
  ...Array.from({ length: 21 }, (_, i) => {
    const numero = i + 1;
    return {
      src: `utils/imagens/${numero}.jpg`,
      alt: `Momento nosso ${numero}`,
      titulo: `Momento #${numero}`,
      texto: "Escreva aqui o que você pensou quando viu ou escolheu essa foto.",
      banner: false,
    };
  }),
  {
    src: "utils/imagens/banner.jpg",
    alt: "Banner especial",
    titulo: "Banner especial",
    texto: "Escreva aqui o que você pensou para esse banner especial.",
    banner: true,
  },
];

// 6 poemas traduzidos para a Duda
const poemas = [
  {
    titulo: "Poema 1 — O som da sua voz",
    verso:
      "Se a beleza tivesse voz,\nprovavelmente teria o seu som.\nEu costumava achar a lua bonita\naté ver o jeito que os seus olhos\nroubam a luz dela.\n\nEu costumava acreditar que poesia\nsó se escrevia em livros\naté o seu sorriso transformar\ncada momento comum em verso.\n\nDizem que a perfeição não existe.\nTalvez tenham razão,\nmas toda vez que você ri,\no mundo esquece os próprios defeitos.\n\nSe eu tivesse um único desejo,\nnão seria parar o tempo.\nSeria passar cada segundo dele\nolhando para você.",
  },
  {
    titulo: "Poema 2 — Como um cometa",
    verso:
      "Eu não te amei porque estava sozinho.\nLonge disso.\nEu estava em paz no meu próprio mundo,\nenvolto no conforto da solidão.\n\nMas aí você apareceu,\ncomo um cometa riscando o meu céu noturno.\nA sua presença foi mais do que uma faísca.\nFoi uma chama que iluminou\na minha existência inteira.",
  },
  {
    titulo: "Poema 3 — Muito antes do seu nome",
    verso:
      "Como eu poderia amar outra pessoa\nse sempre sonhei com você?\nJá conheci gente gentil, pessoas boas,\ngente que ficou.\n\nJá sentei de frente para olhares acolhedores\ne tentei sentir alguma coisa,\nmas toda vez o meu coração olhou além deles\ne foi procurar por você.\n\nPorque você nunca foi só alguém que eu conheci,\nvocê foi alguém com quem eu já sonhava.\nMuito antes de saber o seu nome.\n\nEntão me diz,\ncomo eu poderia amar outra pessoa\nse sempre sonhei com você?",
  },
  {
    titulo: "Poema 4 — Através dos meus olhos",
    verso:
      "Se você ao menos pudesse se ver\natravés dos meus olhos.\nTalvez assim entendesse por que eu admiro\na sua beleza tão em silêncio.\nPor que a sua presença rouba as minhas palavras\nenquanto enche o meu coração de coisas\nque ele anseia dizer.\n\nSe você pudesse se ver através dos meus olhos,\nentenderia por que eu acredito em Deus.\nPorque a sua existência parece intencional.\n\nFeita com propósito, tocada com cuidado,\nmoldada por uma mão que sabia exatamente\no que estava fazendo.\nVocê não é um acidente.\n\nVocê é a graça tornada visível,\num reflexo da paciência divina\ne de um desenho gentil.\nSe você ao menos pudesse se ver\natravés dos meus olhos.",
  },
  {
    titulo: "Poema 5 — Muito além de sorte",
    verso:
      "Em inglês, dizem \"eu tenho sorte de ter você\".\nMas na poesia, a gente diz que,\nentre todas as pessoas que este mundo criou,\ncom todos os caminhos que eu poderia ter seguido\ne todas as vidas que eu poderia ter vivido,\nalgum milagre impossível de sintonia\nfez a minha história cruzar com a sua.\n\nE se eu passar o resto da vida\nprocurando uma palavra maior que sorte,\nainda acho que não seria suficiente\npara explicar o que você é para mim.",
  },
  {
    titulo: "Poema 6 — Horas que vale guardar",
    verso:
      "Em inglês, a gente diz \"você é a minha pessoa favorita\".\nNa poesia, a gente diz que,\nentre todas as pessoas que eu poderia ter conhecido,\nvocê é aquela cuja presença\nfaz as horas comuns valerem a pena guardar.",
  },
];

// --- CONTADORES ---
const mostrarDiasHorasSegundos = {
  "timer-conquista": false,
  "timer-namoro": false,
};

function plural(valor, singular, pluralForma) {
  return `${valor} ${valor === 1 ? singular : pluralForma}`;
}

function formatarResumo(dataInicial) {
  const agora = new Date();
  if (agora <= dataInicial) {
    return "0 dias";
  }

  const diferencaMs = agora - dataInicial;
  const totalDias = Math.floor(diferencaMs / (1000 * 60 * 60 * 24));

  let anos = agora.getFullYear() - dataInicial.getFullYear();
  let meses = agora.getMonth() - dataInicial.getMonth();
  let dias = agora.getDate() - dataInicial.getDate();

  if (dias < 0) {
    meses -= 1;
    const ultimoDiaMesAnterior = new Date(
      agora.getFullYear(),
      agora.getMonth(),
      0
    ).getDate();
    dias += ultimoDiaMesAnterior;
  }
  if (meses < 0) {
    meses += 12;
    anos -= 1;
  }

  const totalMeses = anos * 12 + meses;

  if (anos >= 1) {
    if (meses > 0) {
      return `${plural(anos, "ano", "anos")} e ${plural(meses, "mês", "meses")}`;
    }
    return plural(anos, "ano", "anos");
  }

  if (totalMeses >= 1) {
    return plural(totalMeses, "mês", "meses");
  }

  return plural(totalDias, "dia", "dias");
}

function formatarDiasHorasSegundos(dataInicial) {
  const agora = new Date();
  const diferenca = Math.max(0, agora - dataInicial);

  const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diferenca / (1000 * 60)) % 60);
  const segundos = Math.floor((diferenca / 1000) % 60);

  return `${plural(dias, "dia", "dias")}, ${horas}h ${minutos}m ${segundos}s`;
}

function renderizarContador(id, prefixo, dataInicial) {
  const el = document.getElementById(id);
  const detalhado = Boolean(mostrarDiasHorasSegundos[id]);
  const textoTempo = detalhado
    ? formatarDiasHorasSegundos(dataInicial)
    : formatarResumo(dataInicial);

  el.innerHTML = `${prefixo}<br><strong>${textoTempo}</strong>`;
  el.setAttribute("aria-pressed", detalhado ? "true" : "false");
  el.classList.toggle("expandido", detalhado);
}

function atualizarContadores() {
  renderizarContador(
    "timer-conquista",
    "Conquistando seu coração há:",
    dataConquista
  );
  renderizarContador(
    "timer-namoro",
    "💍 Namorando oficialmente há:",
    dataNamoro
  );
}

function configurarCliquesContadores() {
  Object.keys(mostrarDiasHorasSegundos).forEach((id) => {
    const el = document.getElementById(id);
    el.addEventListener("click", () => {
      mostrarDiasHorasSegundos[id] = !mostrarDiasHorasSegundos[id];
      atualizarContadores();
    });
    el.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        mostrarDiasHorasSegundos[id] = !mostrarDiasHorasSegundos[id];
        atualizarContadores();
      }
    });
  });
}

// --- FOTO VINIL + JANELINHA FLUTUANTE DE MÚSICA (PASTA utils/mp3/) ---
const audioPlayer = document.getElementById("audio-player");
const btnVinilMusica = document.getElementById("btn-vinil-musica");
const fotoVinilImg = btnVinilMusica ? btnVinilMusica.querySelector(".avatar-whatsapp") : null;
const janelinhaMusica = document.getElementById("janelinha-musica");
const btnFecharJanelinha = document.getElementById("btn-fechar-janelinha");
const btnAleatorio = document.getElementById("btn-aleatorio");
const btnVoltar = document.getElementById("btn-voltar");
const btnPlayPause = document.getElementById("btn-play-pause");
const btnPular = document.getElementById("btn-pular");
const btnRepetir = document.getElementById("btn-repetir");
const indicadorRepetirEl = document.getElementById("indicador-repetir");
const faixaAtualEl = document.getElementById("faixa-atual");
const capaFaixaMiniEl = document.getElementById("capa-faixa-mini");
const barraProgressoEl = document.getElementById("barra-progresso");
const barraProgressoPreenchidaEl = document.getElementById(
  "barra-progresso-preenchida"
);
const tempoAtualEl = document.getElementById("tempo-atual");
const tempoTotalEl = document.getElementById("tempo-total");

let indiceMusica = 0;
let modoAleatorio = false;
// 0 = desligado, 1 = repetir playlist (ponto no centro), 2 = repetir só a música atual (1 no centro)
let modoRepetir = 0;
let arrastandoBarra = false;

// Giro contínuo via JS + alinhamento suave em 0deg quando pausa/termina
let anguloAtual = 0;
let ultimoFrameTempo = null;
let animacaoVinilId = null;
let voltandoAoZero = false;
const VELOCIDADE_GRAUS_POR_SEG = 52;

function aplicarAnguloVinil(graus) {
  anguloAtual = graus;
  if (fotoVinilImg) {
    fotoVinilImg.style.transform = `rotate(${anguloAtual}deg)`;
  }
}

function animarVinil(timestamp) {
  if (ultimoFrameTempo === null) {
    ultimoFrameTempo = timestamp;
  }
  const dt = (timestamp - ultimoFrameTempo) / 1000;
  ultimoFrameTempo = timestamp;

  if (!audioPlayer.paused && !audioPlayer.ended) {
    voltandoAoZero = false;
    aplicarAnguloVinil(anguloAtual + VELOCIDADE_GRAUS_POR_SEG * dt);
    animacaoVinilId = requestAnimationFrame(animarVinil);
    return;
  }

  if (voltandoAoZero) {
    const alvo = Math.ceil(anguloAtual / 360) * 360;
    const diferenca = alvo - anguloAtual;

    if (diferenca <= 0.6) {
      aplicarAnguloVinil(0);
      voltandoAoZero = false;
      animacaoVinilId = null;
      ultimoFrameTempo = null;
      return;
    }

    const passo = Math.max(diferenca * 0.14, 180 * dt);
    aplicarAnguloVinil(Math.min(alvo, anguloAtual + passo));
    animacaoVinilId = requestAnimationFrame(animarVinil);
    return;
  }

  animacaoVinilId = null;
  ultimoFrameTempo = null;
}

function iniciarGiroVinil() {
  voltandoAoZero = false;
  ultimoFrameTempo = null;
  if (!animacaoVinilId) {
    animacaoVinilId = requestAnimationFrame(animarVinil);
  }
}

function alinharVinilAoFim() {
  voltandoAoZero = true;
  ultimoFrameTempo = null;
  if (!animacaoVinilId) {
    animacaoVinilId = requestAnimationFrame(animarVinil);
  }
}

function formatarDuracao(segundos) {
  if (!Number.isFinite(segundos) || segundos < 0) return "0:00";
  const mins = Math.floor(segundos / 60);
  const segs = Math.floor(segundos % 60);
  return `${mins}:${segs < 10 ? "0" : ""}${segs}`;
}

function atualizarBarraProgresso() {
  const duracao = audioPlayer.duration;
  const atual = audioPlayer.currentTime;

  if (Number.isFinite(duracao) && duracao > 0) {
    const pct = Math.min(100, Math.max(0, (atual / duracao) * 100));
    barraProgressoPreenchidaEl.style.width = `${pct}%`;
    barraProgressoEl.setAttribute("aria-valuenow", Math.round(pct));
    tempoAtualEl.textContent = formatarDuracao(atual);
    tempoTotalEl.textContent = formatarDuracao(duracao);
  } else {
    barraProgressoPreenchidaEl.style.width = "0%";
    barraProgressoEl.setAttribute("aria-valuenow", 0);
    tempoAtualEl.textContent = "0:00";
    tempoTotalEl.textContent = "0:00";
  }
}

function buscarPorClienteX(clientX) {
  const rect = barraProgressoEl.getBoundingClientRect();
  if (!rect.width || !Number.isFinite(audioPlayer.duration) || audioPlayer.duration <= 0) {
    return;
  }
  const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  audioPlayer.currentTime = ratio * audioPlayer.duration;
  atualizarBarraProgresso();
}

function atualizarEstadoVisualMusica() {
  const tocando = !audioPlayer.paused;
  btnVinilMusica.classList.toggle("tocando", tocando);
  btnPlayPause.textContent = tocando ? "❚❚" : "▶";

  if (tocando) {
    iniciarGiroVinil();
  } else {
    alinharVinilAoFim();
  }

  btnAleatorio.classList.toggle("ativo", modoAleatorio);
  btnAleatorio.setAttribute("aria-pressed", modoAleatorio ? "true" : "false");

  btnRepetir.classList.toggle("ativo", modoRepetir > 0);
  btnRepetir.classList.toggle("modo-playlist", modoRepetir === 1);
  btnRepetir.classList.toggle("modo-um", modoRepetir === 2);
  btnRepetir.setAttribute("aria-pressed", modoRepetir > 0 ? "true" : "false");

  if (indicadorRepetirEl) {
    indicadorRepetirEl.textContent = modoRepetir === 2 ? "1" : "";
  }

  if (modoRepetir === 1) {
    btnRepetir.title = "Repetir: playlist";
  } else if (modoRepetir === 2) {
    btnRepetir.title = "Repetir: esta música";
  } else {
    btnRepetir.title = "Repetir: desligado";
  }
}

function carregarMusica(index, autoPlay = false) {
  if (!playlist.length) return;
  indiceMusica = ((index % playlist.length) + playlist.length) % playlist.length;
  const faixa = playlist[indiceMusica];

  faixaAtualEl.textContent = faixa.artista
    ? `${faixa.nome} – ${faixa.artista}`
    : faixa.nome;
  capaFaixaMiniEl.src = faixa.capa || "utils/imagens/perfil.jpg";
  capaFaixaMiniEl.alt = faixa.nome;

  audioPlayer.src = faixa.src;
  audioPlayer.load();
  atualizarBarraProgresso();

  if (autoPlay) {
    audioPlayer.play().catch(() => {});
  }
  atualizarEstadoVisualMusica();
}

function proximoIndiceMusica() {
  if (playlist.length <= 1) return 0;
  if (modoAleatorio) {
    let sortudo = indiceMusica;
    while (sortudo === indiceMusica) {
      sortudo = Math.floor(Math.random() * playlist.length);
    }
    return sortudo;
  }
  return (indiceMusica + 1) % playlist.length;
}

function alternarJanelinhaMusica() {
  const vaiAbrir = janelinhaMusica.hidden;
  janelinhaMusica.hidden = !vaiAbrir;
  btnVinilMusica.setAttribute("aria-expanded", vaiAbrir ? "true" : "false");

  if (vaiAbrir && audioPlayer.paused && audioPlayer.src) {
    audioPlayer.play().catch(() => {});
  }
  atualizarEstadoVisualMusica();
}

function fecharJanelinhaMusica() {
  janelinhaMusica.hidden = true;
  btnVinilMusica.setAttribute("aria-expanded", "false");
}

// Clique rápido abre/fecha a janelinha; clicar e segurar pausa a música
let timerSegurarVinil = null;
let segurouParaPausar = false;
const TEMPO_SEGURAR_MS = 450;

function limparTimerSegurarVinil() {
  if (timerSegurarVinil !== null) {
    clearTimeout(timerSegurarVinil);
    timerSegurarVinil = null;
  }
}

btnVinilMusica.addEventListener("pointerdown", (e) => {
  if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") {
    return;
  }
  segurouParaPausar = false;
  limparTimerSegurarVinil();

  timerSegurarVinil = setTimeout(() => {
    segurouParaPausar = true;
    if (!audioPlayer.paused) {
      audioPlayer.pause();
      atualizarEstadoVisualMusica();
    }
  }, TEMPO_SEGURAR_MS);
});

btnVinilMusica.addEventListener("pointerup", limparTimerSegurarVinil);
btnVinilMusica.addEventListener("pointercancel", limparTimerSegurarVinil);
btnVinilMusica.addEventListener("pointerleave", limparTimerSegurarVinil);

btnVinilMusica.addEventListener("click", (e) => {
  if (segurouParaPausar) {
    e.preventDefault();
    segurouParaPausar = false;
    return;
  }
  alternarJanelinhaMusica();
});

btnFecharJanelinha.addEventListener("click", fecharJanelinhaMusica);

btnAleatorio.addEventListener("click", () => {
  modoAleatorio = !modoAleatorio;
  atualizarEstadoVisualMusica();
});

btnRepetir.addEventListener("click", () => {
  modoRepetir = (modoRepetir + 1) % 3;
  atualizarEstadoVisualMusica();
});

btnPlayPause.addEventListener("click", async () => {
  if (audioPlayer.paused) {
    try {
      await audioPlayer.play();
    } catch (err) {}
  } else {
    audioPlayer.pause();
  }
  atualizarEstadoVisualMusica();
});

btnVoltar.addEventListener("click", () => {
  if (audioPlayer.currentTime > 3 || playlist.length <= 1) {
    audioPlayer.currentTime = 0;
    atualizarBarraProgresso();
    if (audioPlayer.paused) {
      audioPlayer.play().catch(() => {});
    }
    return;
  }
  carregarMusica(indiceMusica - 1, !audioPlayer.paused);
});

btnPular.addEventListener("click", () => {
  if (playlist.length <= 1) {
    audioPlayer.currentTime = 0;
    atualizarBarraProgresso();
    if (audioPlayer.paused) {
      audioPlayer.play().catch(() => {});
    }
    return;
  }
  carregarMusica(proximoIndiceMusica(), !audioPlayer.paused);
});

barraProgressoEl.addEventListener("pointerdown", (e) => {
  arrastandoBarra = true;
  barraProgressoEl.classList.add("arrastando-barra");
  barraProgressoEl.setPointerCapture(e.pointerId);
  buscarPorClienteX(e.clientX);
});

barraProgressoEl.addEventListener("pointermove", (e) => {
  if (!arrastandoBarra) return;
  buscarPorClienteX(e.clientX);
});

function encerrarArrastoBarra(e) {
  if (!arrastandoBarra) return;
  arrastandoBarra = false;
  barraProgressoEl.classList.remove("arrastando-barra");
  if (barraProgressoEl.hasPointerCapture(e.pointerId)) {
    barraProgressoEl.releasePointerCapture(e.pointerId);
  }
}

barraProgressoEl.addEventListener("pointerup", encerrarArrastoBarra);
barraProgressoEl.addEventListener("pointercancel", encerrarArrastoBarra);

audioPlayer.addEventListener("loadedmetadata", atualizarBarraProgresso);
audioPlayer.addEventListener("timeupdate", () => {
  if (!arrastandoBarra) {
    atualizarBarraProgresso();
  }
});
audioPlayer.addEventListener("play", atualizarEstadoVisualMusica);
audioPlayer.addEventListener("pause", atualizarEstadoVisualMusica);
audioPlayer.addEventListener("ended", () => {
  if (modoRepetir === 2) {
    audioPlayer.currentTime = 0;
    audioPlayer.play().catch(() => {});
    return;
  }
  if (
    playlist.length > 1 &&
    (modoAleatorio || modoRepetir === 1 || indiceMusica < playlist.length - 1)
  ) {
    carregarMusica(proximoIndiceMusica(), true);
  } else {
    audioPlayer.pause();
    atualizarEstadoVisualMusica();
    alinharVinilAoFim();
  }
});

carregarMusica(0, false);

// --- GALERIA SEM ESCRITA + BANNER POR ÚLTIMO + MODAL EM TELA QUASE CHEIA ---
const galeriaEl = document.getElementById("galeria");
const modalEl = document.getElementById("foto-modal");
const modalImgEl = document.getElementById("modal-imagem");
const modalTituloEl = document.getElementById("modal-titulo-foto");
const modalDescricaoEl = document.getElementById("modal-descricao-foto");
const btnFecharModal = document.getElementById("btn-fechar-modal");
const btnFotoAnterior = document.getElementById("btn-foto-anterior");
const btnFotoProxima = document.getElementById("btn-foto-proxima");

let indiceFotoAtual = 0;

function abrirModalFoto(index) {
  indiceFotoAtual = (index + fotosGaleria.length) % fotosGaleria.length;
  const item = fotosGaleria[indiceFotoAtual];
  modalImgEl.src = item.src;
  modalImgEl.alt = item.alt;
  modalTituloEl.textContent = item.titulo;
  modalDescricaoEl.textContent = item.texto;
  modalEl.hidden = false;
  document.body.classList.add("modal-aberto");
}

function fecharModalFoto() {
  modalEl.hidden = true;
  document.body.classList.remove("modal-aberto");
}

fotosGaleria.forEach((foto, idx) => {
  const card = document.createElement("button");
  card.type = "button";
  card.className = foto.banner ? "foto-card foto-card-banner" : "foto-card";
  card.setAttribute("aria-label", `Abrir foto: ${foto.titulo}`);

  const img = document.createElement("img");
  img.src = foto.src;
  img.alt = foto.alt;
  img.loading = "lazy";

  card.appendChild(img);
  card.addEventListener("click", () => abrirModalFoto(idx));
  galeriaEl.appendChild(card);
});

btnFecharModal.addEventListener("click", fecharModalFoto);
btnFotoAnterior.addEventListener("click", () =>
  abrirModalFoto(indiceFotoAtual - 1)
);
btnFotoProxima.addEventListener("click", () =>
  abrirModalFoto(indiceFotoAtual + 1)
);

modalEl.addEventListener("click", (event) => {
  if (event.target === modalEl) {
    fecharModalFoto();
  }
});

// --- ABA LATERAL DE POEMAS (GATILHO NO CORAÇÃO + MINI CARDS + GOLDEN BROWN) ---
const listaPoemasEl = document.getElementById("lista-poemas");
const drawerPoemasEl = document.getElementById("drawer-poemas");
const drawerBackdropEl = document.getElementById("drawer-backdrop");
const btnTogglePoemas = document.getElementById("btn-toggle-poemas");
const btnAbrirPoemas = document.getElementById("btn-abrir-poemas");
const btnFecharPoemas = document.getElementById("btn-fechar-poemas");
const audioPoemas = document.getElementById("audio-poemas");
let retomarPlaylistAoFechar = false;

async function tocarMusicaPoemas() {
  if (!audioPoemas) return;

  retomarPlaylistAoFechar = !audioPlayer.paused;

  if (retomarPlaylistAoFechar) {
    audioPlayer.pause();
    atualizarEstadoVisualMusica();
  }

  try {
    await audioPoemas.play();
  } catch (err) {}
}

function pararMusicaPoemas() {
  if (!audioPoemas) return;

  if (!audioPoemas.paused) {
    audioPoemas.pause();
  }
  audioPoemas.currentTime = 0;

  if (retomarPlaylistAoFechar) {
    retomarPlaylistAoFechar = false;
    audioPlayer.play().catch(() => {});
    atualizarEstadoVisualMusica();
  }
}

function renderizarPoemas() {
  listaPoemasEl.innerHTML = "";
  poemas.forEach((poema) => {
    const miniCard = document.createElement("article");
    miniCard.className = "mini-poema-card";

    const titulo = document.createElement("h4");
    titulo.textContent = poema.titulo;

    const verso = document.createElement("p");
    verso.textContent = poema.verso;

    miniCard.appendChild(titulo);
    miniCard.appendChild(verso);
    listaPoemasEl.appendChild(miniCard);
  });
}

function alternarDrawerPoemas(abrir) {
  drawerPoemasEl.classList.toggle("aberto", abrir);
  drawerPoemasEl.setAttribute("aria-hidden", abrir ? "false" : "true");
  btnAbrirPoemas.setAttribute("aria-expanded", abrir ? "true" : "false");
  drawerBackdropEl.hidden = !abrir;
  document.body.classList.toggle("drawer-aberto", abrir);

  if (abrir) {
    tocarMusicaPoemas();
  } else {
    pararMusicaPoemas();
  }
}

function alternarBotaoPoemas() {
  const vaiMostrar = btnAbrirPoemas.hidden;
  btnAbrirPoemas.hidden = !vaiMostrar;
  btnTogglePoemas.setAttribute("aria-expanded", vaiMostrar ? "true" : "false");

  if (!vaiMostrar && drawerPoemasEl.classList.contains("aberto")) {
    alternarDrawerPoemas(false);
  }
}

btnTogglePoemas.addEventListener("click", alternarBotaoPoemas);
btnFecharPoemas.addEventListener("click", () => alternarDrawerPoemas(false));
drawerBackdropEl.addEventListener("click", () => alternarDrawerPoemas(false));

// --- ARRASTAR E SOLTAR (PC + CELULAR) ---
function aplicarEncaixeMagnetico(elemento) {
  const rect = elemento.getBoundingClientRect();
  const centroX = rect.left + rect.width / 2;
  const centroY = rect.top + rect.height / 2;

  const distEsquerda = centroX;
  const distDireita = window.innerWidth - centroX;
  const distTopo = centroY;
  const distBaixo = window.innerHeight - centroY;

  const menorDist = Math.min(distEsquerda, distDireita, distTopo, distBaixo);

  const maxLeft = Math.max(8, window.innerWidth - rect.width - 8);
  const maxTop = Math.max(8, window.innerHeight - rect.height - 8);
  const leftClamped = Math.min(Math.max(8, rect.left), maxLeft);
  const topClamped = Math.min(Math.max(8, rect.top), maxTop);

  elemento.style.position = "fixed";
  elemento.style.transform = "none";
  elemento.style.transition =
    "left 0.22s cubic-bezier(0.22, 1, 0.36, 1), right 0.22s cubic-bezier(0.22, 1, 0.36, 1), top 0.22s cubic-bezier(0.22, 1, 0.36, 1), bottom 0.22s cubic-bezier(0.22, 1, 0.36, 1)";

  elemento.classList.remove(
    "solto",
    "grudado-esquerda",
    "grudado-direita",
    "grudado-topo",
    "grudado-baixo"
  );

  if (menorDist === distEsquerda) {
    elemento.style.left = "0px";
    elemento.style.right = "auto";
    elemento.style.top = `${topClamped}px`;
    elemento.style.bottom = "auto";
    elemento.classList.add("grudado-esquerda");
  } else if (menorDist === distDireita) {
    elemento.style.left = "auto";
    elemento.style.right = "0px";
    elemento.style.top = `${topClamped}px`;
    elemento.style.bottom = "auto";
    elemento.classList.add("grudado-direita");
  } else if (menorDist === distTopo) {
    elemento.style.left = `${leftClamped}px`;
    elemento.style.right = "auto";
    elemento.style.top = "0px";
    elemento.style.bottom = "auto";
    elemento.classList.add("grudado-topo");
  } else {
    elemento.style.left = `${leftClamped}px`;
    elemento.style.right = "auto";
    elemento.style.top = "auto";
    elemento.style.bottom = "0px";
    elemento.classList.add("grudado-baixo");
  }

  setTimeout(() => {
    elemento.style.transition = "";
  }, 240);
}

function tornarArrastavel(
  elemento,
  { onClique, ignorarSeletor = "", magnetico = false } = {}
) {
  if (!elemento) return;

  let arrastando = false;
  let moveuSuficiente = false;
  let offsetX = 0;
  let offsetY = 0;
  let inicioX = 0;
  let inicioY = 0;
  let ponteiroAtivo = null;
  let suprimirProximoClique = false;

  const LIMIAR_ARRASTO = 6;
  const MARGEM = 8;

  function prepararCoordenadasLeftTop() {
    const rect = elemento.getBoundingClientRect();
    elemento.style.position = "fixed";
    elemento.style.left = `${rect.left}px`;
    elemento.style.top = `${rect.top}px`;
    elemento.style.right = "auto";
    elemento.style.bottom = "auto";
    elemento.style.transform = "none";
    elemento.style.transition = "none";
  }

  function limitarDentroDaTela(left, top) {
    const rect = elemento.getBoundingClientRect();
    const maxLeft = Math.max(MARGEM, window.innerWidth - rect.width - MARGEM);
    const maxTop = Math.max(MARGEM, window.innerHeight - rect.height - MARGEM);

    return {
      left: Math.min(Math.max(MARGEM, left), maxLeft),
      top: Math.min(Math.max(MARGEM, top), maxTop),
    };
  }

  elemento.addEventListener("pointerdown", (e) => {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") {
      return;
    }
    if (ignorarSeletor && e.target.closest(ignorarSeletor)) {
      return;
    }

    prepararCoordenadasLeftTop();
    const rect = elemento.getBoundingClientRect();

    ponteiroAtivo = e.pointerId;
    arrastando = true;
    moveuSuficiente = false;
    inicioX = e.clientX;
    inicioY = e.clientY;
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;

    elemento.setPointerCapture(e.pointerId);
  });

  elemento.addEventListener("pointermove", (e) => {
    if (!arrastando || e.pointerId !== ponteiroAtivo) return;

    const dx = e.clientX - inicioX;
    const dy = e.clientY - inicioY;

    if (!moveuSuficiente && Math.hypot(dx, dy) >= LIMIAR_ARRASTO) {
      moveuSuficiente = true;
      elemento.classList.add("arrastando");
      if (magnetico) {
        elemento.classList.remove(
          "grudado-esquerda",
          "grudado-direita",
          "grudado-topo",
          "grudado-baixo"
        );
        elemento.classList.add("solto");
      }
    }

    if (moveuSuficiente) {
      const novaPos = limitarDentroDaTela(
        e.clientX - offsetX,
        e.clientY - offsetY
      );
      elemento.style.left = `${novaPos.left}px`;
      elemento.style.top = `${novaPos.top}px`;
    }
  });

  function finalizarArrasto(e) {
    if (!arrastando || e.pointerId !== ponteiroAtivo) return;

    arrastando = false;
    elemento.classList.remove("arrastando");

    if (elemento.hasPointerCapture(e.pointerId)) {
      elemento.releasePointerCapture(e.pointerId);
    }
    ponteiroAtivo = null;

    if (moveuSuficiente) {
      if (magnetico) {
        aplicarEncaixeMagnetico(elemento);
      }
      suprimirProximoClique = true;
      setTimeout(() => {
        suprimirProximoClique = false;
      }, 0);
    } else if (typeof onClique === "function") {
      onClique();
    }
  }

  elemento.addEventListener("pointerup", finalizarArrasto);
  elemento.addEventListener("pointercancel", finalizarArrasto);

  elemento.addEventListener(
    "click",
    (e) => {
      if (suprimirProximoClique) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    },
    true
  );

  window.addEventListener("resize", () => {
    if (elemento.style.position === "fixed") {
      if (magnetico) {
        aplicarEncaixeMagnetico(elemento);
      } else if (elemento.style.left) {
        const atualLeft = parseFloat(elemento.style.left) || MARGEM;
        const atualTop = parseFloat(elemento.style.top) || MARGEM;
        const ajustado = limitarDentroDaTela(atualLeft, atualTop);
        elemento.style.left = `${ajustado.left}px`;
        elemento.style.top = `${ajustado.top}px`;
      }
    }
  });
}

tornarArrastavel(btnAbrirPoemas, {
  onClique: () => alternarDrawerPoemas(true),
  magnetico: true,
});

tornarArrastavel(janelinhaMusica, {
  ignorarSeletor:
    "button, .btn-controle, .btn-fechar-janelinha, .barra-progresso, .barra-progresso-wrap",
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!modalEl.hidden) {
      fecharModalFoto();
    } else if (drawerPoemasEl.classList.contains("aberto")) {
      alternarDrawerPoemas(false);
    } else if (!janelinhaMusica.hidden) {
      fecharJanelinhaMusica();
    }
  } else if (!modalEl.hidden && event.key === "ArrowLeft") {
    abrirModalFoto(indiceFotoAtual - 1);
  } else if (!modalEl.hidden && event.key === "ArrowRight") {
    abrirModalFoto(indiceFotoAtual + 1);
  }
});

renderizarPoemas();
configurarCliquesContadores();
atualizarContadores();
setInterval(atualizarContadores, 1000);
