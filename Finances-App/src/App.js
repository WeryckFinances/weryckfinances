
import React, { useState } from "react";
import { PieChart, Pie, Tooltip, Cell } from "recharts";

export default function App() {
  const [saldo, setSaldo] = useState(0);
  const [valor, setValor] = useState("");

  const adicionar = (tipo) => {
    const v = Number(valor || 0);
    setSaldo(tipo === "receita" ? saldo + v : saldo - v);
    setValor("");
  };

  const data = [
    { name: "Receitas", value: Math.max(saldo,0) },
    { name: "Despesas", value: Math.abs(Math.min(saldo,0)) || 1 }
  ];

  return (
    <div style={{fontFamily:"Arial",padding:"20px"}}>
      <h1>Finances</h1>
      <h2>Saldo Atual: R$ {saldo.toFixed(2)}</h2>

      <input
        value={valor}
        onChange={(e)=>setValor(e.target.value)}
        placeholder="Valor"
      />
      <button onClick={()=>adicionar("receita")}>Receita</button>
      <button onClick={()=>adicionar("despesa")}>Despesa</button>

      <h3>Gráfico</h3>
      <PieChart width={400} height={300}>
        <Pie data={data} dataKey="value" outerRadius={100}>
          <Cell />
          <Cell />
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
}
