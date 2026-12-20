import { useEffect } from 'react';

export default function useDocumentTitle(title, description) {
  useEffect(() => {
    const base = 'Dhruv Alati';
    document.title = title ? `${title} | ${base}` : `${base} | Aspiring AI/ML & Software Developer`;

    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute('content', description);
      }
    }
  }, [title, description]);
}
