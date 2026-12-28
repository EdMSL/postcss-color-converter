import type { Plugin } from 'postcss';

declare function colorConverter(options: colorConverter.Options): Plugin;

declare namespace colorConverter {
  const postcss: true;

  type ColorFormat = 'hex' | 'rgb' | 'hsl' | 'oklab' | 'oklch' | 'keyword';

  interface Options {
    outputColorFormat: ColorFormat;
    alwaysAlpha?: boolean;
    ignore?: ColorFormat[];
  }
}

export = colorConverter;
