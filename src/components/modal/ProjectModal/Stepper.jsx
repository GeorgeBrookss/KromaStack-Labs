import { Fragment } from 'react';
import Icon from '../../ui/Icon/Icon.jsx';
import styles from './Stepper.module.css';

/** Indicador de etapas do modal. `current` é o índice da etapa ativa (steps.length = concluído). */
export default function Stepper({ steps, current }) {
  return (
    <ol className={styles.stepper}>
      {steps.map((step, i) => {
        const state = i < current ? 'done' : i === current ? 'active' : 'pending';
        return (
          <Fragment key={step.id}>
            {i > 0 && <li className={styles.line} data-done={i <= current} aria-hidden="true" />}
            <li className={styles.step} data-state={state} aria-current={state === 'active' ? 'step' : undefined}>
              <span className={styles.dot}>
                {state === 'done' ? <Icon name="check" size={16} /> : i + 1}
              </span>
              <span className={styles.label}>
                {step.label}
                {state === 'done' && <span className="sr-only"> (concluída)</span>}
              </span>
            </li>
          </Fragment>
        );
      })}
    </ol>
  );
}
