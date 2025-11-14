import '@tiptap/extension-text-style';
import { Extension } from '@tiptap/react';

/**
 * Small local types to avoid pulling complicated third-party types that
 * can cause "Cannot use namespace 'X' as a type" in some setups.
 */
type TextStyleAttributes = {
  fontSize?: string | null;
  [key: string]: any;
};

export const FontSizeExtension = Extension.create({
  name: 'fontSize',
  addOptions: () => ({
    types: ['textStyle'],
  }),
  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          fontSize: {
            default: null,
            // parseHTML receives a DOM Element — type explicitly as HTMLElement
            parseHTML: (element: HTMLElement): string | null => {
              const v = element.style.fontSize;
              return v ? v : null;
            },
            // attributes is the attributes object for the mark/node
            renderHTML: (attributes: TextStyleAttributes) => {
              if (!attributes.fontSize) return {};
              return {
                style: `font-size: ${attributes.fontSize}`,
              };
            },
          },
        },
      },
    ];
  },
  addCommands() {
    return {
      setFontSize:
        (fontSize: string) =>
        // the callback receives an object with `chain` among other props.
        // We type it as `any` to avoid pulling deep library types.
        ({ chain }: any) => {
          return (chain as any)().setMark('textStyle', { fontSize }).run();
        },
      unsetFontSize:
        () =>
        ({ chain }: any) => {
          return (chain as any)().setMark('textStyle', { fontSize: null }).removeEmptyTextStyle().run();
        },
    };
  },
});
