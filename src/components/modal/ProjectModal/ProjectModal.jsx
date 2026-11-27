import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Button from '../../ui/Button/Button.jsx';
import Icon from '../../ui/Icon/Icon.jsx';
import Stepper from './Stepper.jsx';
import useFocusTrap from '../../../hooks/useFocusTrap.js';
import useBodyScrollLock from '../../../hooks/useBodyScrollLock.js';
import { submitProject } from '../../../services/submitProject.js';
import { projectForm as copy } from '../../../data/content.js';
import styles from './ProjectModal.module.css';

const emptyAnswers = () => Object.fromEntries(copy.steps.map((s) => [s.id, '']));

export default function ProjectModal({ open, onClose }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(emptyAnswers);
  const [showError, setShowError] = useState(false);
  const [status, setStatus] = useState('idle');
  const dialogRef = useRef(null);
  const fieldRef = useRef(null);
  const returnFocusRef = useRef(null);
  const titleId = useId();
  const questionId = useId();
  const errorId = useId();

  useBodyScrollLock(open);
  useFocusTrap(dialogRef, open);

  useEffect(() => {
    if (!open) return undefined;
    returnFocusRef.current = document.activeElement;
    return () => returnFocusRef.current?.focus?.();
  }, [open]);

  useEffect(() => {
    if (open) {
      setStep(0);
      setAnswers(emptyAnswers());
      setShowError(false);
      setStatus('idle');
    }
  }, [open]);

  useEffect(() => {
    if (open && status !== 'sent') fieldRef.current?.focus();
  }, [open, step, status]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const current = copy.steps[step];
  const isLast = step === copy.steps.length - 1;
  const value = answers[current?.id] ?? '';
  const isSent = status === 'sent';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!value.trim()) {
      setShowError(true);
      fieldRef.current?.focus();
      return;
    }
    setShowError(false);
    if (!isLast) {
      setStep((s) => s + 1);
      return;
    }
    setStatus('sending');
    try {
      await submitProject(answers);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  const goBack = () => {
    setShowError(false);
    setStatus('idle');
    setStep((s) => Math.max(0, s - 1));
  };

  return createPortal(
    <div className={styles.overlay} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={dialogRef} className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <header className={styles.header}>
          <h2 id={titleId} className={styles.title}>
            {copy.title}
          </h2>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Fechar">
            <Icon name="close" size={24} />
          </button>
        </header>

        <div className={styles.stepper}>
          <Stepper steps={copy.steps} current={isSent ? copy.steps.length : step} />
        </div>

        {isSent ? (
          <div className={styles.form} role="status">
            <div className={styles.body}>
              <h3 className={styles.question}>{copy.success.title}</h3>
              <p className={styles.successText}>{copy.success.text}</p>
            </div>
            <footer className={styles.footer}>
              <Button variant="outline" className={styles.next} onClick={onClose}>
                {copy.success.close}
              </Button>
            </footer>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.body}>
              <label htmlFor={`campo-${current.id}`} id={questionId} className={styles.question}>
                {current.question}
              </label>
              <textarea
                key={current.id}
                ref={fieldRef}
                id={`campo-${current.id}`}
                name={current.id}
                className={styles.field}
                placeholder={current.placeholder}
                value={value}
                required
                aria-invalid={showError || undefined}
                aria-describedby={showError ? errorId : undefined}
                onChange={(e) => {
                  setAnswers((a) => ({ ...a, [current.id]: e.target.value }));
                  if (showError && e.target.value.trim()) setShowError(false);
                }}
              />
              {showError && (
                <p id={errorId} className={styles.message} role="alert">
                  {copy.required}
                </p>
              )}
              {status === 'failed' && (
                <p className={styles.message} role="alert">
                  {copy.error}
                </p>
              )}
            </div>

            <footer className={styles.footer}>
              {step > 0 && (
                <Button variant="ghost" onClick={goBack} disabled={status === 'sending'}>
                  {copy.back}
                </Button>
              )}
              <Button type="submit" variant="outline" className={styles.next} disabled={status === 'sending'}>
                {isLast ? (status === 'sending' ? copy.sending : copy.submit) : copy.next}
              </Button>
            </footer>
          </form>
        )}
      </div>
    </div>,
    document.body,
  );
}
