# Slot-race

Two people try to book the same slot with the same doctor at the same time. Who gets it?

---

## O que é

API de agendamento de consultas com controle de concorrência, reservas com expiração e idempotência.
O desafio central: duas pessoas tentam marcar o mesmo horário com o mesmo médico ao mesmo tempo — apenas uma consegue.

## Como rodar

```bash
docker compose up
```

A API estará disponível em `http://localhost:3000`. Verifique com:

```bash
curl http://localhost:3000/health
```
