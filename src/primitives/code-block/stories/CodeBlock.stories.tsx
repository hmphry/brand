import type { Meta, StoryObj } from '@storybook/react';
import { CodeBlock } from '../code-block';
import { codeBlockLanguages } from '../types';

const htmlSample = `<button
  class="trigger"
  popovertarget="save-tip"
  aria-describedby="save-tip"
  style="anchor-name: --save"
>
  Save
</button>
<span
  id="save-tip"
  popover="hint"
  role="tooltip"
  class="tooltip"
>
  Saves your draft
</span>
`;

const cssSample = `.tooltip {
  position: absolute;
  position-anchor: --save;
  top: anchor(bottom);
  left: anchor(center);
  translate: -50% 0.5rem;
}
`;

const jsSample = `const tip = document.querySelector('[role="tooltip"]');
tip?.showPopover();
`;

const meta = {
  title: 'Primitives/CodeBlock',
  component: CodeBlock,
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    language: {
      control: 'select',
      options: codeBlockLanguages,
    },
    children: { control: 'text' },
  },
  args: {
    language: 'xml',
    children: htmlSample,
  },
} satisfies Meta<typeof CodeBlock>;

export default meta;

type Story = StoryObj<typeof meta>;

export const HtmlTooltip: Story = {
  name: 'HTML (tooltip)',
  args: {
    language: 'xml',
    children: htmlSample,
  },
};

export const Css: Story = {
  args: {
    language: 'css',
    children: cssSample,
  },
};

export const Javascript: Story = {
  args: {
    language: 'javascript',
    children: jsSample,
  },
};
