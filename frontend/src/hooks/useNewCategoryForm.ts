/**
 * Custom hook for managing expense form state and validation
 */

import { useState } from "react";
import { NewCategoryFormData } from "../types";

interface UseExpenseFormProps {
  initialData?: Partial<NewCategoryFormData>;
  onSubmit: (data: NewCategoryFormData) => Promise<void>;
}

export function useNewCategoryForm({ initialData, onSubmit }: UseExpenseFormProps) {
  const [formData, setFormData] = useState<NewCategoryFormData>({
    category: initialData?.category || "",
  });

  const [errors, setErrors] = useState<Partial<NewCategoryFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: keyof NewCategoryFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<NewCategoryFormData> = {};

    if (!formData.category) {
      newErrors.category = "Category is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      // Reset form on success
      setFormData({
        category: "",
      });
      setErrors({});
    } catch (error) {
      console.error("Form submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      category: initialData?.category || "",
    });
    setErrors({});
  };

  return {
    formData,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    resetForm,
  };
}
