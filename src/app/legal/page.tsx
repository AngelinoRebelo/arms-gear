import type { Metadata } from "next";

export const metadata: Metadata = { title: "Termos e aviso legal" };

export default function LegalPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-4xl text-bone">Termos e aviso legal</h1>
      <div className="mt-8 space-y-5 text-sm leading-relaxed text-mist">
        <p>
          A ARMS opera marketplace de acessórios de tiro feitos sob encomenda
          (coldres, cintos e afins). Não vendemos arma, munição nem produto
          controlado pelo Exército neste canal.
        </p>
        <p>
          Cada peça é produzida pelo artesão após o PIX. Prazo conta em dias
          úteis a partir da confirmação. Kydex moldado sob demanda não tem
          arrependimento depois que a prensa começa — o CDC reserva essa
          exceção para bem personalizado.
        </p>
        <p>
          A ARMS cobra comissão de curadoria já inclusa no preço ao cliente.
          O artesão é o fabricante; a ARMS intermedia pedido e pagamento.
          Nomes de oficinas neste catálogo são vitrine do modelo — parcerias
          reais entram por candidatura.
        </p>
        <p>
          Compatibilidade de coldre é informativa. Confirme o modelo da pistola
          antes do uso. Porte segue a lei brasileira; a loja não instrui ato
          ilegal.
        </p>
        <p>
          PIX em ambiente de teste pode usar chave demonstrativa. Dados do
          checkout servem para produzir e enviar. Não vendemos lista.
        </p>
      </div>
    </div>
  );
}
