import type { Metadata } from "next";

export const metadata: Metadata = { title: "Termos e aviso legal" };

export default function LegalPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-4xl text-bone">Termos e aviso legal</h1>
      <div className="mt-8 space-y-5 text-sm leading-relaxed text-mist">
        <p>
          A ARMS comercializa acessórios de tiro e vestuário tático: coldres,
          cintos, calças, meias e itens correlatos. Não vendemos armas de fogo,
          munição, pólvora ou qualquer produto controlado pelo Exército que
          exija CR para circulação neste canal.
        </p>
        <p>
          O porte e o uso de arma de fogo no Brasil seguem a legislação
          vigente e as normas da Polícia Federal e do Exército. A loja não
          instrui atividade ilegal. Compatibilidade de coldre é informativa —
          confirme o modelo da pistola antes do saque em contexto real.
        </p>
        <p>
          Marcas citadas (Invictus, Bélica, Safariland, 5.11, Vedder, Kore e
          demais) são de seus respectivos titulares. O catálogo desta versão é
          uma vitrine curada para operação e teste; distribuição oficial
          depende de contrato com cada fabricante ou atacadista.
        </p>
        <p>
          Pedidos geram cobrança PIX (BR Code). Em ambiente de teste a chave
          pode ser demonstrativa. Trocas de vestuário seguem o CDC. Coldres
          moldados sob demanda não têm arrependimento após a produção.
        </p>
        <p>
          Dados do checkout (nome, e-mail, endereço) servem para faturar e
          entregar o pedido. Não vendemos lista. PIX e dados bancários nunca
          pedimos por WhatsApp fora do domínio da loja.
        </p>
      </div>
    </div>
  );
}
