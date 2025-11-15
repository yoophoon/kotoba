interface T_TreeItem {
  id: string,
  itemData?: T_ItemData, 
  parent?: T_TreeItem|T_TopTreeItem, 
  type:T_ItemType, 
  label:string, 
  children?:T_TreeItem[],
  util: I_TreeUtil,
  date: Date,
}

interface T_TopTreeItem extends T_TreeItem {
  type: T_ItemType |'user'|'favorite'|'recently',
  children: (T_TreeItem|T_TopTreeItem)[],
  expansion:string[],
  focus: string,
}

interface I_TreeUtil {
  addItem: (itemId:string, newItem:T_TreeItem, level:'bro'|'sub'='sub')=>boolean,
  deleteItem: (itemId:string)=> boolean,
  renameItem: (itemId:string, newName:string)=>boolean
}

type T_ItemData = I_CollectionWord | I_CollectionSentence | I_CollectionArticle | I_CollectionError

type T_ItemType = 'word' | 'sentence' | 'article' | 'dir' | 'error'

interface I_CollectionItem {
  id: string,
  /** 记录相对于用户根目录的各层级路径，元素为空则表示这个 item 要删除 
   *  除文件夹外的路劲最后一级应该为CollectionItem.id
   *  程序允许word、sentence、article同名，但不允许同名的word、sentence、article
  */
  path: string[],
  title: string,
  type: T_ItemType,
  date: Date,
}

interface I_CollectionMedia {
  /** 应当是根目录路的相对路径，方便关联引用其他collection的媒体文件 */
  path: string,
  /** start 应该大于或等于0，小于零会被认为是0 */
  start: number,
  /** end为-1时，媒体将从 start 播放至结束 */
  end: number,
  /** 是否为相对路径，方便处理app目录之外的媒体文件 */
  isRelativepath: boolean = true
}

interface I_CollectionError extends I_CollectionItem {
  type: 'error',
}

interface I_CollectionWordAccent{
  type: string,
  values: string[],
}

/**collectionItem的type: 单词、句子、文章，这四种类型不能创建子项，以id名为文件夹独立保存
 * 单词项
 */
interface I_CollectionWord extends I_CollectionItem  {
  type: "word",
  word: string,
  /** 单词的意思 */
  language: string,
  categories: string[],
  meanings: I_CollectionWordMeaning[],
  showAccent?: boolean,
  /** 单词发音，可能是多音字 */
  accent?: I_CollectionWordAccent[],
  /** 单词的媒体文件，一般是音频 */
  media?: I_CollectionMedia,
  /**只允许上下级关联，如 单词<->句子、句子<->文章；不能单词直接关联文章，这样文章会产生太多关联索引，
   * 如果单词有关联句子，最好选择带媒体文件的句子，否则可以在 meanings 属性里添加例句 */
  related?: (I_CollectionWord | I_CollectionWordMeaning)[],
}

/** 单词的意义 */
interface I_CollectionWordMeaning {
  id: string,
  /** 译文 */
  translation: string,
  /** 例句，这里用句子的数据类型，可以选择时候加入collection */
  egSentences?: ({translation:string,sentence:string})[],
}

/** 句子 */
interface I_CollectionSentence extends I_CollectionItem  {
  type: "sentence",
  sentence: string,
  /** 句子的语义一般是明确的即选择一种较为正确的翻译 */
  translation: string,
  /**划分句子的组成成分，使用 \n 划分主句成分，使用 \t 划分从句成分，注音方式参考anki注音即 空格+被注音文字+[注音]，如 お 父[とう]さん
   * 数组的每个元素代表句子的变化阶段 */
  consistOf?: I_CollectionSentenceConsistOf[],
  media?: I_CollectionMedia,
  /**只允许上下级关联，如 单词<->句子、句子<->文章；不能单词直接关联文章，这样文章会产生太多关联索引  
   * 如果存在关联文章，则尝试用文章页面显示该句子  
   * 关联带媒体的文章则显示除标题外还附加开始时间和结束时间，关联不带媒体的文章则只显示标题  
   * 关联单词则仅显示翻译和读音 */
  related?: string[][],
}


interface I_CollectionSentenceConsistOf {
  /** 组成成分1\n组成成分2\t组成成分2 花子[はなこ] */
  text: string,
  /** 笔记也应当采用同样的方式进行拆分 */
  note: string,
}

/**文章附加媒体打算支持mp3,wav,mp4,flv
 * 打算支持点击句子播放对应时间段的视频
 * 可能会把视频文件转码并复制到程序的子目录
 */
interface I_CollectionArticle extends I_CollectionItem {
  type: 'article',
  article: string,
  contents: I_CollectionArticleContent[],
  media?: I_CollectionMedia,
  /** 只允许上下级关联，如 单词<->句子、句子<->文章；不能单词直接关联文章，这样文章会产生太多关联索引 */
  related?: string[],
}

interface I_CollectionArticleContent extends I_CollectionSentence {
  /** 存在媒体文件时，开始和结束时间才有用 */
  start?: Date,
  end?: Date,
  /**媒体与文本实现单词对齐，MFA
   * 后面实现，
   */
  wordsByTime?: string,
}

