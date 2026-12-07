"use strict";
const dialog = document.querySelector("#info");
const title = document.querySelector("#dialog-title");
const text = document.querySelector("#dialog-text");
const copy = {
  privacy: ["Privacidade", "O contato inicial acontece pelo WhatsApp. Compartilhe somente as informações necessárias para criar e entregar sua música. A ViraArte usa os dados enviados no atendimento para responder à solicitação e prestar o serviço. O uso do WhatsApp está sujeito às políticas de privacidade do próprio serviço. O Pixel da Meta só é carregado após seu aceite para medir visitas; você pode recusar ou alterar a escolha em Preferências de métricas."],
  terms: ["Condições do serviço", "O pacote anunciado inclui uma música personalizada e uma imagem de capa para álbum pelo valor de R$ 10,00. O prazo estimado é inferior a 24 horas, conforme disponibilidade e ordem de chegada. Antes de iniciar a produção, a equipe confirma o briefing, o prazo e o pagamento pelo atendimento. A produção começa após a confirmação das condições do pedido."]
};
document.querySelectorAll("[data-info]").forEach(button => button.addEventListener("click", () => {
  [title.textContent, text.textContent] = copy[button.dataset.info];
  dialog.showModal();
}));
