import { createGlobalTheme, createThemeContract } from '@vanilla-extract/css';
import tokens from './tokens';

export const theme: ReturnType<typeof createThemeContract<typeof tokens>> =
  createThemeContract(tokens);

createGlobalTheme(':root', theme, tokens);
