import { Check } from 'lucide-react';

export default function Toast({ toast }) {
  return (
    <div className={`toast ${toast.visible ? 'toast--visible' : ''}`}>
      <div className="toast__card">
        <div className="toast__icon">
          <Check size={16} />
        </div>
        <div>
          <p className="toast__title">{toast.title}</p>
          <p className="toast__desc">{toast.desc}</p>
        </div>
      </div>
    </div>
  );
}
