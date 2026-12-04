/**
 * ClTextarea — wrapper de InputTextarea do PrimeReact
 * Defaults: autoResize=true, className="w-full"
 */
import React from "react";
import { InputTextarea as PrimeInputTextarea, type InputTextareaProps } from "primereact/inputtextarea";

export function ClTextarea({ autoResize = true, className = "", ...props }: InputTextareaProps) {
  return <PrimeInputTextarea autoResize={autoResize} className={`cl-textarea ${className}`} {...props} />;
}
