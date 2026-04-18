import { useState } from "react";
import type { ContactFormData } from "../types";

interface UseContactReturn {
  submit: (data: ContactFormData) => Promise<void>;
  isSubmitting: boolean;
  isSuccess: boolean;
  isError: boolean;
  reset: () => void;
}

export function useContact(): UseContactReturn {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);

  const submit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setIsError(false);
    setIsSuccess(false);
    try {
      // Backend actor call would go here when backend bindings are available
      // await actor.submitContact({ ...data });
      await new Promise((resolve) => setTimeout(resolve, 800));
      console.log("Contact form submitted:", data);
      setIsSuccess(true);
    } catch {
      setIsError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const reset = () => {
    setIsSuccess(false);
    setIsError(false);
  };

  return { submit, isSubmitting, isSuccess, isError, reset };
}
