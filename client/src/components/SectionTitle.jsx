const SectionTitle = ({ eyebrow, title, body }) => (
  <div className="section-title">
    {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
    <h2>{title}</h2>
    {body ? <p>{body}</p> : null}
  </div>
);

export default SectionTitle;
