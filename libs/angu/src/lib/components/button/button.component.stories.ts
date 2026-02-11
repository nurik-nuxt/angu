import type { Meta, StoryObj } from '@storybook/angular';
import { AnguButtonComponent } from './button.component';

// Метаданные компонента
const meta: Meta<AnguButtonComponent> = {
  title: 'UI/Button', // Категория в меню
  component: AnguButtonComponent,
  tags: ['autodocs'], // Авто-генерация страницы документации
  argTypes: {
    variant: {
      options: ['solid', 'outline', 'ghost', 'link'],
      control: { type: 'select' }, // Выпадающий список
    },
    size: {
      options: ['sm', 'md', 'lg'],
      control: { type: 'radio' }, // Радио-кнопки
    },
    color: {
      options: ['primary', 'black', 'white'],
      control: { type: 'select' },
    },
  },
};

export default meta;
type Story = StoryObj<AnguButtonComponent>;

// История по умолчанию (Primary)
export const Primary: Story = {
  args: {
    variant: 'solid',
    size: 'md',
    color: 'primary',
    // children передаются через ng-content, в Storybook это делается так:
    /* @ts-ignore: Storybook hack for ng-content */
    innerHTML: 'Click me',
  },
  render: (args) => ({
    props: args,
    template: `<angu-btn [variant]="variant" [size]="size" [color]="color">Button</angu-btn>`,
  }),
};

// История для варианта Outline
export const Outline: Story = {
  args: {
    ...Primary.args,
    variant: 'outline',
  },
  render: (args) => ({
    props: args,
    template: `<angu-btn variant="outline">Outline</angu-btn>`,
  }),
};
