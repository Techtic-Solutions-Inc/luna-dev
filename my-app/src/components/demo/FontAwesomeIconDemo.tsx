import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCoffee } from '@fortawesome/free-solid-svg-icons';

export function FontAwesomeIconDemo() {
  return (
    <p aria-label="Font Awesome demo">
      <FontAwesomeIcon icon={faCoffee} aria-hidden /> Font Awesome is installed and rendering.
    </p>
  );
}
