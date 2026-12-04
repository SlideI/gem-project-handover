import { HelpCircle } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Label } from "@/components/ui/label";
import { getTemplatesForLabel } from "@/lib/templates";

interface FieldWithPromptProps {
  label: string;
  prompt?: string;
  children: React.ReactNode;
  htmlFor?: string;
}

export const FieldWithPrompt = ({ label, prompt, children, htmlFor }: FieldWithPromptProps) => {
  const templates = getTemplatesForLabel(label);
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <Label htmlFor={htmlFor}>{label}</Label>
        {prompt && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <HelpCircle className="h-4 w-4 text-primary cursor-help" />
              </TooltipTrigger>
              <TooltipContent className="max-w-sm">
                <p className="text-sm">{prompt}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
        <TooltipProvider>
          <div className="flex items-center gap-1">
            {templates.map(({ id, label: tLabel, initials, colorClass }) => (
              <Tooltip key={id}>
                <TooltipTrigger asChild>
                  <span
                    className={`inline-flex items-center justify-center rounded px-1 py-px text-[9px] font-bold leading-none tracking-wide cursor-help opacity-90 ${colorClass}`}
                  >
                    {initials}
                  </span>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="text-xs">Included in: {tLabel}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </TooltipProvider>
      </div>
      {children}
    </div>
  );
};
