"use strict";
const dialog = document.querySelector("#info");
const title = document.querySelector("#dialog-title");
const text = document.querySelector("#dialog-text");
const metricsConsent = document.querySelector("#metrics-consent");
const consentKey = "viraarte_metrics_consent";
const copy = {
  privacy: ["Privacidade", "O atendimento inicial é feito pelo WhatsApp. Compartilhe apenas as informações necessárias para preparar e entregar o pacote escolhido. As informações enviadas à ViraArte são usadas para responder ao pedido e prestar o serviço. O uso do WhatsApp também segue as políticas do próprio serviço. Usamos cookies necessários para o funcionamento do site. Com sua autorização, o Pixel da Meta pode ser carregado para medir visitas e interações. Você pode recusar ou alterar sua escolha em Preferências de cookies."],
  terms: ["Condições do serviço", "Música personalizada — R$ 9,99: 1 música + 1 capa de álbum. Kit Duplo — R$ 14,99: 2 músicas + 1 capa de álbum. Kit Álbum — R$ 21,99: 3 músicas + álbum com 5 imagens da história. O atendimento acontece pelo WhatsApp, por ordem de chegada. A equipe confirma disponibilidade, briefing e prazo antes do pagamento. O link oficial do Mercado Pago é enviado no atendimento; confira o pacote e o valor antes de pagar. A produção começa após a confirmação do pagamento."]
};

function loadMetaPixel() {
  if (window.fbq) return;
  const id = "1278305464421775";
  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!f._fbq) f._fbq = n;
    n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
    t = b.createElement(e); t.async = true; t.src = v;
    s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  window.fbq("init", id);
  window.fbq("track", "PageView");
}

function saveMetricsChoice(choice) {
  try { localStorage.setItem(consentKey, choice); } catch (_) {}
  metricsConsent.hidden = true;
  if (choice === "accepted") loadMetaPixel();
  else if (window.fbq) window.location.reload();
}

let savedChoice = null;
try { savedChoice = localStorage.getItem(consentKey); } catch (_) {}
if (savedChoice === "accepted") loadMetaPixel();
else if (!savedChoice) metricsConsent.hidden = false;

document.querySelector("#metrics-allow").addEventListener("click", () => saveMetricsChoice("accepted"));
document.querySelector("#metrics-deny").addEventListener("click", () => saveMetricsChoice("rejected"));
document.querySelector("#metrics-preferences").addEventListener("click", () => { metricsConsent.hidden = false; }); document.querySelectorAll('a[href^="https://wa.me/"]').forEach(link => link.addEventListener("click", () => { if (!window.fbq) return; const label = link.textContent.trim().replace(/\s+/g, " ").slice(0, 80) || "WhatsApp"; window.fbq("track", "Contact", { content_name: label }); }));

document.querySelectorAll("[data-info]").forEach(button => button.addEventListener("click", () => {
  [title.textContent, text.textContent] = copy[button.dataset.info];
  dialog.showModal();
}));
const natalAudio = document.querySelector("#natal-audio");
if (natalAudio) {
  const maximumPlays = 4;
  const autoplayNotice = document.querySelector("#natal-audio-notice");
  natalAudio.dataset.completedPlays = "0";
  const startNatalAudio = () => natalAudio.play().then(() => {
    if (autoplayNotice) autoplayNotice.hidden = true;
  }).catch(() => {
    if (autoplayNotice) autoplayNotice.hidden = false;
  });
  natalAudio.addEventListener("ended", () => {
    const completed = Number(natalAudio.dataset.completedPlays || 0) + 1;
    natalAudio.dataset.completedPlays = String(completed);
    if (completed < maximumPlays) {
      natalAudio.currentTime = 0;
      startNatalAudio();
    }
  });
  natalAudio.addEventListener("play", () => {
    if (Number(natalAudio.dataset.completedPlays || 0) >= maximumPlays) {
      natalAudio.dataset.completedPlays = "0";
      natalAudio.currentTime = 0;
    }
    if (autoplayNotice) autoplayNotice.hidden = true;
  });
  const retryAfterInteraction = () => {
    if (natalAudio.paused && Number(natalAudio.dataset.completedPlays || 0) === 0) startNatalAudio();
  };
  document.addEventListener("pointerdown", retryAfterInteraction, { once: true, passive: true });
  document.addEventListener("keydown", retryAfterInteraction, { once: true });
  startNatalAudio();
}
