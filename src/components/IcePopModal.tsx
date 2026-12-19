import { X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { IcePop, IcePopType } from '../types/icePop';

interface IcePopModalProps {
  item?: IcePop;
  onClose: () => void;
  onSave: (icePop: IcePop) => void;
}

export function IcePopModal({ item, onClose, onSave }: IcePopModalProps) {
  const isEditing = Boolean(item);
  const [flavor, setFlavor] = useState(item?.flavor ?? '');
  const [type, setType] = useState<IcePopType>(item?.type ?? 'juice');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    const savedIcePop: IcePop = item
      ? {
        ...item,
        flavor: flavor.trim(),
        type,
      }
      : {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        flavor: flavor.trim(),
        type,
      };

    onSave(savedIcePop);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start pt-10 sm:items-center justify-center bg-black/40 p-4"
    >
      <div
        className="w-full max-w-md rounded-2xl bg-bg border border-border p-4 shadow-lg text-left"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-text-h">
            {isEditing ? 'Editar sacolé' : 'Novo sacolé'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="text-text hover:text-text-h p-1"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="ice-pop-flavor" className="block text-sm font-medium text-text-h mb-1">
              Sabor
            </label>
            <input
              id="ice-pop-flavor"
              type="text"
              required
              placeholder="Ex: chocolate"
              value={flavor}
              onChange={(event) => setFlavor(event.target.value)}
              className="w-full rounded-lg border border-border px-3 py-2 text-text-h"
            />
          </div>

          <div>
            <span className="block text-sm font-medium text-text-h mb-1">
              Tipo
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setType('juice')}
                className={
                  type === 'juice'
                    ? 'rounded-lg border border-accent bg-accent-bg py-2 text-sm font-medium text-accent'
                    : 'rounded-lg border border-border py-2 text-sm text-text'
                }
              >
                Suco
              </button>
              <button
                type="button"
                onClick={() => setType('creamy')}
                className={
                  type === 'creamy'
                    ? 'rounded-lg border border-accent bg-accent-bg py-2 text-sm font-medium text-accent'
                    : 'rounded-lg border border-border py-2 text-sm text-text'
                }
              >
                Cremoso
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-accent-bg py-2.5 font-medium text-accent border border-accent/50 mt-2"
          >
            {isEditing ? 'Salvar alterações' : 'Salvar sacolé'}
          </button>
        </form>
      </div>
    </div>
  );
}
