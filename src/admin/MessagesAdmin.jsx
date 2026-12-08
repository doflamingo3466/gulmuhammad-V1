import { useEffect, useState } from 'react';
export default function MessagesAdmin() {
  const [messages, setMessages] = useState([]);
  useEffect(() => {
    try {
      setMessages(JSON.parse(localStorage.getItem('gm-contact-messages') || '[]'));
    } catch {
      setMessages([]);
    }
  }, []);
  function removeMessage(id) {
    const nextMessages = messages.filter(message => message.id !== id);
    localStorage.setItem('gm-contact-messages', JSON.stringify(nextMessages));
    setMessages(nextMessages);
  }
  return (
    <div className="admin-content">
      <div className="admin-page-title">
        <div>
          <h1>Contact Messages</h1>
          <p>Messages submitted through the customer contact form.</p>
        </div>
        <span className="admin-count">{messages.length} MESSAGES</span>
      </div>
      <section className="admin-panel table-panel">
        <div className="panel-heading">
          <h2>Customer enquiries</h2>
        </div>
        {messages.length ? (
          <div className="admin-message-list">
            {messages.map(message => (
              <article className="admin-message" key={message.id}>
                <div className="admin-message-head">
                  <div>
                    <b>{message.subject}</b>
                    <small>
                      {message.name} · {message.email}
                    </small>
                  </div>
                  <button className="table-action danger" onClick={() => removeMessage(message.id)}>
                    Delete
                  </button>
                </div>
                <p>{message.message}</p>
                <small>{new Date(message.date).toLocaleString()}</small>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">No customer messages have been received yet.</div>
        )}
      </section>
    </div>
  );
}
