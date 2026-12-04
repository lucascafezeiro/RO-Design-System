/**
 * ClDropdown — wrapper de Dropdown do PrimeReact
 * Defaults: className="w-full", showClear=false
 */
import React from "react";
import { Dropdown as PrimeDropdown, type DropdownProps } from "primereact/dropdown";

export function ClDropdown({ className = "", ...props }: DropdownProps) {
  return <PrimeDropdown className={`cl-dropdown ${className}`} {...props} />;
}
