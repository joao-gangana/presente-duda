const dataConquista = new Date(2025, 6, 14, 0, 0, 0); // 14/07/2025
const dataNamoro = new Date(2026, 4, 3, 0, 0, 0);    // 03/05/2026 (mês 4 = maio)

// Coloque os arquivos dentro de mp3/ e ajuste título, artista e capa opcional
const playlist = [
  {
    nome: "Música 1",
    artista: "Artista 1",
    capa: "imagens/perfil.jpg",
    src: "mp3/musica1.mp3",
  },
  {
    nome: "Música 2",
    artista: "Artista 2",
    capa: "imagens/perfil.jpg",
    src: "mp3/musica2.mp3",
  },
  {
    nome: "Música 3",
    artista: "Artista 3",
    capa: "imagens/perfil.jpg",
    src: "mp3/musica3.mp3",
  },
];

// 21 fotos (imagens/1.jpg a imagens/21.jpg) e por último imagens/banner.jpg
const fotosGaleria = [
  ...Array.from({ length: 21 }, (_, i) => {
    const numero = i + 1;
    return {
      src: `imagens/${numero}.jpg`,
      alt: `Momento nosso ${numero}`,
      titulo: `Momento #${numero}`,
      texto: "Escreva aqui o que você pensou quando viu ou escolheu essa foto.",
      banner: false,
    };
  }),
  {
    src: "imagens/banner.jpg",
    alt: "Banner especial",
    titulo: "Banner especial",
    texto: "Escreva aqui o que você pensou para esse banner especial.",
    banner: true,
  },
];

// Mini cards de poemas da aba lateral (pode mandar os seus que eu coloco aqui)
const poemas = [
  {
    titulo: "Poema 1 — Escolha diária",
    verso:
      "Entre tantos caminhos possíveis,\nfoi no seu sorriso que eu encontrei casa,\nno seu jeito que eu achei calma\ne no seu lado o meu lugar preferido.",
  },
  {
    titulo: "Poema 2 — Nós dois",
    verso:
      "Não é sobre dias perfeitos,\né sobre ter você quando o dia pesa,\ntrocar um olhar que diz tudo\ne saber que ainda temos muito pela frente.",
  },
  {
    titulo: "Poema 3 — Seu espaço",
    verso:
      "Guarde aqui o próximo poema\nque você quiser mandar para a Duda\ne eu deixo formatadinho neste card.",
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

// --- FOTO VINIL + JANELINHA FLUTUANTE DE MÚSICA (PASTA mp3/) ---
const audioPlayer = document.getElementById("audio-player");
const btnVinilMusica = document.getElementById("btn-vinil-musica");
const janelinhaMusica = document.getElementById("janelinha-musica");
const btnFecharJanelinha = document.getElementById("btn-fechar-janelinha");
const btnVoltar = document.getElementById("btn-voltar");
const btnPlayPause = document.getElementById("btn-play-pause");
const btnPular = document.getElementById("btn-pular");
const faixaAtualEl = document.getElementById("faixa-atual");
const capaFaixaMiniEl = document.getElementById("capa-faixa-mini");

let indiceMusica = 0;

function atualizarEstadoVisualMusica() {
  const tocando = !audioPlayer.paused;
  btnVinilMusica.classList.toggle("tocando", tocando);
  btnPlayPause.textContent = tocando ? "❚❚" : "▶";
}

function carregarMusica(index, autoPlay = false) {
  indiceMusica = (index + playlist.length) % playlist.length;
  const faixa = playlist[indiceMusica];

  faixaAtualEl.textContent = faixa.artista
    ? `${faixa.nome} – ${faixa.artista}`
    : faixa.nome;
  capaFaixaMiniEl.src = faixa.capa || "imagens/perfil.jpg";
  capaFaixaMiniEl.alt = faixa.nome;

  audioPlayer.src = faixa.src;
  audioPlayer.load();

  if (autoPlay) {
    audioPlayer.play().catch(() => {});
  }
  atualizarEstadoVisualMusica();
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

btnVinilMusica.addEventListener("click", alternarJanelinhaMusica);
btnFecharJanelinha.addEventListener("click", fecharJanelinhaMusica);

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
  carregarMusica(indiceMusica - 1, !audioPlayer.paused);
});

btnPular.addEventListener("click", () => {
  carregarMusica(indiceMusica + 1, !audioPlayer.paused);
});

audioPlayer.addEventListener("play", atualizarEstadoVisualMusica);
audioPlayer.addEventListener("pause", atualizarEstadoVisualMusica);
audioPlayer.addEventListener("ended", () => {
  carregarMusica(indiceMusica + 1, true);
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

// --- ABA LATERAL DE POEMAS (MINI CARDS) ---
const listaPoemasEl = document.getElementById("lista-poemas");
const drawerPoemasEl = document.getElementById("drawer-poemas");
const drawerBackdropEl = document.getElementById("drawer-backdrop");
const btnAbrirPoemas = document.getElementById("btn-abrir-poemas");
const btnFecharPoemas = document.getElementById("btn-fechar-poemas");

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
}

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
  ignorarSeletor: "button, .btn-controle, .btn-fechar-janelinha",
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
