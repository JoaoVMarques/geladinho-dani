import { useState } from 'react';
import { AddIcePopModal } from './components/AddIcePopModal';
import type { IcePop } from './types/icePop';
import { getIcePops, saveIcePops } from './utils/storage';

function App() {
  const [icePops, setIcePops] = useState<IcePop[]>(() => getIcePops());
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleAddIcePop(newIcePop: IcePop) {
    const updatedList = [...icePops, newIcePop];
    setIcePops(updatedList);
    saveIcePops(updatedList);
  }

  return (
    <main className="w-full max-w-md mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">
          Sacolé Dany
        </h1>

        {icePops.length > 0 && (
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="rounded-lg bg-accent-bg px-3 py-1.5 text-sm font-medium text-accent border border-accent/50"
          >
            + Novo
          </button>
        )}
      </div>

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
            onClick={() => setIsModalOpen(true)}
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
              className="rounded-xl border border-border p-4 flex items-center justify-between"
            >
              <div>
                <p className="flex items-center gap-2">
                  <span className="font-medium text-text-h">{item.flavor}</span>
                  <span className="text-sm text-text">
                  • {item.type === 'creamy' ? 'Cremoso' : 'Suco'}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <AddIcePopModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddIcePop}
      />
    </main>
  );
}

export default App;