import { Pencil } from 'lucide-react';
import type { IcePop } from '../types/icePop';

interface IcePopItemProps {
  item: IcePop;
  isEditing: boolean;
  quantity?: number;
  onClick?: (item: IcePop) => void;
}

export function IcePopItem({ item, isEditing, quantity = 0, onClick }: IcePopItemProps) {
  return (
    <li>
      <button
        type="button"
        onClick={() => onClick?.(item)}
        className={`w-full rounded-xl border p-4 flex items-center justify-between text-left transition-all duration-150 active:scale-[0.98] active:border-accent active:bg-accent-bg/30 ${
          isEditing
            ? 'border-accent/50 bg-accent-bg/40'
            : 'border-border bg-bg hover:border-accent/30'
        }`}
      >
        <p className="flex items-center gap-2">
          <span className="font-medium text-text-h">{item.flavor}</span>
          <span className="text-sm text-text">
            - {item.type === 'creamy' ? 'Cremoso' : 'Suco'}
          </span>
        </p>

        {isEditing ? (
          <span className="text-accent" aria-hidden="true">
            <Pencil className="h-4 w-4" />
          </span>
        ) : (
          quantity > 0 && (
            <span className="rounded-full bg-accent-bg px-2.5 py-0.5 text-sm font-medium text-accent">
              {quantity}x
            </span>
          )
        )}
      </button>
    </li>
  );
}