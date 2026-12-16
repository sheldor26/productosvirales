"use client";

import { useEffect } from "react";
import { PINTEREST_LINKS } from "@/data/pinterest-links";

const KEY = "from_pinterest";

/**
 * Si la visita llegó desde un pin, cambia el link meli.la por su versión con
 * etiqueta "pinterest" justo cuando la persona lo toca. Un link sin versión
 * cargada queda como está. El origen se recuerda en sessionStorage (solo esa
 * pestaña), por si navega a otra página antes de comprar.
 *
 * Montar ANTES de AffiliateTracker, para que el evento registre el link final.
 */
export function PinterestTag() {
  useEffect(() => {
    let fromPinterest =
      new URLSearchParams(window.location.search).get("utm_source") === "pinterest";
    try {
      if (fromPinterest) sessionStorage.setItem(KEY, "1");
      else fromPinterest = sessionStorage.getItem(KEY) === "1";
    } catch {
      // sin sessionStorage vale solo para la carga actual
    }
    if (!fromPinterest) return;

    function retag(event: Event) {
      const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]");
      if (!link) return;
      const next = PINTEREST_LINKS[link.getAttribute("href") ?? ""];
      if (next) link.href = next;
    }

    // pointerdown cubre mouse y dedo antes de abrir; click cubre el teclado;
    // auxclick y contextmenu, abrir en otra pestaña.
    const events = ["pointerdown", "click", "auxclick", "contextmenu"];
    events.forEach((name) => document.addEventListener(name, retag, { capture: true }));
    return () =>
      events.forEach((name) => document.removeEventListener(name, retag, { capture: true }));
  }, []);

  return null;
}
