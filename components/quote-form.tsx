"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { useQuoteSelection } from "./quote-selection";
import styles from "./quote-form.module.css";

type Props = { email: string; products: string[] };

const units = ["unit", "set", "pair", "box", "carton", "case"];

function formatRequest(form: FormData, rows: number[]) {
  const value = (key: string) => String(form.get(key) ?? "").trim();
  const items = rows.map((id, index) => {
    const quantity = value(`qty-${id}`);
    const unit = value(`unit-${id}`);
    const suffix = Number(quantity) === 1 ? "" : unit === "box" ? "es" : "s";
    return `${index + 1}. ${value(`item-${id}`)} — ${quantity} ${unit}${suffix}`;
  });
  const wholesale = value("purchase") === "Wholesale";

  return [
    "Hello WATI Trading,",
    `I’d like a ${wholesale ? "wholesale" : "retail"} quote for delivery to ${value("destination")}.`,
    items.join("\r\n"),
    value("notes"),
    wholesale
      ? "Please include pricing, minimum quantities, packing details, and estimated lead times."
      : "Please confirm pricing, availability, and the estimated delivery date.",
    `Thank you,\r\n${value("name")}\r\n${value("email")}`,
  ]
    .filter(Boolean)
    .join("\r\n\r\n");
}

function Preview({
  text,
  email,
  onEdit,
}: {
  text: string;
  email: string;
  onEdit: () => void;
}) {
  const [status, setStatus] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const draft = useRef<HTMLTextAreaElement>(null);
  const body = encodeURIComponent(text);
  const mailto = `mailto:${email}?subject=Quote%20request&body=${body}`;

  useEffect(() => {
    heading.current?.focus();
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Request copied to the clipboard.");
    } catch {
      draft.current?.focus();
      draft.current?.select();
      setStatus(
        "Copy the selected text using your device’s Copy command, or download the file.",
      );
    }
  }

  return (
    <div className={styles.preview}>
      <h2 ref={heading} tabIndex={-1}>
        Review your request
      </h2>
      <p className={styles.note}>
        {email
          ? `Send this draft from your email app, or copy the text into an email to ${email}.`
          : "Copy or download the request to share with your WATI Trading contact. Nothing has been sent."}
      </p>
      <textarea
        ref={draft}
        aria-label="Quote request"
        readOnly
        value={text}
        rows={12}
      />
      <div className={styles.actions}>
        {email && (
          <a href={mailto} className={styles.primary}>
            Open email draft
          </a>
        )}
        <button
          type="button"
          className={email ? styles.secondary : styles.primary}
          onClick={copy}
        >
          Copy request
        </button>
        <a
          className={styles.secondary}
          href={`data:text/plain;charset=utf-8,${body}`}
          download="WATI-quote-request.txt"
        >
          Download .txt
        </a>
        <button className={styles.textButton} type="button" onClick={onEdit}>
          Edit details
        </button>
      </div>
      <p className={styles.note} role="status">
        {status}
      </p>
    </div>
  );
}

function PrefilledEditor(props: Props) {
  const params = useSearchParams();
  const { names } = useQuoteSelection();
  const prefill =
    params.has("product") || params.get("type") === "retail"
      ? params.getAll("product")
      : names;
  const initial = [...new Set(prefill)].filter((name) =>
    props.products.includes(name),
  );
  const purchase = params.get("type") === "retail" ? "Retail" : "Wholesale";

  return (
    <Editor
      key={JSON.stringify([purchase, initial])}
      {...props}
      initial={initial}
      purchase={purchase}
    />
  );
}

function Editor({
  email,
  products,
  initial,
  purchase,
}: Props & { initial: string[]; purchase: string }) {
  const [rows, setRows] = useState(() =>
    initial.length ? initial.map((_, index) => index) : [0],
  );
  const [request, setRequest] = useState("");
  const nextId = useRef(rows.length);
  const form = useRef<HTMLFormElement>(null);
  const add = useRef<HTMLButtonElement>(null);

  function addItem() {
    const id = nextId.current++;
    setRows([...rows, id]);
    requestAnimationFrame(() =>
      form.current
        ?.querySelector<HTMLInputElement>(`[name="item-${id}"]`)
        ?.focus(),
    );
  }

  function removeItem(id: number) {
    setRows(rows.filter((row) => row !== id));
    add.current?.focus();
  }

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setRequest(formatRequest(new FormData(event.currentTarget), rows));
  }

  function edit() {
    setRequest("");
    requestAnimationFrame(() => form.current?.querySelector("input")?.focus());
  }

  return (
    <div className={styles.quote}>
      <form
        ref={form}
        method="post"
        onSubmit={prepare}
        hidden={Boolean(request)}
      >
        <div className={styles.pair}>
          <label>
            Name or company
            <input
              required
              name="name"
              autoComplete="name"
              pattern=".*\S.*"
              maxLength={120}
            />
          </label>
          <label>
            Email
            <input
              required
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
            />
          </label>
        </div>
        <datalist id="quote-products">
          {products.map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>
        {rows.map((id, index) => (
          <fieldset key={id} className={styles.pair}>
            <legend className="sr-only">Item {index + 1}</legend>
            <label>
              Product description
              <input
                name={`item-${id}`}
                list="quote-products"
                defaultValue={initial[id] ?? ""}
                required
                pattern=".*\S.*"
                maxLength={180}
                placeholder="e.g. 30W USB-C charger"
              />
            </label>
            <div className={styles.amount}>
              <label>
                Quantity
                <input
                  name={`qty-${id}`}
                  required
                  type="number"
                  inputMode="numeric"
                  min="1"
                  step="1"
                />
              </label>
              <label>
                Unit
                <select name={`unit-${id}`}>
                  {units.map((unit) => (
                    <option key={unit} value={unit}>
                      {unit.slice(0, 1).toUpperCase() + unit.slice(1)}
                    </option>
                  ))}
                </select>
              </label>
              {rows.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeItem(id)}
                  className={styles.remove}
                  aria-label={`Remove item ${index + 1}`}
                  title="Remove item"
                >
                  <svg
                    width="18"
                    height="18"
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 5l14 14M5 19 19 5" />
                  </svg>
                </button>
              )}
            </div>
          </fieldset>
        ))}
        <button
          type="button"
          ref={add}
          className={styles.textButton}
          onClick={addItem}
        >
          <svg
            width="17"
            height="17"
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
          >
            <path d="M12 3v18M3 12h18" />
          </svg>
          Add another item
        </button>
        <div className={styles.pair}>
          <label>
            Purchase type
            <select name="purchase" defaultValue={purchase}>
              <option>Wholesale</option>
              <option>Retail</option>
            </select>
          </label>
          <label>
            Delivery destination
            <input
              required
              name="destination"
              pattern=".*\S.*"
              maxLength={140}
              placeholder="City and country"
            />
          </label>
        </div>
        <label>
          Specifications and timing (optional)
          <textarea
            name="notes"
            rows={3}
            maxLength={1800}
            placeholder="Models, colors, packaging and preferred delivery date"
          />
        </label>
        <div className={styles.submit}>
          <button type="submit" className={styles.primary}>
            Prepare request
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 12h16m-7-7 7 7-7 7" />
            </svg>
          </button>
          <p className={styles.note}>
            This creates a draft in your browser. Nothing is sent automatically.
          </p>
        </div>
      </form>
      {request && <Preview text={request} email={email} onEdit={edit} />}
    </div>
  );
}

export function QuoteForm(props: Props) {
  return (
    <Suspense
      fallback={
        <noscript>
          Enable JavaScript to prepare a quote request in your browser.
        </noscript>
      }
    >
      <PrefilledEditor {...props} />
    </Suspense>
  );
}
