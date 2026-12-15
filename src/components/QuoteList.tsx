"use client";
import {
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
  type ReactNode,
} from "react";
import { ClipboardList, Plus, Trash2, X, Check } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { quote } from "@/lib/links";

type Line = { name: string; qty: number };
type ListActions = {
  lines: Line[];
  add: (item: string) => void;
  open: () => void;
};
const ListContext = createContext<ListActions | null>(null);
const storageKey = "ainmex.parts.v1";
function useList() {
  const list = useContext(ListContext);
  if (!list) throw new Error("Parts list is unavailable");
  return list;
}
export function QuoteProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [lines, set] = useState<Line[]>([]);
  const path = usePathname();
  const [notice, announce] = useState("");
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(
        sessionStorage.getItem(storageKey) || "null",
      );
      if (
        Array.isArray(saved) &&
        saved.every(
          (l) =>
            l &&
            typeof l.name === "string" &&
            Number.isSafeInteger(l.qty) &&
            l.qty > 0,
        )
      ) {
        const id = requestAnimationFrame(() => set(saved));
        return () => cancelAnimationFrame(id);
      }
    } catch {
      /* Browsers can disable tab storage. */
    }
  }, []);
  function save(next: Line[]) {
    set(next);
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      /* Keep the list in React for this visit. */
    }
  }
  function open() {
    ref.current?.showModal();
  }
  function add(item: string) {
    const name = item.trim();
    if (!name) return;
    if (!lines.some((l) => l.name.toLowerCase() === name.toLowerCase())) {
      save([...lines, { name, qty: 1 }]);
      announce(name + " added to your parts list");
    }
    open();
  }
  return (
    <ListContext.Provider value={{ lines, add, open }}>
      {children}
      <dialog
        ref={ref}
        className="partsDialog"
        aria-labelledby="parts-title"
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        <div>
          <div className="row spread">
            <h2 id="parts-title">Parts list</h2>
            <button
              aria-label="Close parts list"
              onClick={() => ref.current?.close()}
            >
              <X />
            </button>
          </div>
          <p>
            Add equipment or part numbers for one quote. Your list stays in this
            browser tab.
          </p>
          <form
            className="addLine"
            onSubmit={(e) => {
              e.preventDefault();
              const input = e.currentTarget.elements.namedItem(
                "part",
              ) as HTMLInputElement;
              if (
                lines.some(
                  (l) =>
                    l.name.toLowerCase() === input.value.trim().toLowerCase(),
                )
              ) {
                announce(
                  "Already on your list. You can change the quantity below.",
                );
                return;
              }
              add(input.value);
              input.value = "";
            }}
          >
            <input
              name="part"
              required
              pattern={".*\\S.*"}
              maxLength={90}
              aria-label="Item or part number"
              placeholder="Item or part number"
            />
            <button className="btn small">
              Add <Plus />
            </button>
          </form>
          <span role="status" className="listStatus">
            {notice}
          </span>
          {lines.map((l) => (
            <div className="lineItem" key={l.name}>
              <strong>{l.name}</strong>
              <label>
                Qty
                <input
                  aria-label={"Quantity for " + l.name}
                  type="number"
                  min={1}
                  max={999999}
                  inputMode="numeric"
                  defaultValue={l.qty}
                  onBlur={(e) => {
                    e.target.value = String(l.qty);
                  }}
                  onChange={(e) => {
                    if (!e.target.value) return;
                    const qty = Math.max(
                      1,
                      Math.min(999999, Math.floor(Number(e.target.value))),
                    );
                    save(lines.map((row) => (row === l ? { ...l, qty } : row)));
                    announce("");
                  }}
                />
              </label>
              <button
                aria-label={"Remove " + l.name}
                onClick={() => {
                  save(lines.filter((row) => row !== l));
                  announce(l.name + " removed");
                }}
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          <div className="actions">
            {!!lines.length &&
              (path === "/contact" ? (
                <a
                  className="btn"
                  href="#enquiry"
                  onClick={() => ref.current?.close()}
                >
                  Return to enquiry
                </a>
              ) : (
                <Link
                  className="btn"
                  href={quote}
                  onClick={() => ref.current?.close()}
                >
                  Prepare quote request
                </Link>
              ))}
            <Link
              href="/products"
              className="lineLink"
              onClick={() => ref.current?.close()}
            >
              Browse products
            </Link>
          </div>
        </div>
      </dialog>
    </ListContext.Provider>
  );
}
export function PartsButton() {
  const { lines, open } = useList();
  return (
    <button
      className="partsButton"
      aria-label={"Open parts list, " + lines.length + " items"}
      aria-haspopup="dialog"
      onClick={open}
    >
      <ClipboardList size={21} />
      {lines.length > 0 && <span>{lines.length}</span>}
    </button>
  );
}
export function AddPart({ item }: { item: string }) {
  const { lines, add } = useList();
  const added = lines.some((l) => l.name.toLowerCase() === item.toLowerCase());
  return (
    <button
      type="button"
      className="addPart"
      aria-label={
        (added ? "View in parts list, " : "Add to parts list, ") + item
      }
      onClick={() => add(item)}
    >
      {added ? <Check size={16} /> : <Plus size={16} />}
      {added ? "On list" : "Add to list"}
    </button>
  );
}
export function useParts() {
  return useList()
    .lines.map((l) => l.qty + " × " + l.name)
    .join("\n");
}
export function ListSummary() {
  const { lines, open } = useList();
  return (
    <div className="summary">
      <button type="button" onClick={open}>
        <ClipboardList size={17} />
        {lines.length ? "Edit parts list" : "Add parts and quantities"}
        <Plus size={16} />
      </button>
      {lines.map((l) => (
        <div key={l.name}>
          {l.qty} × {l.name}
        </div>
      ))}
    </div>
  );
}
