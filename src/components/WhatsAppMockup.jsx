import { useEffect, useRef, useState } from 'react';

function WhatsAppMockup({
  initialMessages,
  quickReplies = [],
  participants = [],
}) {
  const [messages, setMessages] = useState(initialMessages);
  const [usedReplyIds, setUsedReplyIds] = useState([]);
  const [typingName, setTypingName] = useState('');
  const threadEndRef = useRef(null);
  const replyTimerRef = useRef(null);

  useEffect(() => {
    setMessages(initialMessages);
    setUsedReplyIds([]);
    setTypingName('');
    return () => {
      if (replyTimerRef.current) {
        clearTimeout(replyTimerRef.current);
      }
    };
  }, [initialMessages]);

  const handleQuickReply = (option) => {
    if (usedReplyIds.includes(option.id) || typingName) return;

    const userMsg = {
      id: `user-${option.id}`,
      sender: 'Tum',
      isSelf: true,
      time: '10:48 PM',
      text: option.userMessage,
      replyTo: null,
      forwarded: false,
    };

    setMessages((prev) => [...prev, userMsg]);
    setUsedReplyIds((prev) => [...prev, option.id]);
    setTypingName(option.replySender);

    replyTimerRef.current = setTimeout(() => {
      const relativeMsg = {
        id: `reply-${option.id}`,
        sender: option.replySender,
        tone: option.replyTone,
        isSelf: false,
        time: '10:49 PM',
        text: option.replyText,
        replyTo: { sender: 'Tum', text: option.userMessage },
        forwarded: false,
      };
      setMessages((prev) => [...prev, relativeMsg]);
      setTypingName('');
      requestAnimationFrame(() => {
        threadEndRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      });
    }, 650);
  };

  const memberLine =
    participants.length > 0
      ? participants.join(', ')
      : 'Bua Ji, Mamaji, Dadi Ji, Tau Ji';

  return (
    <section
      className="wa-phone"
      aria-label="Fake Family WhatsApp Group Conversation"
    >
      <div className="wa-phone__header">
        <div className="wa-phone__group-badge" aria-hidden="true">
          F
        </div>
        <div className="wa-phone__group-meta">
          <div className="wa-phone__group-name">Hum Saath Saath Hain</div>
          <div className="wa-phone__members">
            {typingName ? `${typingName} typing...` : memberLine}
          </div>
        </div>
        <span className="wa-phone__unread">LIVE CHAT</span>
      </div>

      <div className="wa-phone__thread">
        <div className="wa-date-pill">AAJ RAAT KA GROUP CHAT</div>

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`wa-bubble ${
              msg.isSelf ? 'wa-bubble--self' : 'wa-bubble--other'
            }`}
          >
            {!msg.isSelf && (
              <div className={`wa-bubble__sender wa-bubble__sender--${msg.tone}`}>
                {msg.sender}
              </div>
            )}

            {msg.forwarded && (
              <div className="wa-bubble__forwarded">
                Forwarded many times
              </div>
            )}

            {msg.replyTo && (
              <div className="wa-bubble__quote">
                <strong>{msg.replyTo.sender}</strong>
                <span>{msg.replyTo.text}</span>
              </div>
            )}

            <p className="wa-bubble__text">{msg.text}</p>

            <div className="wa-bubble__time">
              <span>{msg.time}</span>
              {msg.isSelf && <span className="wa-ticks">✓✓</span>}
            </div>
          </div>
        ))}

        {typingName && (
          <div className="wa-typing">{typingName} typing kar rahe hain…</div>
        )}
        <div ref={threadEndRef} />
      </div>

      {quickReplies.length > 0 && (
        <div className="wa-phone__composer">
          <span className="wa-phone__composer-label">
            Group mein reply try karo:
          </span>
          <div className="wa-phone__replies">
            {quickReplies.map((option) => {
              const isSent = usedReplyIds.includes(option.id);
              return (
                <button
                  key={option.id}
                  type="button"
                  className={`wa-reply-btn ${isSent ? 'wa-reply-btn--sent' : ''}`}
                  disabled={isSent || Boolean(typingName)}
                  onClick={() => handleQuickReply(option)}
                >
                  {isSent ? `✓ Bheja: ${option.userLabel}` : option.userLabel}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

export default WhatsAppMockup;
