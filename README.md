# Slot-race

## O problema

Pense no último item em estoque: duas pessoas clicam em "comprar" ao mesmo tempo — só uma pode levar. O mesmo acontece com horários médicos: duas requisições chegam juntas pedindo o mesmo slot com o mesmo médico. Quem fica com o horário? Como garantir que apenas uma reserva seja confirmada, sem travar o sistema inteiro?

## O que é

API de agendamento de consultas focada em concorrência. Funcionalidades principais: reserva temporária com expiração (hold), confirmação idempotente e lista de espera automática quando um slot está ocupado.

## Como rodar

```bash
docker compose up
```

A API estará disponível em `http://localhost:3000`. Verifique com:

```bash
curl http://localhost:3000/health
```

## Estrutura

```
backend/   → API Node 22 + TypeScript + Express
frontend/  → em breve
```
