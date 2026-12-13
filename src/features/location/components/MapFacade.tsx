"use client";

import { useState } from "react";

import { PinIcon } from "@/components/ui/icons";

import styles from "./Location.module.css";

interface MapFacadeProps {
  embedUrl: string;
  title: string;
}

/** Loads Google Maps only on request: keeps the page fast and avoids third-party cookies on load. */
export function MapFacade({ embedUrl, title }: MapFacadeProps) {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return <iframe className={styles.map} src={embedUrl} title={title} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />;
  }

  return (
    <div className={styles.facade}>
      <span className={styles.facadePin} aria-hidden="true">
        <PinIcon />
      </span>
      <button type="button" className="btn btn--ghost" onClick={() => setLoaded(true)}>
        Mostrar o mapa aqui
      </button>
      <p className={styles.facadeNote}>O mapa é do Google e só carrega quando você pedir.</p>
    </div>
  );
}
