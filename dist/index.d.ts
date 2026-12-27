// Generated from brand/brand.json.
export type BrandColor = "blue" | "pink" | "yellow" | "ink";
export type Token = "ink" | "muted" | "page" | "surface" | "tint" | "line" | "edge" | "action" | "action-hover" | "on-action" | "link" | "danger" | "danger-tint" | "ok";
export type LogoName = "logo" | "logo-dark" | "logo-bw" | "logo-bw-dark" | "icon" | "icon-dark" | "icon-bw" | "icon-bw-dark";
export declare const colors: Record<BrandColor, string>;
/** Cyan, magenta, yellow and black in percent. */
export declare const print: { profile: string } & Record<BrandColor, [number, number, number, number]>;
export declare const themes: Record<"light" | "dark", Record<Token, string>>;
export declare const fonts: Record<"heading" | "body", string>;
export declare const shape: Record<"control" | "control-touch" | "radius-field" | "radius-button" | "radius-panel", string>;
/** Logos as SVG text, for emails, PDFs and components. */
export declare const logos: Record<LogoName, string>;
