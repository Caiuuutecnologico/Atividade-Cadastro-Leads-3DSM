export enum LeadStatus {
  ABERTO = "Aberto",
  EM_NEGOCIACAO = "Em negociação",
  FINALIZADO_VENDA = "Finalizado com venda",
  FINALIZADO_SEM_VENDA = "Finalizado sem venda"
}

export enum LeadStage {
  CONTATO_INICIAL = "Contato inicial",
  ENVIOU_PROPOSTA = "Enviou proposta",
  AGUARDANDO_RESPOSTA = "Aguardando resposta do cliente",
  AGUARDANDO_PAGAMENTO = "Aguardando pagamento"
}

export enum LeadOrigin {
  VISITA = "visita presencial",
  TELEFONE = "telefone",
  WHATSAPP = "WhatsApp",
  INSTAGRAM = "Instagram"
}