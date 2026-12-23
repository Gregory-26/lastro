import type { Metadata } from "next";
import Demo from "@/components/lastro/demo";

export const metadata: Metadata = {
  title: "Lastro | Conta digital",
  description: "Visualize entradas e saídas e experimente uma transferência em um ambiente demonstrativo.",
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <main id="conteudo" className="product theme-lastro">
      <header><a href="#conteudo">Lastro</a><nav aria-label="Seções"><a href="#demo">Conta digital</a><a href="#ajuda">Ajuda</a></nav></header>
      <div className="product-layout">
        <section className="product-intro"><h1>Dinheiro em movimento.</h1><p>Visualize entradas e saídas e experimente uma transferência em um ambiente demonstrativo.</p></section>
        <section className="product-demo" id="demo" aria-label="Conta digital">
          <Demo />
        </section>
      </div>
      <footer id="ajuda"><details><summary>A transferência movimenta dinheiro?</summary><p>O envio altera apenas o saldo da demonstração nesta página.</p></details><p>Projeto fictício · Demonstração com dados simulados</p></footer>
    </main>
  );
}
