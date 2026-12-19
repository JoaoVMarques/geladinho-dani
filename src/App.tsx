import { useState } from 'react';
import { IcePopItem } from './components/IcePopItem';
import { IcePopModal } from './components/IcePopModal';
import type { IcePop } from './types/icePop';
import { getIcePops, saveIcePops } from './utils/storage';
import { Plus } from 'lucide-react';

function App() {
  const [icePops, setIcePops] = useState<IcePop[]>(() => getIcePops());
  const [isEditing, setIsEditing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<IcePop | null>(null);

  function handleAddIcePop(newIcePop: IcePop) {
    const updatedList = [...icePops, newIcePop];
    setIcePops(updatedList);
    saveIcePops(updatedList);
  }

  function handleUpdateIcePop(updatedIcePop: IcePop) {
    const updatedList = icePops.map((item) =>
      item.id === updatedIcePop.id ? updatedIcePop : item,
    );
    setIcePops(updatedList);
    saveIcePops(updatedList);
  }

  return (
    <main className="w-full max-w-md mx-auto px-6 pb-6">
      <header className="sticky top-0 z-10 flex items-center
       justify-between border-b border-border bg-white/90 px-4 pt-6 pb-4 mb-2 backdrop-blur-sm">
        <h1 className="text-2xl font-bold tracking-tight text-heading">
    Sacolé Dany
        </h1>

        {icePops.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsEditing((prev) => !prev)}
              className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                isEditing
                  ? 'border-accent/50 bg-accent-bg text-accent'
                  : 'border-border bg-white text-text hover:bg-neutral-50'
              }`}
            >
              {isEditing ? 'Concluir' : 'Editar'}
            </button>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-1 rounded-lg border border-accent/50 bg-accent-bg
              px-3 py-1.5 text-sm font-medium text-accent transition-colors"
            >
              <Plus className="h-4 w-4" />
              Novo
            </button>
          </div>
        )}
      </header>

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
            + Adicionar Sacolé
          </button>
        </section>
      ) : (
        <ul className="space-y-3 text-left">
          {icePops.map((item) => (
            <IcePopItem
              key={item.id}
              item={item}
              isEditing={isEditing}
              onClick={isEditing ? setEditingItem : undefined}
            />
          ))}
        </ul>
      )}

      {isModalOpen && (
        <IcePopModal
          onClose={() => setIsModalOpen(false)}
          onSave={handleAddIcePop}
        />
      )}

      {editingItem && (
        <IcePopModal
          key={editingItem.id}
          item={editingItem}
          onClose={() => setEditingItem(null)}
          onSave={handleUpdateIcePop}
        />
      )}
    </main>
  );
}

export default App;