/**
 * ClAutoComplete — wrapper de AutoComplete do PrimeReact
 * Defaults: className="w-full", delay=300, minLength=2, forceSelection=false e dropdown=false,
 * para manter o campo como texto livre mesmo quando não houver sugestão.
 */
import React from "react";
import { AutoComplete as PrimeAutoComplete, type AutoCompleteProps } from "primereact/autocomplete";
import { cn } from "@/lib/utils";

export function ClAutoComplete({
  className,
  inputClassName,
  panelClassName,
  delay = 300,
  minLength = 2,
  forceSelection = false,
  dropdown = false,
  scrollHeight = "240px",
  emptyMessage = "Nenhuma sugestão encontrada",
  ...props
}: AutoCompleteProps) {
  return (
    <PrimeAutoComplete
      {...props}
      className={cn("cl-autocomplete w-full", className)}
      inputClassName={cn(inputClassName)}
      panelClassName={cn("cl-autocomplete-panel", panelClassName)}
      delay={delay}
      minLength={minLength}
      forceSelection={forceSelection}
      dropdown={dropdown}
      scrollHeight={scrollHeight}
      emptyMessage={emptyMessage}
    />
  );
}
