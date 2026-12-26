import { createGlobalTheme, createThemeContract } from '@vanilla-extract/css';
import { tokens, type Tokens } from './tokens';

export const theme: ReturnType<typeof createThemeContract<Tokens>> = createThemeContract(tokens);

createGlobalTheme(':root', theme, tokens);
