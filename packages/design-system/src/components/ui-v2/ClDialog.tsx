/**
 * ClDialog — wrapper de Dialog do PrimeReact
 * Defaults: draggable=false, resizable=false, modal=true
 * Padrão de descarte: ao fechar (X, Esc ou clique no overlay) com alterações
 * não salvas, pede confirmação antes de chamar `onHide`.
 */
import React, { useEffect, useRef, useState } from "react";
import { Dialog as PrimeDialog, type DialogProps } from "primereact/dialog";
import { ClButton } from "./ClButton";

export type ClDialogProps = Omit<DialogProps, "footer"> & {
  /** Pede confirmação antes de descartar alterações. Padrão: true. */
  confirmarDescarte?: boolean;
  /** Força o estado "tem alterações". Quando definido, sobrepõe a detecção automática. */
  alteracoesPendentes?: boolean;
  /** Texto da confirmação de descarte. */
  mensagemDescarte?: string;
  /** Rótulo do botão que confirma o descarte. */
  rotuloDescartar?: string;
  /** Rótulo do botão que mantém o diálogo aberto. */
  rotuloContinuarEditando?: string;
  /** Footer fixo ou função que recebe `solicitarFechamento` (já com a confirmação de descarte). */
  footer?: React.ReactNode | ((solicitarFechamento: () => void) => React.ReactNode);
};

export function ClDialog({
  draggable = false,
  resizable = false,
  modal = true,
  className = "",
  confirmarDescarte = true,
  alteracoesPendentes,
  mensagemDescarte = "Os dados preenchidos serão descartados. Deseja fechar mesmo assim?",
  rotuloDescartar = "Descartar",
  rotuloContinuarEditando = "Continuar editando",
  footer,
  children,
  visible,
  onHide,
  closeOnEscape,
  ...props
}: ClDialogProps) {
  const alteradoRef = useRef(false);
  const [confirmacaoAberta, setConfirmacaoAberta] = useState(false);

  useEffect(() => {
    if (!visible) return;
    alteradoRef.current = false;
    setConfirmacaoAberta(false);
  }, [visible]);

  const marcarAlterado = () => {
    alteradoRef.current = true;
  };

  const solicitarFechamento = () => {
    if (!onHide) return;
    const temAlteracoes = alteracoesPendentes ?? alteradoRef.current;
    if (confirmarDescarte && temAlteracoes) {
      setConfirmacaoAberta(true);
      return;
    }
    onHide();
  };

  const descartar = () => {
    setConfirmacaoAberta(false);
    onHide?.();
  };

  const footerRenderizado = typeof footer === "function"
    ? () => footer(solicitarFechamento)
    : footer;

  return (
    <>
      <PrimeDialog
        draggable={draggable}
        resizable={resizable}
        modal={modal}
        className={`cl-dialog ${className}`}
        visible={visible}
        onHide={solicitarFechamento}
        closeOnEscape={confirmacaoAberta ? false : closeOnEscape}
        footer={footerRenderizado}
        {...props}
      >
        <div onChangeCapture={marcarAlterado} onInputCapture={marcarAlterado}>
          {children}
        </div>
      </PrimeDialog>

      <PrimeDialog
        header="Descartar alterações?"
        visible={confirmacaoAberta}
        modal
        draggable={false}
        resizable={false}
        className="cl-dialog"
        style={{ width: 440, maxWidth: "calc(100vw - 2rem)" }}
        onHide={() => setConfirmacaoAberta(false)}
        footer={(
          <div className="flex flex-wrap justify-end gap-2">
            <ClButton
              label={rotuloContinuarEditando}
              severity="secondary"
              outlined
              onClick={() => setConfirmacaoAberta(false)}
            />
            <ClButton
              label={rotuloDescartar}
              severity="danger"
              onClick={descartar}
            />
          </div>
        )}
      >
        <p className="text-sm text-foreground">{mensagemDescarte}</p>
      </PrimeDialog>
    </>
  );
}
