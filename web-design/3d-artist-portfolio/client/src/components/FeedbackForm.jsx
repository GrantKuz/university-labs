import { useState } from 'react';

export default function FeedbackForm() {
  const [status, setStatus] = useState('');
  const [errors, setErrors] = useState({});

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setStatus('sending');
    setErrors({});

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (response.status === 400 && result.errors) {
        setErrors(result.errors);
        setStatus('invalid');
        return;
      }
      if (!response.ok) throw new Error('Не удалось отправить сообщение.');
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      <fieldset disabled={status === 'sending'}>
        <div className="form-field">
          <label htmlFor="feedback-name">Имя</label>
          <input
            id="feedback-name" name="name" autoComplete="name"
            required minLength={2} maxLength={100}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'feedback-name-error' : undefined}
          />
          {errors.name && <span className="form-error" id="feedback-name-error">{errors.name}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="feedback-email">Email</label>
          <input
            id="feedback-email" name="email" type="email" autoComplete="email"
            required maxLength={254}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'feedback-email-error' : undefined}
          />
          {errors.email && <span className="form-error" id="feedback-email-error">{errors.email}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="feedback-message">Сообщение</label>
          <textarea
            id="feedback-message" name="message" rows={5}
            required minLength={10} maxLength={2000}
            aria-invalid={Boolean(errors.message)}
            aria-describedby="feedback-message-hint feedback-message-error"
          />
          <span className="note" id="feedback-message-hint">От 10 до 2000 символов.</span>
          <span className="form-error" id="feedback-message-error">{errors.message}</span>
        </div>
        <button className="button" type="submit">
          {status === 'sending' ? 'Отправка…' : 'Отправить сообщение'}
        </button>
      </fieldset>
      {status === 'success' && <p className="form-success" role="status">Сообщение отправлено. Спасибо за обращение!</p>}
      {status === 'invalid' && <p className="form-error" role="alert">Проверьте поля формы.</p>}
      {status === 'error' && <p className="form-error" role="alert">Не удалось отправить сообщение. Попробуйте ещё раз.</p>}
    </form>
  );
}
