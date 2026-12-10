import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {}
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#05070D] text-white flex items-center justify-center p-6 text-center">
          <div className="max-w-md rounded-3xl border border-white/15 bg-[#0A0F1E] p-8 space-y-4">
            <div className="text-xl font-black tracking-wider text-[#00F5D4]">B LINE STUDIO</div>
            <p className="text-sm text-slate-300">Si è verificato un temporaneo problema di visualizzazione. Ricarica la pagina o contattami direttamente.</p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button type="button" onClick={() => window.location.reload()} className="px-5 py-2.5 rounded-xl bg-[#00F5D4] text-slate-950 font-black text-xs cursor-pointer">Ricarica Pagina</button>
              <a href="tel:+393520447043" className="px-5 py-2.5 rounded-xl border border-white/20 text-white font-bold text-xs">Chiama 352 044 7043</a>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
