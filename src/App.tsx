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
        <section className="rounded-2xl border border-dashed border-border p-8 text-center">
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
        <ul className="space-y-3 text-left">
          {icePops.map((item) => (
            <li
              key={item.id}
              className="rounded-xl border border-border p-4"
            >
              <p className="font-medium text-text-h">{item.flavor}</p>
              <p className="text-sm text-text">
                {item.type === 'creamy' ? 'Cremoso' : 'Suco'} • R$ {item.price.toFixed(2)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;