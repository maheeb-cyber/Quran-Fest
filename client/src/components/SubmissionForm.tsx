import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { submitFormSchema } from "@shared/schema";
import type { SubmissionInput } from "@shared/routes";
import { useCreateSubmission } from "@/hooks/use-submissions";
import { AudioInput } from "./AudioInput";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const CLASSES = ["5", "6", "7", "8", "9", "10"];
const SECTIONS = ["Palash", "Shapla", "Shayma", "Doel", "Jamuna", "Bongshi"];

export function SubmissionForm() {
  const { mutate: submit, isPending } = useCreateSubmission();
  
  const form = useForm<SubmissionInput>({
    resolver: zodResolver(submitFormSchema),
    defaultValues: {
      name: "",
      studentClass: "5",
      section: "Palash",
      roll: undefined as any,
      email: "",
      description: "",
      audioData: "",
    }
  });

  const onSubmit = (data: SubmissionInput) => {
    submit(data, {
      onSuccess: () => {
        form.reset();
      }
    });
  };

  const wordCount = form.watch("description")?.trim().split(/\s+/).filter(w => w.length > 0).length || 0;
  const isOverWords = wordCount > 200;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 relative">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-primary font-bold">Full Name</Label>
          <Input 
            id="name" 
            placeholder="Abdullah Al-Mahdi" 
            {...form.register("name")}
            className="bg-black/40 border-primary/30 focus-visible:ring-primary h-12 rounded-xl text-base text-white placeholder:text-slate-500"
          />
          {form.formState.errors.name && (
            <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-primary font-bold">Email Address</Label>
          <Input 
            id="email" 
            type="email" 
            placeholder="student@example.com" 
            {...form.register("email")}
            className="bg-black/40 border-primary/30 focus-visible:ring-primary h-12 rounded-xl text-base text-white placeholder:text-slate-500"
          />
          {form.formState.errors.email && (
            <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <Label className="text-primary font-bold">Class</Label>
          <div className="grid grid-cols-3 gap-2">
            {CLASSES.map((cls) => (
              <label key={cls} className="cursor-pointer">
                <input 
                  type="radio" 
                  value={cls} 
                  className="peer sr-only" 
                  {...form.register("studentClass")}
                />
                <div className="rounded-lg border-2 border-primary/20 bg-black/40 py-2 text-center text-sm font-semibold text-slate-400 peer-checked:border-primary peer-checked:bg-primary/20 peer-checked:text-primary transition-all hover:border-primary/50">
                  {cls}
                </div>
              </label>
            ))}
          </div>
          {form.formState.errors.studentClass && (
            <p className="text-sm text-destructive">{form.formState.errors.studentClass.message}</p>
          )}
        </div>

        <div className="space-y-3">
          <Label className="text-primary font-bold">Section</Label>
          <div className="grid grid-cols-3 gap-2">
            {SECTIONS.map((sec) => (
              <label key={sec} className="cursor-pointer">
                <input 
                  type="radio" 
                  value={sec} 
                  className="peer sr-only" 
                  {...form.register("section")}
                />
                <div className="rounded-lg border-2 border-primary/20 bg-black/40 py-2 text-center text-sm font-semibold text-slate-400 peer-checked:border-primary peer-checked:bg-primary/20 peer-checked:text-primary transition-all hover:border-primary/50">
                  {sec}
                </div>
              </label>
            ))}
          </div>
          {form.formState.errors.section && (
            <p className="text-sm text-destructive">{form.formState.errors.section.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="roll" className="text-primary font-bold">Roll Number</Label>
        <Input 
          id="roll" 
          type="number" 
          placeholder="e.g. 15" 
          {...form.register("roll", { valueAsNumber: true })}
          className="bg-black/40 border-primary/30 focus-visible:ring-primary h-12 rounded-xl text-base text-white placeholder:text-slate-500 max-w-[200px]"
        />
        {form.formState.errors.roll && (
          <p className="text-sm text-destructive">{form.formState.errors.roll.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-end">
          <Label htmlFor="description" className="text-primary font-bold">About Your Recitation</Label>
          <span className={cn("text-xs font-mono font-medium", isOverWords ? "text-destructive" : "text-primary/70")}>
            {wordCount} / 200 words
          </span>
        </div>
        <Textarea 
          id="description" 
          placeholder="Share your feelings about this Surah, or any details about your recitation style..." 
          {...form.register("description")}
          className="bg-black/40 border-primary/30 focus-visible:ring-primary min-h-[120px] rounded-xl resize-none text-base text-white placeholder:text-slate-500"
        />
        {form.formState.errors.description && (
          <p className="text-sm text-destructive">{form.formState.errors.description.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label className="text-primary font-bold text-lg border-b border-primary/10 pb-2 block">
          Your Audio Submission
        </Label>
        <AudioInput 
          value={form.watch("audioData")} 
          onChange={(val) => form.setValue("audioData", val || "", { shouldValidate: true })}
          error={form.formState.errors.audioData?.message}
        />
      </div>

      <div className="pt-4">
        <Button 
          type="submit" 
          disabled={isPending || isOverWords}
          className="w-full h-14 text-lg font-bold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300"
        >
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-6 w-6 animate-spin" />
              Submitting...
            </>
          ) : (
            "Submit Recitation"
          )}
        </Button>
      </div>
    </form>
  );
}
