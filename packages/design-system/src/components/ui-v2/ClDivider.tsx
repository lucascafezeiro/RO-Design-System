/**
 * ClDivider — wrapper de Divider do PrimeReact
 * Defaults: className="my-2"
 */
import React from "react";
import { Divider as PrimeDivider, type DividerProps } from "primereact/divider";

export function ClDivider({ className = "my-2", ...props }: DividerProps) {
  return <PrimeDivider className={className} {...props} />;
}
