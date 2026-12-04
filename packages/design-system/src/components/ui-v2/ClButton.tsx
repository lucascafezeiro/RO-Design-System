/**
 * ClButton — wrapper de Button do PrimeReact
 * Defaults: type="button" (evita submit acidental em formulários)
 */
import React from "react";
import { Button as PrimeButton, type ButtonProps } from "primereact/button";

export function ClButton({ type = "button", className = "", ...props }: ButtonProps) {
  return <PrimeButton type={type} className={`cl-button ${className}`} {...props} />;
}
