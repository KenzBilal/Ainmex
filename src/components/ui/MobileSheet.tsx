"use client";

import React from "react";
import { Drawer } from "vaul";
import { X } from "lucide-react";

type MobileSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  headerAction?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  maxHeightClass?: string;
};

/** Accessible Vaul bottom sheet with drag-to-close handle and safe-area footer. */
export default function MobileSheet({
  open,
  onOpenChange,
  title,
  description,
  headerAction,
  footer,
  children,
  maxHeightClass = "max-h-[88dvh]",
}: MobileSheetProps) {
  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className="mobile-sheet-overlay" />
        <Drawer.Content className={`mobile-sheet-content ${maxHeightClass}`}>
          <div className="mobile-sheet-handle-wrap" aria-hidden="true">
            <span className="mobile-sheet-handle" />
          </div>

          <div className="mobile-sheet-header">
            <div className="mobile-sheet-title-group">
              <Drawer.Title className="mobile-sheet-title">{title}</Drawer.Title>
              {description ? (
                <Drawer.Description className="mobile-sheet-description">{description}</Drawer.Description>
              ) : (
                <Drawer.Description className="sr-only">{title}</Drawer.Description>
              )}
            </div>
            <div className="mobile-sheet-header-right">
              {headerAction}
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="mobile-sheet-close"
                aria-label={`Close ${title}`}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mobile-sheet-body">{children}</div>

          {footer && <div className="mobile-sheet-footer">{footer}</div>}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
