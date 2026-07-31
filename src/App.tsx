import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Scissors,
  Sparkles,
  Check,
  ChevronRight,
  Droplet,
  Star,
  ArrowLeft,
  CalendarDays,
  LayoutDashboard,
  MessageCircle,
  XCircle,
  CheckCircle,
  ChevronLeft,
  Calendar as CalendarIcon,
  AlignLeft,
} from 'lucide-react';
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isBefore,
  startOfDay,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import './App.css';

const services = [
  {
    id: 1,
    name: 'Corte de Cabelo',
    duration: '40 min',
    price: 60,
    icon: Scissors,
  },
  {
    id: 2,
    name: 'Corte + Barba (Sobrancelha Grátis)',
    duration: '1h 10m',
    price: 80,
    icon: Sparkles,
  },
  {
    id: 3,
    name: 'Barba Terapia',
    duration: '30 min',
    price: 40,
    icon: Droplet,
  },
  { id: 4, name: 'Luzes / Platinado', duration: '2h', price: 120, icon: Star },
];
const timeSlots = [
  '09:00',
  '09:45',
  '10:30',
  '11:15',
  '13:30',
  '14:15',
  '15:00',
  '16:45',
  '17:30',
];

function App() {
  const [view, setView] = useState('client');
  const [step, setStep] = useState(1);

  // Estados do Agendamento (Cliente)
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [currentMonthDate, setCurrentMonthDate] = useState(new Date()); // Controla o mês do calendário
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Estados de Identificação e Observação
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientNotes, setClientNotes] = useState('');

  // Estados da Gestão (Dono)
  const [appointments, setAppointments] = useState([
    {
      id: 101,
      time: '09:00',
      client: 'Marcos Silva',
      service: 'Corte + Barba',
      phone: '(11) 99999-1111',
      notes: 'Gosto do corte militar.',
    },
    {
      id: 102,
      time: '10:30',
      client: 'Roberto Costa',
      service: 'Luzes / Platinado',
      phone: '(11) 99999-2222',
      notes: '',
    },
    {
      id: 103,
      time: '14:15',
      client: 'Thiago M.',
      service: 'Barba Terapia',
      phone: '(11) 99999-3333',
      notes: 'Chegarei 5 min atrasado.',
    },
  ]);
  const [selectedApt, setSelectedApt] = useState<any>(null);
  const [cancelReason, setCancelReason] = useState('');
  const [isCanceling, setIsCanceling] = useState(false);

  const activeService = services.find((s) => s.id === selectedService);

  // LÓGICA DO CALENDÁRIO EM GRADE
  const today = startOfDay(new Date());
  const monthStart = startOfMonth(currentMonthDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);
  const calendarDays = eachDayOfInterval({ start: startDate, end: endDate });

  const nextMonth = () => setCurrentMonthDate(addMonths(currentMonthDate, 1));
  const prevMonth = () => setCurrentMonthDate(subMonths(currentMonthDate, 1));

  const handleBooking = () => {
    const newApt = {
      id: Math.random(),
      time: selectedTime || '',
      client: clientName,
      service: activeService?.name || '',
      phone: clientPhone,
      notes: clientNotes,
    };
    setAppointments(
      [...appointments, newApt].sort((a, b) => a.time.localeCompare(b.time))
    );

    setStep(4);
    setTimeout(() => {
      setStep(1);
      setSelectedService(null);
      setSelectedDate(null);
      setSelectedTime(null);
      setClientName('');
      setClientPhone('');
      setClientNotes('');
      setCurrentMonthDate(new Date());
    }, 5000);
  };

  const handleAdminAction = (action: 'complete' | 'cancel') => {
    if (action === 'complete') {
      setAppointments(appointments.filter((a) => a.id !== selectedApt.id));
      setSelectedApt(null);
    } else {
      setIsCanceling(true);
    }
  };

  const confirmCancel = () => {
    if (!cancelReason) return;
    setAppointments(appointments.filter((a) => a.id !== selectedApt.id));
    setIsCanceling(false);
    setSelectedApt(null);
    setCancelReason('');
  };

  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    in: { opacity: 1, x: 0, transition: { duration: 0.3 } },
    out: { opacity: 0, x: -20, transition: { duration: 0.3 } },
  };

  return (
    <div className="mobile-simulator">
      {/* ================= VISÃO DO CLIENTE ================= */}
      {view === 'client' && (
        <AnimatePresence mode="wait">
          {/* PASSO 1 */}
          {step === 1 && (
            <motion.div
              key="step1"
              className="app-content"
              variants={pageVariants}
              initial="initial"
              animate="in"
              exit="out"
            >
              <header className="app-header">
                <div>
                  <h1 className="cursive-title">Barbearia</h1>
                  <h2 className="classic-title">Imperium</h2>
                </div>
              </header>
              <div className="step-indicator">Passo 1 de 3</div>
              <h2 className="section-title">Nossos Serviços</h2>
              <div className="services-list">
                {services.map((service) => (
                  <motion.div
                    key={service.id}
                    className="service-card"
                    onClick={() => {
                      setSelectedService(service.id);
                      setStep(2);
                    }}
                    whileTap={{ scale: 0.96 }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <div className="service-icon">
                        <service.icon size={22} />
                      </div>
                      <div className="service-info">
                        <h3>{service.name}</h3>
                        <p>{service.duration}</p>
                      </div>
                    </div>
                    <div className="service-price">R$ {service.price}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* PASSO 2: CALENDÁRIO EM GRADE */}
          {step === 2 && (
            <motion.div
              key="step2"
              className="app-content"
              variants={pageVariants}
              initial="initial"
              animate="in"
              exit="out"
            >
              <header className="app-header">
                <div className="header-left">
                  <button className="back-btn" onClick={() => setStep(1)}>
                    <ArrowLeft size={20} />
                  </button>
                  <div className="user-greeting">
                    <p>Agendando</p>
                    <h1
                      className="classic-title"
                      style={{ fontSize: '1.2rem' }}
                    >
                      {activeService?.name}
                    </h1>
                  </div>
                </div>
              </header>
              <div className="step-indicator">Passo 2 de 3</div>

              <div className="calendar-header">
                <button
                  className="calendar-nav-btn"
                  onClick={prevMonth}
                  disabled={isBefore(currentMonthDate, today)}
                  style={{
                    opacity: isBefore(currentMonthDate, today) ? 0.3 : 1,
                  }}
                >
                  <ChevronLeft size={20} />
                </button>
                <div className="month-label">
                  {format(currentMonthDate, 'MMMM yyyy', { locale: ptBR })}
                </div>
                <button className="calendar-nav-btn" onClick={nextMonth}>
                  <ChevronRight size={20} />
                </button>
              </div>

              <div className="calendar-weekdays">
                <span>D</span>
                <span>S</span>
                <span>T</span>
                <span>Q</span>
                <span>Q</span>
                <span>S</span>
                <span>S</span>
              </div>

              <div className="calendar-grid">
                {calendarDays.map((day, idx) => {
                  const isCurrentMonth = isSameMonth(day, monthStart);
                  const isPast = isBefore(day, today);
                  const isSelected = selectedDate
                    ? isSameDay(day, selectedDate)
                    : false;
                  const isToday = isSameDay(day, today);

                  return (
                    <div
                      key={idx}
                      onClick={() => {
                        if (isCurrentMonth && !isPast) {
                          setSelectedDate(day);
                          setSelectedTime(null);
                        }
                      }}
                      className={`cal-day ${
                        !isCurrentMonth ? 'outside-month' : ''
                      } ${isPast ? 'disabled' : ''} ${
                        isSelected ? 'selected' : ''
                      } ${isToday && !isSelected ? 'today' : ''}`}
                    >
                      {format(day, 'd')}
                    </div>
                  );
                })}
              </div>

              <AnimatePresence>
                {selectedDate && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <h2 className="section-title" style={{ paddingTop: 0 }}>
                      Horários Livres
                    </h2>
                    <div className="time-grid">
                      {timeSlots.map((time, idx) => (
                        <button
                          key={idx}
                          className={`time-btn ${
                            selectedTime === time ? 'selected' : ''
                          }`}
                          onClick={() => setSelectedTime(time)}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* PASSO 3: IDENTIFICAÇÃO E OBSERVAÇÃO */}
          {step === 3 && (
            <motion.div
              key="step3"
              className="app-content"
              variants={pageVariants}
              initial="initial"
              animate="in"
              exit="out"
            >
              <header className="app-header">
                <div className="header-left">
                  <button className="back-btn" onClick={() => setStep(2)}>
                    <ArrowLeft size={20} />
                  </button>
                  <div className="user-greeting">
                    <p>Quase lá</p>
                    <h1
                      className="classic-title"
                      style={{ fontSize: '1.2rem' }}
                    >
                      Identificação
                    </h1>
                  </div>
                </div>
              </header>
              <div className="step-indicator">Passo 3 de 3</div>
              <h2 className="section-title">Seus Dados</h2>

              <div className="form-container">
                <div className="input-group">
                  <label>Como podemos te chamar?</label>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="Seu nome completo"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>WhatsApp (Para lembretes)</label>
                  <input
                    type="tel"
                    className="input-field"
                    placeholder="(00) 00000-0000"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>Observação (Opcional)</label>
                  <textarea
                    className="input-field"
                    placeholder="Algum detalhe sobre o corte ou horário?"
                    value={clientNotes}
                    onChange={(e) => setClientNotes(e.target.value)}
                  ></textarea>
                </div>
              </div>
            </motion.div>
          )}

          {/* PASSO 4 */}
          {step === 4 && (
            <motion.div
              key="step4"
              className="success-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="success-icon"
                initial={{ scale: 0 }}
                animate={{ scale: 1, rotate: 360 }}
                transition={{ type: 'spring', damping: 15 }}
              >
                <Check size={48} strokeWidth={3} />
              </motion.div>
              <h2
                className="cursive-title"
                style={{ fontSize: '3rem', marginBottom: '10px' }}
              >
                Sucesso!
              </h2>
              <h3 className="classic-title">
                Tudo certo, {clientName.split(' ')[0]}!
              </h3>
              <p>
                Sua reserva para <strong>{activeService?.name}</strong>
                <br />
                em{' '}
                {selectedDate &&
                  format(selectedDate, "dd 'de' MMMM", { locale: ptBR })}{' '}
                às {selectedTime} foi confirmada.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* BOTÕES FLUTUANTES */}
      <AnimatePresence>
        {view === 'client' && step === 2 && selectedDate && selectedTime && (
          <motion.div
            className="fab-container"
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
          >
            <button className="fab-btn" onClick={() => setStep(3)}>
              <span>Continuar</span>
              <ChevronRight size={22} color="#000" />
            </button>
          </motion.div>
        )}
        {view === 'client' && step === 3 && (
          <motion.div
            className="fab-container"
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
          >
            <button
              className="fab-btn"
              disabled={clientName.length < 3 || clientPhone.length < 9}
              onClick={handleBooking}
            >
              <span>Finalizar (R$ {activeService?.price})</span>
              <Check size={22} color="#000" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= VISÃO DO DONO ================= */}
      {view === 'admin' && (
        <motion.div
          className="app-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <header className="app-header">
            <div>
              <p
                style={{
                  color: 'var(--gold-primary)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  letterSpacing: '1px',
                }}
              >
                PAINEL DE CONTROLE
              </p>
              <h1 className="classic-title">Gestão do Salão</h1>
            </div>
          </header>

          <div className="admin-dashboard">
            <div className="stat-card">
              <p style={{ color: 'var(--text-muted)' }}>Faturamento Previsto</p>
              <h2 className="stat-value">R$ {appointments.length * 75}</h2>
              <p
                style={{
                  color: 'var(--success)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                }}
              >
                {appointments.length} clientes agendados
              </p>
            </div>

            <h3 className="section-title" style={{ padding: '0 0 15px 0' }}>
              Próximos Horários
            </h3>
            <div className="appointment-list">
              {appointments.length === 0 ? (
                <p
                  style={{
                    color: 'var(--text-muted)',
                    textAlign: 'center',
                    marginTop: '20px',
                  }}
                >
                  Nenhum cliente agendado.
                </p>
              ) : (
                appointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="apt-card"
                    onClick={() => setSelectedApt(apt)}
                  >
                    <div className="apt-time">{apt.time}</div>
                    <div>
                      <div className="apt-client">{apt.client}</div>
                      <div className="apt-service">{apt.service}</div>
                    </div>
                    <ChevronRight size={18} color="var(--text-muted)" />
                  </div>
                ))
              )}
            </div>
          </div>

          {/* MODAL ADMIN */}
          <AnimatePresence>
            {selectedApt && (
              <motion.div
                className="modal-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  className="modal-content"
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                >
                  <h3 className="modal-title">{selectedApt.client}</h3>
                  <p
                    style={{
                      color: 'var(--gold-light)',
                      fontWeight: 600,
                      marginBottom: '10px',
                    }}
                  >
                    <CalendarIcon
                      size={16}
                      style={{
                        display: 'inline',
                        verticalAlign: 'text-bottom',
                        marginRight: '5px',
                      }}
                    />{' '}
                    {selectedApt.time} - {selectedApt.service}
                  </p>
                  <p
                    style={{
                      color: 'var(--text-main)',
                      fontSize: '0.95rem',
                      marginBottom: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <MessageCircle size={18} color="var(--text-muted)" />{' '}
                    {selectedApt.phone}
                  </p>

                  {selectedApt.notes && (
                    <div
                      style={{
                        background: 'rgba(255,255,255,0.03)',
                        padding: '15px',
                        borderRadius: '12px',
                        marginBottom: '20px',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <p
                        style={{
                          color: 'var(--text-muted)',
                          fontSize: '0.8rem',
                          marginBottom: '5px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '5px',
                        }}
                      >
                        <AlignLeft size={14} /> Observação do Cliente:
                      </p>
                      <p
                        style={{
                          color: 'var(--text-main)',
                          fontSize: '0.9rem',
                          fontStyle: 'italic',
                        }}
                      >
                        "{selectedApt.notes}"
                      </p>
                    </div>
                  )}

                  {!isCanceling ? (
                    <>
                      <button
                        className="modal-btn btn-success"
                        onClick={() => handleAdminAction('complete')}
                      >
                        <CheckCircle size={20} /> Concluir Atendimento
                      </button>
                      <button
                        className="modal-btn btn-danger"
                        onClick={() => handleAdminAction('cancel')}
                      >
                        <XCircle size={20} /> Cancelar Agendamento
                      </button>
                      <button
                        className="modal-btn btn-cancel"
                        onClick={() => setSelectedApt(null)}
                      >
                        Fechar Painel
                      </button>
                    </>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <p
                        style={{
                          color: 'var(--text-main)',
                          marginBottom: '10px',
                          fontSize: '0.9rem',
                        }}
                      >
                        Motivo do cancelamento (opcional):
                      </p>
                      <input
                        type="text"
                        className="input-field"
                        style={{ width: '100%', marginBottom: '15px' }}
                        placeholder="Ex: Cliente não compareceu"
                        value={cancelReason}
                        onChange={(e) => setCancelReason(e.target.value)}
                      />
                      <button
                        className="modal-btn btn-danger"
                        onClick={confirmCancel}
                      >
                        Confirmar Cancelamento
                      </button>
                      <button
                        className="modal-btn btn-cancel"
                        onClick={() => setIsCanceling(false)}
                      >
                        Voltar
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}

      {/* NAVEGAÇÃO INFERIOR */}
      <nav className="bottom-nav">
        <button
          className={`nav-item ${view === 'client' ? 'active' : ''}`}
          onClick={() => {
            setView('client');
            setStep(1);
          }}
        >
          <CalendarDays size={24} />
          <span>Agendar</span>
        </button>
        <button
          className={`nav-item ${view === 'admin' ? 'active' : ''}`}
          onClick={() => setView('admin')}
        >
          <LayoutDashboard size={24} />
          <span>Gestão</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
