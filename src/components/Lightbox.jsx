import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

export default function Lightbox({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="lightbox-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.title}>
      <div className="lightbox-panel" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-head">
          <div>
            <span className="mono-label">{project.index} / {project.imageLabel}</span>
            <h3 className="lightbox-title">{project.title}</h3>
          </div>
          <button type="button" className="lightbox-close" onClick={onClose} aria-label="Close preview">
            <X size={18} />
          </button>
        </div>

        <div className={`lightbox-media ${project.isWebFrame ? '' : 'lightbox-media-chart'}`}>
          <img src={project.image} alt={project.imageAlt} />
        </div>

        <div className="lightbox-foot">
          <p>{project.subtitle}</p>
          <div className="lightbox-actions">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="pill-link pill-link-dark">
                Live Site <ArrowUpRight size={14} />
              </a>
            )}
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="pill-link">
              {project.repoLabel} <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
