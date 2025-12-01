export interface KnobProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (val: number) => void;
}

export type Page = 'home' | 'features' | 'gallery' | 'specs' | 'support' | 'contact';

export interface NavItem {
  label: string;
  page: Page;
}