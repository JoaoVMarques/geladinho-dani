import { useState } from 'react';
import type { IcePop } from './types/icePop';
import { getIcePops } from './utils/storage';

function App() {
  const [icePops] = useState<IcePop[]>(() => getIcePops());

  return (
    <main className="w-full max-w-md mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Sacolé Dany
      </h1>

      {icePops.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-border p-6 text-center">
          <p className="text-text-h font-medium text-lg">
            Nenhum sacolé cadastrado ainda
          </p>
          <p className="text-text text-sm mt-2">
            Adicione seu primeiro sabor para começar a controlar as vendas.
          </p>
          <button
            type="button"
            className="mt-5 rounded-lg bg-accent-bg px-4 py-2.5 font-medium text-accent border border-accent/50"
          >
            + Adicionar sacolé
          </button>
        </section>
      ) : (
        <h1>Placeholder</h1>
      )}
    </main>
  );
}

export default App;