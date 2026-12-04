import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { TEMPLATES } from "@/lib/templates";

interface TemplateGenerationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  planId: string;
  planTitle: string;
}

export const TemplateGenerationDialog = ({ 
  open, 
  onOpenChange, 
  planId, 
  planTitle 
}: TemplateGenerationDialogProps) => {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  // Reset when dialog closes
  useEffect(() => {
    if (!open) {
      setSelectedTemplate(null);
    }
  }, [open]);

  const handleGenerate = () => {
    // For now, just close the dialog - actual generation logic can be added later
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Generate Template</DialogTitle>
          <DialogDescription>
            Please select a template from the below options. Each contains a pre-selected set of question and answers from Te Aronga.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <Label className="text-sm font-medium">Template Type</Label>
          <RadioGroup 
            value={selectedTemplate || ""} 
            onValueChange={setSelectedTemplate}
            className="space-y-2"
          >
            {TEMPLATES.map(({ id, label, initials, colorClass }) => (
              <div key={id} className="flex items-center space-x-2">
                <RadioGroupItem value={id} id={`template-${id}`} />
                <Label
                  htmlFor={`template-${id}`}
                  className="text-sm font-normal cursor-pointer flex items-center gap-2"
                >
                  <span
                    className={`inline-flex items-center justify-center rounded px-1.5 py-0.5 text-[10px] font-bold leading-none tracking-wide ${colorClass}`}
                    aria-hidden="true"
                  >
                    {initials}
                  </span>
                  {label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button 
            onClick={handleGenerate} 
            disabled={!selectedTemplate}
          >
            Generate Template
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
