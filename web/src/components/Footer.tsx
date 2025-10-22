import type { Messages } from '@/lib/i18n';

type FooterProps = {
  messages: Messages;
};

export default function Footer({ messages }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4 text-xs text-slate-500">
        <span>© {new Date().getFullYear()} Wici</span>
        <span>{messages.footer.rights}</span>
      </div>
    </footer>
  );
}
