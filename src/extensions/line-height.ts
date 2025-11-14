import '@tiptap/extension-text-style';
import { Extension } from '@tiptap/react';

/**
 * Small local types to avoid pulling deep third-party types which can
 * cause "implicitly has an 'any' type" or "Cannot use namespace 'X' as a type".
 */
type LineHeightAttributes = {
  lineHeight?: string;
  [key: string]: any;
};

export const LineHeightExtension = Extension.create({
  name: 'lineHeight',
  addOptions: () => ({
    types: ['paragraph', 'heading'],
    defaultLineHeight: 'normal',
  }),
  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          lineHeight: {
            default: this.options.defaultLineHeight,
            // attributes object for renderHTML
            renderHTML: (attributes: LineHeightAttributes) => {
              if (!attributes.lineHeight) return {};
              return {
                style: `line-height: ${attributes.lineHeight}`,
              };
            },
            // parseHTML receives a DOM element
            parseHTML: (element: HTMLElement) => element.style.lineHeight || this.options.defaultLineHeight,
          },
        },
      },
    ];
  },
  addCommands() {
    return {
      // setLineHeight: typed args, runtime behavior preserved
      setLineHeight:
        (lineHeight: string) =>
        // command param object shape is complex; use `any` here for simplicity
        ({ tr, state, dispatch }: any) => {
          const { selection } = state;
          tr = tr.setSelection(selection);

          const { from, to } = selection;
          // nodesBetween callback: node can be complex — type as any
          state.doc.nodesBetween(from, to, (node: any, pos: number) => {
            if (this.options.types.includes(node.type.name)) {
              tr = tr.setNodeMarkup(pos, undefined, {
                ...node.attrs,
                lineHeight,
              });
            }
          });

          if (dispatch) dispatch(tr);
          return true;
        },

      // unsetLineHeight
      unsetLineHeight:
        () =>
        ({ tr, state, dispatch }: any) => {
          const { selection } = state;
          tr = tr.setSelection(selection);

          const { from, to } = selection;
          state.doc.nodesBetween(from, to, (node: any, pos: number) => {
            if (this.options.types.includes(node.type.name)) {
              tr = tr.setNodeMarkup(pos, undefined, {
                ...node.attrs,
                lineHeight: this.options.defaultLineHeight,
              });
            }
          });

          if (dispatch) dispatch(tr);
          return true;
        },
    };
  },
});
