import type { Meta, StoryObj } from '@storybook/angular';
import { Angu } from './angu';
import { expect } from 'storybook/test';

const meta: Meta<Angu> = {
  component: Angu,
  title: 'Angu',
};
export default meta;

type Story = StoryObj<Angu>;

export const Primary: Story = {
  args: {},
};

export const Heading: Story = {
  args: {},
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/angu/gi)).toBeTruthy();
  },
};
