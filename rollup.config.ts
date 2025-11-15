import typescript from 'rollup-plugin-typescript2'

export default {
	input: ['src/electron/main.ts', 'src/electron/preload.ts'],
	output: {
    dir: 'dist-electron'
  },
	plugins: [
    typescript({tsconfig: './tsconfig.rollup.json'})
  ],
  watch:{
    clearScreen: true,
  }
};