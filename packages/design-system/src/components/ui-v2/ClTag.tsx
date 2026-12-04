/**
 * ClTag — wrapper de Tag do PrimeReact
 * Passthrough com tipagem centralizada
 */
import React from "react";
import { Tag as PrimeTag, type TagProps } from "primereact/tag";

export type TagSeverityType = "success" | "info" | "warning" | "danger" | "secondary" | "contrast" | null | undefined;

export function ClTag(props: TagProps) {
  return <PrimeTag {...props} />;
}
