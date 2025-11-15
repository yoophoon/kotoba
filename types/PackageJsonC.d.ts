import { PackageJson} from 'type-fest'



declare global {
  interface WindowEventMap {
    callTreeViewMenu: CustomEvent<Omit<I_DataSpaceMenuContext,"open">>;
    callTreeViewUpdate: CustomEvent<{updateExpansion: boolean}>;
    callDataPresentation: CustomEvent<{itemId:string}>;
  }
  type PackageJsonC = PackageJson & {
    viteConfig:{
      // /** 自定义数据 */
      // /** config数据 */
      publicDir: string | false,
      server: {
        host: string,
        port: number,
        open: string,
        userManager: string
      },
      buildDir:{
        electron: string,
        pages: string,
      },
      plugins: string[],
    },
    electron:{
      main: string,
      preload: string,
    },
    nodemoConfig:{
      watch: string[],
      ext: string,
      ignore: string[],
    }
  }
}