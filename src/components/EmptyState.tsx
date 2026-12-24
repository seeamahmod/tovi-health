import { Button } from "./ui";

export function EmptyState({ title, text, action, onAction }: { title: string; text: string; action: string; onAction: () => void }) {
  return (
    <div role="status" className="settle grid justify-items-center gap-4 rounded-tile bg-cream px-6 py-14 text-center">
      <p className="t-h3">{title}</p>
      <p className="t-body max-w-[460px]">{text}</p>
      <Button tone="secondary" arrow={false} onClick={onAction} className="mt-2">
        {action}
      </Button>
    </div>
  );
}
