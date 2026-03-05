import { useMutation } from "@tanstack/react-query";
import { api, type SubmissionInput, type SubmissionResponse } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useCreateSubmission() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: SubmissionInput) => {
      const res = await fetch(api.submissions.create.path, {
        method: api.submissions.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to submit. Please try again.");
      }
      
      return await res.json() as SubmissionResponse;
    },
    onSuccess: () => {
      toast({
        title: "SubhanAllah! 🌙",
        description: "Your recitation has been successfully submitted.",
        variant: "default",
        className: "bg-primary text-primary-foreground border-none",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Submission Failed",
        description: error.message,
        variant: "destructive",
      });
    }
  });
}
