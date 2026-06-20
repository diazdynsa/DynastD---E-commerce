import { X, Bell, Ticket, Package } from 'lucide-react';

export default function NotifModal({ isOpen, onClose, notifications }) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4 transition-opacity duration-200 will-change-opacity"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-[2rem] p-6 sm:p-8 w-full max-w-md relative shadow-xl flex flex-col max-h-[80vh] transform transition-transform duration-200 ease-out will-change-transform"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-textMuted hover:text-primary transition-colors z-10"
        >
          <X size={24} />
        </button>

        <div className="flex flex-col h-full overflow-hidden">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Bell size={22} className="text-primary" /> Notifikasi
          </h3>
          
          <div className="overflow-y-auto space-y-3 pb-2 pr-1 scrollbar-thin">
            {notifications.length === 0 ? (
              <div className="text-center py-12">
                <Bell size={40} className="mx-auto text-border mb-3 opacity-40" />
                <p className="text-textMuted text-sm">Belum ada notifikasi baru.</p>
              </div>
            ) : (
              [...notifications].sort((a, b) => b.timestamp - a.timestamp).map(notif => (
                <div 
                  key={notif.id} 
                  className={`p-4 rounded-xl border transition-colors ${
                    !notif.isRead ? 'bg-surface border-primary/20 shadow-sm' : 'bg-white border-border'
                  }`}
                >
                  <div className="flex gap-3 items-start">
                    <div className={`p-2 rounded-xl flex-shrink-0 ${
                      notif.type === 'promo' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'
                    }`}>
                      {notif.type === 'promo' ? <Ticket size={16} /> : <Package size={16} />}
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="flex justify-between items-start mb-0.5 gap-2">
                        <h4 className={`font-bold text-xs truncate ${!notif.isRead ? 'text-primary' : 'text-textMain'}`}>
                          {notif.title}
                        </h4>
                        <span className="text-[9px] font-semibold text-textMuted whitespace-nowrap">{notif.date}</span>
                      </div>
                      <p className="text-[11px] text-textMuted leading-normal">{notif.message}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}