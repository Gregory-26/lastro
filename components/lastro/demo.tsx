"use client";

import { useState } from "react";

const periods = { Semana: [18, 32, 26, 54, 47, 72, 65], Mês: [12, 18, 39, 36, 58, 73, 88] };
const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export default function Demo() {
  const [period, setPeriod] = useState<keyof typeof periods>("Semana");
  const [balance, setBalance] = useState(8420);
  const [message, setMessage] = useState("");
  return <>
    <div className="demo-row">{Object.keys(periods).map(item => <button key={item} aria-pressed={period === item} onClick={() => setPeriod(item as keyof typeof periods)}>{item}</button>)}</div>
    <p>Saldo demonstrativo</p><strong className="metric">{money.format(balance)}</strong>
    <div className="bars" role="img" aria-label={`Índice de movimentação por período: ${periods[period].join(", ")}`}>{periods[period].map(value => <span key={value} style={{ height: value + "%" }} />)}</div>
    <form className="demo-row" onSubmit={event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const amount = Number(data.get("amount"));
      if (amount > balance) return setMessage("Saldo insuficiente.");
      setBalance(balance - amount);
      setMessage(`Transferência simulada de ${money.format(amount)} concluída.`);
      event.currentTarget.reset();
    }}><label>Valor da transferência <input name="amount" type="number" min="0.01" step="0.01" required /></label><button>Simular envio</button></form>
    <p role="status">{message}</p>
  </>;
}
