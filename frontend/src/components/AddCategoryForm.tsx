/**
 * Form component for adding/editing expenses
 */

import React from "react";
import { NewCategoryFormData } from "../types";
import { EXPENSE_CATEGORIES } from "../constants/categories";
import { TextField, SelectBox, Button } from "../vibes";
import { useNewCategoryForm } from "../hooks/useNewCategoryForm";

interface NewCategoryFormProps {
  initialData?: Partial<NewCategoryFormData>;
  onSubmit: (data: NewCategoryFormData) => Promise<void>;
  onCancel?: () => void;
  submitLabel?: string;
}

export function AddCategoryForm({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = "Add Category",
}: NewCategoryFormProps) {
  const { formData, errors, isSubmitting, handleChange, handleSubmit } =
    useNewCategoryForm({
      initialData,
      onSubmit,
    });

  const formStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  };

  const buttonGroupStyle: React.CSSProperties = {
    display: "flex",
    gap: "0.5rem",
    marginTop: "0.5rem",
  };

  const categoryOptions = EXPENSE_CATEGORIES.map((category) => ({
    value: category,
    label: category,
  }));

  return (
    <form onSubmit={handleSubmit} style={formStyle}>

      <TextField
        label="Category"
        type="text"
        placeholder="Add New Category"
        value={formData.category}
        onChange={(e) => handleChange("category", e.target.value)}
        error={errors.category}
        fullWidth
        required
      />

      
      <div style={buttonGroupStyle}>
        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
          fullWidth
        >
          {isSubmitting ? "Submitting..." : submitLabel}
        </Button>
        {onCancel && (
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
