/**
 * ClInputText — wrapper de InputText do PrimeReact
 * Defaults: className="w-full" para ocupar o espaço do container
 */
import React from "react";
import { InputText as PrimeInputText, type InputTextProps } from "primereact/inputtext";

export function ClInputText({ className = "", ...props }: InputTextProps) {
  return <PrimeInputText className={`cl-input ${className}`} {...props} />;
}
