export default function SectionTitle({ eyebrow, title, action }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="mb-2 text-sm font-medium text-cangqing dark:text-tianqing">{eyebrow}</p>}
        <h2 className="text-3xl font-semibold tracking-normal text-dailan dark:text-yuebai sm:text-4xl">{title}</h2>
      </div>
      {action}
    </div>
  );
}
