import { control } from "@/components/forms/Field";
import { cn } from "@/lib/cn";
import { photoCategories, type PhotoCategory } from "@/lib/data";

export const categoryName = (slug: PhotoCategory) => photoCategories.find((s) => s.slug === slug)?.title ?? slug;

export function CategorySelect<T extends PhotoCategory>({
  id,
  options,
  value,
  onChange,
  className,
  disabled,
}: {
  id: string;
  /** The categories to choose from: every photo category, or only the services. */
  options: { slug: T; title: string }[];
  value: T;
  onChange: (slug: T) => void;
  className?: string;
  disabled?: boolean;
}) {
  return (
    <select
      id={id}
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value as T)}
      className={cn(control, "h-10 border-border pr-8", className)}
    >
      {options.map((s) => (
        <option key={s.slug} value={s.slug}>
          {s.title}
        </option>
      ))}
    </select>
  );
}
