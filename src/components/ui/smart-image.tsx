import * as React from "react";

import { cn } from "@/lib/utils";

type SmartImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  /** Подпись для мягкой заглушки, если фото не загрузилось. */
  fallbackLabel?: string;
};

/**
 * Картинка с мягким появлением и пастельной заглушкой.
 * Если внешнее фото не загрузилось (нет сети, заблокирован CDN) —
 * вместо «битой» иконки остаётся аккуратный градиент в тон палитре.
 */
export function SmartImage({
  className,
  fallbackLabel,
  alt = "",
  onLoad,
  onError,
  ...props
}: SmartImageProps) {
  const [status, setStatus] = React.useState<"loading" | "ready" | "error">(
    "loading",
  );

  return (
    <span className="absolute inset-0 block overflow-hidden bg-gradient-to-br from-powder via-cream to-blush">
      {status === "error" ? (
        <span className="flex h-full w-full items-center justify-center px-6 text-center font-display text-lg italic text-cocoa/70">
          {fallbackLabel ?? alt}
        </span>
      ) : (
        <img
          {...props}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={(event) => {
            setStatus("ready");
            onLoad?.(event);
          }}
          onError={(event) => {
            setStatus("error");
            onError?.(event);
          }}
          className={cn(
            "h-full w-full object-cover transition-all duration-700 ease-out",
            status === "ready" ? "opacity-100 blur-0" : "opacity-0 blur-md",
            className,
          )}
        />
      )}
    </span>
  );
}
