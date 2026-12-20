/**
 * HSK 3.0 grammar catalogue, levels 1–6.
 * Contains taxonomy/content fields only; example sentences are intentionally excluded.
 * Source basis: 2025 HSK syllabus (published Nov 2025; effective Jul 2026),
 * mirrored in chelsea6502/hsk-2025-data/grammar.tsv.
 * Official syllabus portal: https://www.chinesetest.cn/syllabus
 */
export type GrammarCatalogItem = {
  id: string;
  level: number;
  content: string;
  group: string;
  category: string;
  detail: string;
};

export const grammarCatalog: GrammarCatalogItem[] = [
  {
    "id": "hsk1-001",
    "level": 1,
    "content": "小—、第—",
    "group": "语素",
    "category": "前缀",
    "detail": ""
  },
  {
    "id": "hsk1-002",
    "level": 1,
    "content": "—们、—边",
    "group": "语素",
    "category": "后缀",
    "detail": ""
  },
  {
    "id": "hsk1-003",
    "level": 1,
    "content": "上、下、里、外、前、后",
    "group": "词类",
    "category": "名词",
    "detail": "方位名词"
  },
  {
    "id": "hsk1-004",
    "level": 1,
    "content": "会、能",
    "group": "词类",
    "category": "动词",
    "detail": "能愿动词"
  },
  {
    "id": "hsk1-005",
    "level": 1,
    "content": "想、要",
    "group": "词类",
    "category": "动词",
    "detail": "能愿动词"
  },
  {
    "id": "hsk1-006",
    "level": 1,
    "content": "可以",
    "group": "词类",
    "category": "动词",
    "detail": "能愿动词"
  },
  {
    "id": "hsk1-007",
    "level": 1,
    "content": "看病、睡觉、说话、上课、下课、上班、下班、生病",
    "group": "词类",
    "category": "动词",
    "detail": "离合词"
  },
  {
    "id": "hsk1-008",
    "level": 1,
    "content": "多、多少、几、哪、哪儿、哪里、哪些、什么、谁、怎么、怎么样",
    "group": "词类",
    "category": "代词",
    "detail": "疑问代词"
  },
  {
    "id": "hsk1-009",
    "level": 1,
    "content": "我、你、您、他、她、我们、你们、他们、她们、它、它们、大家",
    "group": "词类",
    "category": "代词",
    "detail": "人称代词"
  },
  {
    "id": "hsk1-010",
    "level": 1,
    "content": "这、那、这儿、那儿、这里、那里、这些、那些、有的、这个、那个、有些",
    "group": "词类",
    "category": "代词",
    "detail": "指示代词"
  },
  {
    "id": "hsk1-011",
    "level": 1,
    "content": "一、二/两、三、四、五、六、七、八、九、零、十、百、半、千",
    "group": "词类",
    "category": "数词",
    "detail": ""
  },
  {
    "id": "hsk1-012",
    "level": 1,
    "content": "专用名量词：本、个、家、口、块、件、只、元",
    "group": "词类",
    "category": "量词",
    "detail": "名量词"
  },
  {
    "id": "hsk1-013",
    "level": 1,
    "content": "借用名量词：杯",
    "group": "词类",
    "category": "量词",
    "detail": "名量词"
  },
  {
    "id": "hsk1-014",
    "level": 1,
    "content": "日、号、岁、点、分、年、天",
    "group": "词类",
    "category": "量词",
    "detail": "时量词"
  },
  {
    "id": "hsk1-015",
    "level": 1,
    "content": "非常、很、太、真、有（一）点儿",
    "group": "词类",
    "category": "副词",
    "detail": "程度副词"
  },
  {
    "id": "hsk1-016",
    "level": 1,
    "content": "都1",
    "group": "词类",
    "category": "副词",
    "detail": "范围副词"
  },
  {
    "id": "hsk1-017",
    "level": 1,
    "content": "在、正在",
    "group": "词类",
    "category": "副词",
    "detail": "时间副词"
  },
  {
    "id": "hsk1-018",
    "level": 1,
    "content": "再1",
    "group": "词类",
    "category": "副词",
    "detail": "频率副词"
  },
  {
    "id": "hsk1-019",
    "level": 1,
    "content": "还1、也",
    "group": "词类",
    "category": "副词",
    "detail": "关联副词"
  },
  {
    "id": "hsk1-020",
    "level": 1,
    "content": "不、没（有）、不要",
    "group": "词类",
    "category": "副词",
    "detail": "否定副词"
  },
  {
    "id": "hsk1-021",
    "level": 1,
    "content": "在",
    "group": "词类",
    "category": "介词",
    "detail": "引出时间、处所"
  },
  {
    "id": "hsk1-022",
    "level": 1,
    "content": "和1、对",
    "group": "词类",
    "category": "介词",
    "detail": "引出对象"
  },
  {
    "id": "hsk1-023",
    "level": 1,
    "content": "和2",
    "group": "词类",
    "category": "连词",
    "detail": "连接词语或短语"
  },
  {
    "id": "hsk1-024",
    "level": 1,
    "content": "的1",
    "group": "词类",
    "category": "助词",
    "detail": "结构助词"
  },
  {
    "id": "hsk1-025",
    "level": 1,
    "content": "了1",
    "group": "词类",
    "category": "助词",
    "detail": "动态助词"
  },
  {
    "id": "hsk1-026",
    "level": 1,
    "content": "吧1、了2 、吗、呢1、呢2、呢3",
    "group": "词类",
    "category": "助词",
    "detail": "语气助词"
  },
  {
    "id": "hsk1-027",
    "level": 1,
    "content": "喂",
    "group": "词类",
    "category": "叹词",
    "detail": ""
  },
  {
    "id": "hsk1-028",
    "level": 1,
    "content": "联合短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "基本结构类型"
  },
  {
    "id": "hsk1-029",
    "level": 1,
    "content": "偏正短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "基本结构类型"
  },
  {
    "id": "hsk1-030",
    "level": 1,
    "content": "动宾短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "基本结构类型"
  },
  {
    "id": "hsk1-031",
    "level": 1,
    "content": "主谓短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "基本结构类型"
  },
  {
    "id": "hsk1-032",
    "level": 1,
    "content": "数量短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "其他结构类型"
  },
  {
    "id": "hsk1-033",
    "level": 1,
    "content": "介宾短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "其他结构类型"
  },
  {
    "id": "hsk1-034",
    "level": 1,
    "content": "方位短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "其他结构类型"
  },
  {
    "id": "hsk1-035",
    "level": 1,
    "content": "名词、代词或名词性短语作主语",
    "group": "句子成分",
    "category": "主语",
    "detail": ""
  },
  {
    "id": "hsk1-036",
    "level": 1,
    "content": "名词、代词、数词或数量短语作谓语",
    "group": "句子成分",
    "category": "谓语",
    "detail": ""
  },
  {
    "id": "hsk1-037",
    "level": 1,
    "content": "动词或动词性短语、形容词或形容词性短语作谓语",
    "group": "句子成分",
    "category": "谓语",
    "detail": ""
  },
  {
    "id": "hsk1-038",
    "level": 1,
    "content": "名词、代词或名词性短语作宾语",
    "group": "句子成分",
    "category": "宾语",
    "detail": ""
  },
  {
    "id": "hsk1-039",
    "level": 1,
    "content": "名词性词语、形容词性短语、数量短语作定语",
    "group": "句子成分",
    "category": "定语",
    "detail": ""
  },
  {
    "id": "hsk1-040",
    "level": 1,
    "content": "副词、形容词作状语",
    "group": "表示时间、处所的词语作状语",
    "category": "句子成分",
    "detail": "状语"
  },
  {
    "id": "hsk1-041",
    "level": 1,
    "content": "动词+动量补语",
    "group": "句子成分",
    "category": "补语",
    "detail": "数量补语1"
  },
  {
    "id": "hsk1-042",
    "level": 1,
    "content": "主谓句1：动词谓语句",
    "group": "句子的类型",
    "category": "句型",
    "detail": "单句"
  },
  {
    "id": "hsk1-043",
    "level": 1,
    "content": "主谓句2：形容词谓语句",
    "group": "句子的类型",
    "category": "句型",
    "detail": "单句"
  },
  {
    "id": "hsk1-044",
    "level": 1,
    "content": "主谓句3：名词谓语句",
    "group": "句子的类型",
    "category": "句型",
    "detail": "单句"
  },
  {
    "id": "hsk1-045",
    "level": 1,
    "content": "非主谓句",
    "group": "句子的类型",
    "category": "句型",
    "detail": "单句"
  },
  {
    "id": "hsk1-046",
    "level": 1,
    "content": "",
    "group": "句子的类型",
    "category": "句类",
    "detail": "陈述句"
  },
  {
    "id": "hsk1-047",
    "level": 1,
    "content": "是非问句",
    "group": "句子的类型",
    "category": "句类",
    "detail": "疑问句"
  },
  {
    "id": "hsk1-048",
    "level": 1,
    "content": "特指问句",
    "group": "句子的类型",
    "category": "句类",
    "detail": "疑问句"
  },
  {
    "id": "hsk1-049",
    "level": 1,
    "content": "正反问句",
    "group": "句子的类型",
    "category": "句类",
    "detail": "疑问句"
  },
  {
    "id": "hsk1-050",
    "level": 1,
    "content": "",
    "group": "句子的类型",
    "category": "句类",
    "detail": "祈使句"
  },
  {
    "id": "hsk1-051",
    "level": 1,
    "content": "",
    "group": "句子的类型",
    "category": "句类",
    "detail": "感叹句"
  },
  {
    "id": "hsk1-052",
    "level": 1,
    "content": "表示等同或类属",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“是”字句1"
  },
  {
    "id": "hsk1-053",
    "level": 1,
    "content": "表示领有",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“有”字句1"
  },
  {
    "id": "hsk1-054",
    "level": 1,
    "content": "所处+是+名词",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "存现句1"
  },
  {
    "id": "hsk1-055",
    "level": 1,
    "content": "处所+有+数量短语+名词",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "存现句1"
  },
  {
    "id": "hsk1-056",
    "level": 1,
    "content": "前后动作先后发生，后一动作是前一动作的目的",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "连动句1"
  },
  {
    "id": "hsk1-057",
    "level": 1,
    "content": "前一动作是后一动作的方式",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "连动句1"
  },
  {
    "id": "hsk1-058",
    "level": 1,
    "content": "主语+动词+宾语1+宾语2",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "双宾语句1"
  },
  {
    "id": "hsk1-059",
    "level": 1,
    "content": "",
    "group": "句子的类型",
    "category": "复句",
    "detail": "不用关联词语的复句"
  },
  {
    "id": "hsk1-060",
    "level": 1,
    "content": "……，也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "并列复句"
  },
  {
    "id": "hsk1-061",
    "level": 1,
    "content": "……，还……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "并列复句"
  },
  {
    "id": "hsk1-062",
    "level": 1,
    "content": "用动态助词“了1”表示",
    "group": "动作的态",
    "category": "",
    "detail": "完成态"
  },
  {
    "id": "hsk1-063",
    "level": 1,
    "content": "用语气助词“了2”表示",
    "group": "动作的态",
    "category": "",
    "detail": "变化态"
  },
  {
    "id": "hsk1-064",
    "level": 1,
    "content": "……在/正在+动词",
    "group": "动作的态",
    "category": "",
    "detail": "进行态"
  },
  {
    "id": "hsk1-065",
    "level": 1,
    "content": "……在/正在+动词……+呢",
    "group": "动作的态",
    "category": "",
    "detail": "进行态"
  },
  {
    "id": "hsk1-066",
    "level": 1,
    "content": "……呢",
    "group": "动作的态",
    "category": "",
    "detail": "进行态"
  },
  {
    "id": "hsk1-067",
    "level": 1,
    "content": "钱数表示法",
    "group": "特殊表达法",
    "category": "数的表达法",
    "detail": ""
  },
  {
    "id": "hsk1-068",
    "level": 1,
    "content": "序数表达法1：第+数词",
    "group": "特殊表达法",
    "category": "数的表达法",
    "detail": ""
  },
  {
    "id": "hsk1-069",
    "level": 1,
    "content": "年、月、日、星期表示法",
    "group": "特殊表达法",
    "category": "时间表示法",
    "detail": ""
  },
  {
    "id": "hsk1-070",
    "level": 1,
    "content": "钟点表示法",
    "group": "特殊表达法",
    "category": "时间表示法",
    "detail": ""
  },
  {
    "id": "hsk2-071",
    "level": 2,
    "content": "面",
    "group": "语素",
    "category": "后缀",
    "detail": ""
  },
  {
    "id": "hsk2-072",
    "level": 2,
    "content": "左、右",
    "group": "词类",
    "category": "名词",
    "detail": "方位名词"
  },
  {
    "id": "hsk2-073",
    "level": 2,
    "content": "AA、A一A、A了A、ABAB",
    "group": "词类",
    "category": "动词",
    "detail": "动词重叠"
  },
  {
    "id": "hsk2-074",
    "level": 2,
    "content": "可能",
    "group": "词类",
    "category": "动词",
    "detail": "能愿动词"
  },
  {
    "id": "hsk2-075",
    "level": 2,
    "content": "帮忙、游泳、跳舞、跑步",
    "group": "词类",
    "category": "动词",
    "detail": "离合词"
  },
  {
    "id": "hsk2-076",
    "level": 2,
    "content": "为什么",
    "group": "词类",
    "category": "代词",
    "detail": "疑问代词"
  },
  {
    "id": "hsk2-077",
    "level": 2,
    "content": "自己",
    "group": "词类",
    "category": "代词",
    "detail": "人称代词"
  },
  {
    "id": "hsk2-078",
    "level": 2,
    "content": "那么、那样、这么、这样、每",
    "group": "词类",
    "category": "代词",
    "detail": "指示代词"
  },
  {
    "id": "hsk2-079",
    "level": 2,
    "content": "AA、AABB",
    "group": "词类",
    "category": "形容词",
    "detail": "形容词重叠"
  },
  {
    "id": "hsk2-080",
    "level": 2,
    "content": "万、好多、多",
    "group": "词类",
    "category": "数词",
    "detail": ""
  },
  {
    "id": "hsk2-081",
    "level": 2,
    "content": "专用名量词：条、位、间、名",
    "group": "词类",
    "category": "量词",
    "detail": "名量词"
  },
  {
    "id": "hsk2-082",
    "level": 2,
    "content": "借用名量词：包",
    "group": "词类",
    "category": "量词",
    "detail": "名量词"
  },
  {
    "id": "hsk2-083",
    "level": 2,
    "content": "次",
    "group": "词类",
    "category": "量词",
    "detail": "动量词"
  },
  {
    "id": "hsk2-084",
    "level": 2,
    "content": "多、好、最",
    "group": "词类",
    "category": "副词",
    "detail": "程度副词"
  },
  {
    "id": "hsk2-085",
    "level": 2,
    "content": "一起",
    "group": "词类",
    "category": "副词",
    "detail": "范围副词"
  },
  {
    "id": "hsk2-086",
    "level": 2,
    "content": "还2、已经、有时（候）、快、快要、正",
    "group": "词类",
    "category": "副词",
    "detail": "时间副词"
  },
  {
    "id": "hsk2-087",
    "level": 2,
    "content": "常、经常",
    "group": "词类",
    "category": "副词",
    "detail": "频率副词"
  },
  {
    "id": "hsk2-088",
    "level": 2,
    "content": "别",
    "group": "词类",
    "category": "副词",
    "detail": "否定副词"
  },
  {
    "id": "hsk2-089",
    "level": 2,
    "content": "再2、就1",
    "group": "词类",
    "category": "副词",
    "detail": "关联副词"
  },
  {
    "id": "hsk2-090",
    "level": 2,
    "content": "都2、就2、还是1",
    "group": "词类",
    "category": "副词",
    "detail": "语气副词"
  },
  {
    "id": "hsk2-091",
    "level": 2,
    "content": "从1",
    "group": "词类",
    "category": "介词",
    "detail": "引出时间、处所"
  },
  {
    "id": "hsk2-092",
    "level": 2,
    "content": "往",
    "group": "词类",
    "category": "介词",
    "detail": "引出方向、路径"
  },
  {
    "id": "hsk2-093",
    "level": 2,
    "content": "从2",
    "group": "词类",
    "category": "介词",
    "detail": "引出方向、路径"
  },
  {
    "id": "hsk2-094",
    "level": 2,
    "content": "给",
    "group": "词类",
    "category": "介词",
    "detail": "引出对象"
  },
  {
    "id": "hsk2-095",
    "level": 2,
    "content": "比",
    "group": "词类",
    "category": "介词",
    "detail": "引出对象"
  },
  {
    "id": "hsk2-096",
    "level": 2,
    "content": "跟1",
    "group": "词类",
    "category": "介词",
    "detail": "引出对象"
  },
  {
    "id": "hsk2-097",
    "level": 2,
    "content": "因为1",
    "group": "词类",
    "category": "介词",
    "detail": "引出原因"
  },
  {
    "id": "hsk2-098",
    "level": 2,
    "content": "跟2",
    "group": "词类",
    "category": "连词",
    "detail": "连接词或短语"
  },
  {
    "id": "hsk2-099",
    "level": 2,
    "content": "但、但是、那、虽然、还是2、因为2、所以",
    "group": "词类",
    "category": "连词",
    "detail": "连接分句或者句子"
  },
  {
    "id": "hsk2-100",
    "level": 2,
    "content": "得、地",
    "group": "词类",
    "category": "助词",
    "detail": "结构助词"
  },
  {
    "id": "hsk2-101",
    "level": 2,
    "content": "过",
    "group": "词类",
    "category": "助词",
    "detail": "动态助词"
  },
  {
    "id": "hsk2-102",
    "level": 2,
    "content": "着",
    "group": "词类",
    "category": "助词",
    "detail": "动态助词"
  },
  {
    "id": "hsk2-103",
    "level": 2,
    "content": "呢4、吧2、的2、啊1",
    "group": "词类",
    "category": "助词",
    "detail": "语气助词"
  },
  {
    "id": "hsk2-104",
    "level": 2,
    "content": "动补短语1",
    "group": "短语",
    "category": "结构类型",
    "detail": "基本结构类型"
  },
  {
    "id": "hsk2-105",
    "level": 2,
    "content": "“的”字短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "其他结构类型"
  },
  {
    "id": "hsk2-106",
    "level": 2,
    "content": "连谓短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "其他结构类型"
  },
  {
    "id": "hsk2-107",
    "level": 2,
    "content": "兼语短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "其他结构类型"
  },
  {
    "id": "hsk2-108",
    "level": 2,
    "content": "",
    "group": "短语",
    "category": "功能类型",
    "detail": "名词性短语"
  },
  {
    "id": "hsk2-109",
    "level": 2,
    "content": "",
    "group": "短语",
    "category": "功能类型",
    "detail": "动词性短语"
  },
  {
    "id": "hsk2-110",
    "level": 2,
    "content": "",
    "group": "短语",
    "category": "功能类型",
    "detail": "形容词性短语"
  },
  {
    "id": "hsk2-111",
    "level": 2,
    "content": "什么的",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk2-112",
    "level": 2,
    "content": "还是……吧",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk2-113",
    "level": 2,
    "content": "要/快要/就要……了",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk2-114",
    "level": 2,
    "content": "都……了",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk2-115",
    "level": 2,
    "content": "受事主语",
    "group": "句子成分",
    "category": "主语",
    "detail": ""
  },
  {
    "id": "hsk2-116",
    "level": 2,
    "content": "名词性短语作谓语",
    "group": "句子成分",
    "category": "谓语",
    "detail": ""
  },
  {
    "id": "hsk2-117",
    "level": 2,
    "content": "动词或动词性短语、主谓短语作定语",
    "group": "句子成分",
    "category": "定语",
    "detail": ""
  },
  {
    "id": "hsk2-118",
    "level": 2,
    "content": "动词+错/懂/好/会/完",
    "group": "句子成分",
    "category": "补语",
    "detail": "结果补语1"
  },
  {
    "id": "hsk2-119",
    "level": 2,
    "content": "简单趋向补语的趋向意义用法：动词+来/去",
    "group": "句子成分",
    "category": "补语",
    "detail": "趋向补语1"
  },
  {
    "id": "hsk2-120",
    "level": 2,
    "content": "简单趋向补语的趋向意义用法：动词+上/下/进/出/过/回",
    "group": "句子成分",
    "category": "补语",
    "detail": "趋向补语1"
  },
  {
    "id": "hsk2-121",
    "level": 2,
    "content": "复合趋向补语的趋向意义用法：动词+出来/出去/过来/过去/回来/回去/进来/进去/起来/上来/上去/下来/下去",
    "group": "句子成分",
    "category": "补语",
    "detail": "趋向补语1"
  },
  {
    "id": "hsk2-122",
    "level": 2,
    "content": "动词+得+形容词性短语",
    "group": "句子成分",
    "category": "补语",
    "detail": "状态补语1"
  },
  {
    "id": "hsk2-123",
    "level": 2,
    "content": "表示动作持续的时间",
    "group": "句子成分",
    "category": "补语",
    "detail": "数量补语2"
  },
  {
    "id": "hsk2-124",
    "level": 2,
    "content": "形容词+数量补语",
    "group": "句子成分",
    "category": "补语",
    "detail": "数量补语2"
  },
  {
    "id": "hsk2-125",
    "level": 2,
    "content": "主谓句4：主谓谓语句",
    "group": "句子的类型",
    "category": "句型",
    "detail": "单句"
  },
  {
    "id": "hsk2-126",
    "level": 2,
    "content": "用“还是”连接的选择问句",
    "group": "句子的类型",
    "category": "句类",
    "detail": "疑问句"
  },
  {
    "id": "hsk2-127",
    "level": 2,
    "content": "用“别”的祈使句",
    "group": "句子的类型",
    "category": "句类",
    "detail": "祈使句"
  },
  {
    "id": "hsk2-128",
    "level": 2,
    "content": "表示说明或特征",
    "group": "句子的类型",
    "category": "特殊句式",
    "detail": "“是”字句2"
  },
  {
    "id": "hsk2-129",
    "level": 2,
    "content": "表示达到",
    "group": "句子的类型",
    "category": "特殊句式",
    "detail": "“有”字句2"
  },
  {
    "id": "hsk2-130",
    "level": 2,
    "content": "处所+动词+着(+数量短语)+名词",
    "group": "句子的类型",
    "category": "特殊句式",
    "detail": "存现句2"
  },
  {
    "id": "hsk2-131",
    "level": 2,
    "content": "A比B+形容词",
    "group": "句子的类型",
    "category": "特殊句式",
    "detail": "比较句1"
  },
  {
    "id": "hsk2-132",
    "level": 2,
    "content": "A比B+形容词+数量补语/程度补语",
    "group": "句子的类型",
    "category": "特殊句式",
    "detail": "比较句1"
  },
  {
    "id": "hsk2-133",
    "level": 2,
    "content": "A有/没有B（+这么/那么）+形容词",
    "group": "句子的类型",
    "category": "特殊句式",
    "detail": "比较句1"
  },
  {
    "id": "hsk2-134",
    "level": 2,
    "content": "A比B+动词+得+形容词/A+动词+得+比+B+形容词",
    "group": "句子的类型",
    "category": "特殊句式",
    "detail": "比较句1"
  },
  {
    "id": "hsk2-135",
    "level": 2,
    "content": "强调时间、地点、方式、动作者",
    "group": "句子的类型",
    "category": "特殊句式",
    "detail": "“是……的”句1"
  },
  {
    "id": "hsk2-136",
    "level": 2,
    "content": "表使令：主语+请/叫/让……+宾语1+动词+宾语2",
    "group": "句子的类型",
    "category": "特殊句式",
    "detail": "兼语句1"
  },
  {
    "id": "hsk2-137",
    "level": 2,
    "content": "主语+动词+给+宾语1+宾语2",
    "group": "句子的类型",
    "category": "特殊句式",
    "detail": "双宾语句2"
  },
  {
    "id": "hsk2-138",
    "level": 2,
    "content": "（是）……，还是……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "选择复句"
  },
  {
    "id": "hsk2-139",
    "level": 2,
    "content": "虽然……，但是……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "转折复句"
  },
  {
    "id": "hsk2-140",
    "level": 2,
    "content": "因为……，所以……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "因果复句"
  },
  {
    "id": "hsk2-141",
    "level": 2,
    "content": "一……就……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "紧缩复句"
  },
  {
    "id": "hsk2-142",
    "level": 2,
    "content": "动词+着：表示状态的持续",
    "group": "动作的态",
    "category": "",
    "detail": "持续态"
  },
  {
    "id": "hsk2-143",
    "level": 2,
    "content": "动词+着：表示动作的持续",
    "group": "动作的态",
    "category": "",
    "detail": "持续态"
  },
  {
    "id": "hsk2-144",
    "level": 2,
    "content": "用动态助词“过”表示",
    "group": "动作的态",
    "category": "",
    "detail": "经历态"
  },
  {
    "id": "hsk2-145",
    "level": 2,
    "content": "序数表示法2：数词+量词",
    "group": "特殊表达法",
    "category": "数的表达法",
    "detail": ""
  },
  {
    "id": "hsk2-146",
    "level": 2,
    "content": "概数表达法1：用“几”表示概数",
    "group": "特殊表达法",
    "category": "数的表达法",
    "detail": ""
  },
  {
    "id": "hsk2-147",
    "level": 2,
    "content": "概数表达法1：数词+多+量词",
    "group": "特殊表达法",
    "category": "数的表达法",
    "detail": ""
  },
  {
    "id": "hsk2-148",
    "level": 2,
    "content": "概数表达法1：数词+量词+多",
    "group": "特殊表达法",
    "category": "数的表达法",
    "detail": ""
  },
  {
    "id": "hsk3-149",
    "level": 3,
    "content": "老—",
    "group": "语素",
    "category": "前缀",
    "detail": ""
  },
  {
    "id": "hsk3-150",
    "level": 3,
    "content": "—家、—子、—员",
    "group": "语素",
    "category": "后缀",
    "detail": ""
  },
  {
    "id": "hsk3-151",
    "level": 3,
    "content": "东、南、西、北、北方、东方、南方、西方、中间",
    "group": "词类",
    "category": "名词",
    "detail": "方位名词"
  },
  {
    "id": "hsk3-152",
    "level": 3,
    "content": "需要、该、应该、愿意、得",
    "group": "词类",
    "category": "动词",
    "detail": "能愿动词"
  },
  {
    "id": "hsk3-153",
    "level": 3,
    "content": "动宾式离合词：放假、见面、结婚、洗澡",
    "group": "词类",
    "category": "动词",
    "detail": "离合词"
  },
  {
    "id": "hsk3-154",
    "level": 3,
    "content": "动补式离合词：打开、看见、离开、完成、分开",
    "group": "词类",
    "category": "动词",
    "detail": "离合词"
  },
  {
    "id": "hsk3-155",
    "level": 3,
    "content": "怎样",
    "group": "词类",
    "category": "代词",
    "detail": "疑问代词"
  },
  {
    "id": "hsk3-156",
    "level": 3,
    "content": "疑问代词的非疑问用法：任指用法：①疑问代词+都……    ②疑问代词+疑问代词",
    "group": "词类",
    "category": "代词",
    "detail": "疑问代词"
  },
  {
    "id": "hsk3-157",
    "level": 3,
    "content": "疑问代词的非疑问用法：不定指用法",
    "group": "词类",
    "category": "代词",
    "detail": "疑问代词"
  },
  {
    "id": "hsk3-158",
    "level": 3,
    "content": "别人、咱们",
    "group": "词类",
    "category": "代词",
    "detail": "人称代词"
  },
  {
    "id": "hsk3-159",
    "level": 3,
    "content": "别的、其他",
    "group": "词类",
    "category": "代词",
    "detail": "指示代词"
  },
  {
    "id": "hsk3-160",
    "level": 3,
    "content": "专用名量词：把、双、张、种、层、封、页、辆、节、所、班、段、头、句公斤、斤、角、毛、刻、米",
    "group": "词类",
    "category": "量词",
    "detail": "名量词"
  },
  {
    "id": "hsk3-161",
    "level": 3,
    "content": "借用名量词：碗、盘",
    "group": "词类",
    "category": "量词",
    "detail": "名量词"
  },
  {
    "id": "hsk3-162",
    "level": 3,
    "content": "口、回、遍、声",
    "group": "词类",
    "category": "量词",
    "detail": "动量词"
  },
  {
    "id": "hsk3-163",
    "level": 3,
    "content": "个个、张张",
    "group": "词类",
    "category": "量词",
    "detail": "量词重叠"
  },
  {
    "id": "hsk3-164",
    "level": 3,
    "content": "比较、还3、更、特别、挺、有些、越、极",
    "group": "词类",
    "category": "副词",
    "detail": "程度副词"
  },
  {
    "id": "hsk3-165",
    "level": 3,
    "content": "就3、一块儿、一共、只、到处、只是",
    "group": "词类",
    "category": "副词",
    "detail": "范围副词"
  },
  {
    "id": "hsk3-166",
    "level": 3,
    "content": "才1、马上、先、一会儿、刚、刚刚、一直",
    "group": "词类",
    "category": "副词",
    "detail": "时间副词"
  },
  {
    "id": "hsk3-167",
    "level": 3,
    "content": "总、总是、又、常常",
    "group": "词类",
    "category": "副词",
    "detail": "频率副词"
  },
  {
    "id": "hsk3-168",
    "level": 3,
    "content": "一边",
    "group": "词类",
    "category": "副词",
    "detail": "关联副词"
  },
  {
    "id": "hsk3-169",
    "level": 3,
    "content": "大概、必须、差不多、一定、好像、几乎",
    "group": "词类",
    "category": "副词",
    "detail": "情态副词"
  },
  {
    "id": "hsk3-170",
    "level": 3,
    "content": "当然、其实、终于、才2、才3、就4",
    "group": "词类",
    "category": "副词",
    "detail": "语气副词"
  },
  {
    "id": "hsk3-171",
    "level": 3,
    "content": "不必、不用",
    "group": "词类",
    "category": "副词",
    "detail": "否定副词"
  },
  {
    "id": "hsk3-172",
    "level": 3,
    "content": "为1、向1、关于",
    "group": "词类",
    "category": "介词",
    "detail": "引出对象"
  },
  {
    "id": "hsk3-173",
    "level": 3,
    "content": "向2",
    "group": "词类",
    "category": "介词",
    "detail": "引出方向、路径"
  },
  {
    "id": "hsk3-174",
    "level": 3,
    "content": "为了、为2",
    "group": "词类",
    "category": "介词",
    "detail": "引出目的、原因"
  },
  {
    "id": "hsk3-175",
    "level": 3,
    "content": "把、被",
    "group": "词类",
    "category": "介词",
    "detail": "引出施事、受事"
  },
  {
    "id": "hsk3-176",
    "level": 3,
    "content": "根据",
    "group": "词类",
    "category": "介词",
    "detail": "引出凭借、依据"
  },
  {
    "id": "hsk3-177",
    "level": 3,
    "content": "或、或者",
    "group": "词类",
    "category": "连词",
    "detail": "连接词或者短语"
  },
  {
    "id": "hsk3-178",
    "level": 3,
    "content": "只有、只要、不但、而且、如果、可1、可是、然后",
    "group": "词类",
    "category": "连词",
    "detail": "连接分句或句子"
  },
  {
    "id": "hsk3-179",
    "level": 3,
    "content": "的话",
    "group": "词类",
    "category": "助词",
    "detail": "其他助词"
  },
  {
    "id": "hsk3-180",
    "level": 3,
    "content": "同位短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "其他结构类型"
  },
  {
    "id": "hsk3-181",
    "level": 3,
    "content": "动补短语2",
    "group": "短语",
    "category": "结构类型",
    "detail": "其他结构类型"
  },
  {
    "id": "hsk3-182",
    "level": 3,
    "content": "数量重叠：数词+量词+数词+量词",
    "group": "短语",
    "category": "结构类型",
    "detail": "其他结构类型"
  },
  {
    "id": "hsk3-183",
    "level": 3,
    "content": "不A 不 B",
    "group": "短语",
    "category": "固定短语",
    "detail": "四字格"
  },
  {
    "id": "hsk3-184",
    "level": 3,
    "content": "不一会儿",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk3-185",
    "level": 3,
    "content": "看来",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk3-186",
    "level": 3,
    "content": "在……看来",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk3-187",
    "level": 3,
    "content": "越来越",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk3-188",
    "level": 3,
    "content": "看起来",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk3-189",
    "level": 3,
    "content": "看上去",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk3-190",
    "level": 3,
    "content": "一般来说",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk3-191",
    "level": 3,
    "content": "不怎么样",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk3-192",
    "level": 3,
    "content": "除了 ……（以外），……还/也/都……",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk3-193",
    "level": 3,
    "content": "从……起",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk3-194",
    "level": 3,
    "content": "对……来说",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk3-195",
    "level": 3,
    "content": "一……也/都+不/没……",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk3-196",
    "level": 3,
    "content": "一点儿也不",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk3-197",
    "level": 3,
    "content": "越……越……",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk3-198",
    "level": 3,
    "content": "（在）……以前/以后/前/后",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk3-199",
    "level": 3,
    "content": "X什么(啊)",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk3-200",
    "level": 3,
    "content": "该……了",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk3-201",
    "level": 3,
    "content": "在……上/下/中",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk3-202",
    "level": 3,
    "content": "动词或动词性短语、形容词或形容词性短语作主语",
    "group": "句子成分",
    "category": "主语",
    "detail": ""
  },
  {
    "id": "hsk3-203",
    "level": 3,
    "content": "主谓短语作主语",
    "group": "句子成分",
    "category": "主语",
    "detail": ""
  },
  {
    "id": "hsk3-204",
    "level": 3,
    "content": "多项定语",
    "group": "句子成分",
    "category": "定语",
    "detail": ""
  },
  {
    "id": "hsk3-205",
    "level": 3,
    "content": "动词+到/住/走/上",
    "group": "句子成分",
    "category": "补语",
    "detail": "结果补语2"
  },
  {
    "id": "hsk3-206",
    "level": 3,
    "content": "趋向补语的引申用法：表示结果意义：动词+出/起/下",
    "group": "句子成分",
    "category": "补语",
    "detail": "趋向补语2"
  },
  {
    "id": "hsk3-207",
    "level": 3,
    "content": "趋向补语的引申用法：表示动作行为的开始：动词+上/起来",
    "group": "句子成分",
    "category": "补语",
    "detail": "趋向补语2"
  },
  {
    "id": "hsk3-208",
    "level": 3,
    "content": "趋向补语的引申用法：表示动作行为的持续：动词+下去/下来",
    "group": "句子成分",
    "category": "补语",
    "detail": "趋向补语2"
  },
  {
    "id": "hsk3-209",
    "level": 3,
    "content": "动词+得/不+动词/形容词",
    "group": "句子成分",
    "category": "补语",
    "detail": "可能补语1"
  },
  {
    "id": "hsk3-210",
    "level": 3,
    "content": "形容词+得很",
    "group": "句子成分",
    "category": "补语",
    "detail": "程度补语1"
  },
  {
    "id": "hsk3-211",
    "level": 3,
    "content": "形容词/动词+极了/坏了",
    "group": "句子成分",
    "category": "补语",
    "detail": "程度补语1"
  },
  {
    "id": "hsk3-212",
    "level": 3,
    "content": "表示动作结束到某个时间点的间隔时间",
    "group": "句子成分",
    "category": "补语",
    "detail": "数量补语3"
  },
  {
    "id": "hsk3-213",
    "level": 3,
    "content": "“怎样+动词”的特指问句",
    "group": "句子的类型",
    "category": "句类",
    "detail": "疑问句"
  },
  {
    "id": "hsk3-214",
    "level": 3,
    "content": "用反问句表示强调：不是……吗？",
    "group": "句子的类型",
    "category": "句类",
    "detail": "反问句1"
  },
  {
    "id": "hsk3-215",
    "level": 3,
    "content": "主语+把+宾语+动词+在/到+处所",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句1"
  },
  {
    "id": "hsk3-216",
    "level": 3,
    "content": "主语+把+宾语1+动词（+给）+宾语2",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句1"
  },
  {
    "id": "hsk3-217",
    "level": 3,
    "content": "主语+把+宾语+动词+结果补语/趋向补语/状态补语",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句1"
  },
  {
    "id": "hsk3-218",
    "level": 3,
    "content": "主语+被+宾语+动词+其他成分",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "被动句1"
  },
  {
    "id": "hsk3-219",
    "level": 3,
    "content": "主语+被+动词+其他成分",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "被动句1"
  },
  {
    "id": "hsk3-220",
    "level": 3,
    "content": "“着”表示动作的伴随：动词1+着+动词2",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "连动句2"
  },
  {
    "id": "hsk3-221",
    "level": 3,
    "content": "A比B+更/还+形容词",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "比较句2"
  },
  {
    "id": "hsk3-222",
    "level": 3,
    "content": "A跟B一样",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "比较句2"
  },
  {
    "id": "hsk3-223",
    "level": 3,
    "content": "A跟B一样+形容词",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "比较句2"
  },
  {
    "id": "hsk3-224",
    "level": 3,
    "content": "A不比B+形容词",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "比较句2"
  },
  {
    "id": "hsk3-225",
    "level": 3,
    "content": "A比B+多/少/早/晚+动词+数量短语",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "比较句2"
  },
  {
    "id": "hsk3-226",
    "level": 3,
    "content": "表示出现：处所词+动词+趋向补语/结果补语+动态助词（了）+数量短语+人/物",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "存现句3"
  },
  {
    "id": "hsk3-227",
    "level": 3,
    "content": "表示消失：处所词+动词+结果补语+动态助词（了）+数量短语+人/物",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "存现句3"
  },
  {
    "id": "hsk3-228",
    "level": 3,
    "content": "强调说话人的看法或态度",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“是……的”句2"
  },
  {
    "id": "hsk3-229",
    "level": 3,
    "content": "主语+动词+宾语+动词+补语",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "重动句"
  },
  {
    "id": "hsk3-230",
    "level": 3,
    "content": "先……，再/然后……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "承接复句"
  },
  {
    "id": "hsk3-231",
    "level": 3,
    "content": "或者……，或者……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "选择复句"
  },
  {
    "id": "hsk3-232",
    "level": 3,
    "content": "一会儿……，一会儿……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "并列复句"
  },
  {
    "id": "hsk3-233",
    "level": 3,
    "content": "又……，又……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "并列复句"
  },
  {
    "id": "hsk3-234",
    "level": 3,
    "content": "一边……，一边……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "并列复句"
  },
  {
    "id": "hsk3-235",
    "level": 3,
    "content": "不但……，而且……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "递进复句"
  },
  {
    "id": "hsk3-236",
    "level": 3,
    "content": "虽然……，可是……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "转折复句"
  },
  {
    "id": "hsk3-237",
    "level": 3,
    "content": "如果……，就……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "假设复句"
  },
  {
    "id": "hsk3-238",
    "level": 3,
    "content": "……的话，就……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "假设复句"
  },
  {
    "id": "hsk3-239",
    "level": 3,
    "content": "只有……，才……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "条件复句"
  },
  {
    "id": "hsk3-240",
    "level": 3,
    "content": "只要……，就……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "条件复句"
  },
  {
    "id": "hsk3-241",
    "level": 3,
    "content": "为了……，……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "目的复句"
  },
  {
    "id": "hsk3-242",
    "level": 3,
    "content": "……了……（就）……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "紧缩复句"
  },
  {
    "id": "hsk3-243",
    "level": 3,
    "content": "概数表达法2：用“大概”表示概数",
    "group": "特殊表达法",
    "category": "数的表达法",
    "detail": ""
  },
  {
    "id": "hsk3-244",
    "level": 3,
    "content": "概数表达法2：相邻数词连用表示概数",
    "group": "特殊表达法",
    "category": "数的表达法",
    "detail": ""
  },
  {
    "id": "hsk4-245",
    "level": 4,
    "content": "敢",
    "group": "词类",
    "category": "动词",
    "detail": "能愿动词"
  },
  {
    "id": "hsk4-246",
    "level": 4,
    "content": "各、各位、各种、任何、此",
    "group": "词类",
    "category": "代词",
    "detail": "指示代词"
  },
  {
    "id": "hsk4-247",
    "level": 4,
    "content": "专用名量词：打、袋、棵、台、幅",
    "group": "词类",
    "category": "量词",
    "detail": "名量词"
  },
  {
    "id": "hsk4-248",
    "level": 4,
    "content": "借用名量词：脸、手、盒、屋子、桌子",
    "group": "词类",
    "category": "量词",
    "detail": "名量词"
  },
  {
    "id": "hsk4-249",
    "level": 4,
    "content": "场、顿、趟",
    "group": "词类",
    "category": "量词",
    "detail": "动量词"
  },
  {
    "id": "hsk4-250",
    "level": 4,
    "content": "十分、更加、稍、稍微、尤其、多么",
    "group": "词类",
    "category": "副词",
    "detail": "程度副词"
  },
  {
    "id": "hsk4-251",
    "level": 4,
    "content": "共、全、光、仅、仅仅、至少",
    "group": "词类",
    "category": "副词",
    "detail": "范围副词"
  },
  {
    "id": "hsk4-252",
    "level": 4,
    "content": "按时、从来、赶紧、赶快、已、忽然、将、将要、从、本来",
    "group": "词类",
    "category": "副词",
    "detail": "时间副词"
  },
  {
    "id": "hsk4-253",
    "level": 4,
    "content": "重新、往往、偶尔、再次、老",
    "group": "词类",
    "category": "副词",
    "detail": "频率副词"
  },
  {
    "id": "hsk4-254",
    "level": 4,
    "content": "故意、互相、相互",
    "group": "词类",
    "category": "副词",
    "detail": "方式副词"
  },
  {
    "id": "hsk4-255",
    "level": 4,
    "content": "却",
    "group": "词类",
    "category": "副词",
    "detail": "关联副词"
  },
  {
    "id": "hsk4-256",
    "level": 4,
    "content": "也许、恐怕",
    "group": "词类",
    "category": "副词",
    "detail": "情态副词"
  },
  {
    "id": "hsk4-257",
    "level": 4,
    "content": "才4、就5、并1、还4、竟然、究竟、正好、到底、难道、千万、确实、只好、差（一）点儿",
    "group": "词类",
    "category": "副词",
    "detail": "语气副词"
  },
  {
    "id": "hsk4-258",
    "level": 4,
    "content": "自、当、由1、随着、等1",
    "group": "词类",
    "category": "介词",
    "detail": "引出时间、处所"
  },
  {
    "id": "hsk4-259",
    "level": 4,
    "content": "将、由2、叫、让",
    "group": "词类",
    "category": "介词",
    "detail": "引出施事、受事"
  },
  {
    "id": "hsk4-260",
    "level": 4,
    "content": "由于1",
    "group": "词类",
    "category": "介词",
    "detail": "引出原因"
  },
  {
    "id": "hsk4-261",
    "level": 4,
    "content": "对于、与1",
    "group": "词类",
    "category": "介词",
    "detail": "引出对象"
  },
  {
    "id": "hsk4-262",
    "level": 4,
    "content": "作为、按、按照",
    "group": "词类",
    "category": "介词",
    "detail": "引出凭借、依据"
  },
  {
    "id": "hsk4-263",
    "level": 4,
    "content": "并2、而1、与2",
    "group": "词类",
    "category": "连词",
    "detail": "连接词或词组"
  },
  {
    "id": "hsk4-264",
    "level": 4,
    "content": "此外、而2、既然、甚至、不过、并且",
    "group": "词类",
    "category": "连词",
    "detail": "连接分句或句子"
  },
  {
    "id": "hsk4-265",
    "level": 4,
    "content": "不光、不仅、另外、要是、因此、由于2、加上",
    "group": "词类",
    "category": "连词",
    "detail": "连接分句或句子"
  },
  {
    "id": "hsk4-266",
    "level": 4,
    "content": "等2、者、之、就是",
    "group": "词类",
    "category": "助词",
    "detail": "其他助词"
  },
  {
    "id": "hsk4-267",
    "level": 4,
    "content": "啊、嗯",
    "group": "词类",
    "category": "叹词",
    "detail": ""
  },
  {
    "id": "hsk4-268",
    "level": 4,
    "content": "数词+形容词+量词",
    "group": "短语",
    "category": "结构类型",
    "detail": ""
  },
  {
    "id": "hsk4-269",
    "level": 4,
    "content": "一A一B",
    "group": "短语",
    "category": "固定短语",
    "detail": "四字格"
  },
  {
    "id": "hsk4-270",
    "level": 4,
    "content": "无A无B",
    "group": "短语",
    "category": "固定短语",
    "detail": "四字格"
  },
  {
    "id": "hsk4-271",
    "level": 4,
    "content": "有A有B",
    "group": "短语",
    "category": "固定短语",
    "detail": "四字格"
  },
  {
    "id": "hsk4-272",
    "level": 4,
    "content": "来得及/来不及",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk4-273",
    "level": 4,
    "content": "有的是",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk4-274",
    "level": 4,
    "content": "说不定",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk4-275",
    "level": 4,
    "content": "不怎么",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk4-276",
    "level": 4,
    "content": "就是说/这就是说",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk4-277",
    "level": 4,
    "content": "一+量词+比+一+量词",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-278",
    "level": 4,
    "content": "在……方面",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-279",
    "level": 4,
    "content": "够……的",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-280",
    "level": 4,
    "content": "拿……来说",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-281",
    "level": 4,
    "content": "再也不/没……",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-282",
    "level": 4,
    "content": "怎么都/也+不/没……",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-283",
    "level": 4,
    "content": "为了……而……",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-284",
    "level": 4,
    "content": "动词+一X是一X",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-285",
    "level": 4,
    "content": "（没）有什么（好）X的",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-286",
    "level": 4,
    "content": "X是X，Y是Y",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-287",
    "level": 4,
    "content": "X也得X，不X也得X",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-288",
    "level": 4,
    "content": "X就是了",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-289",
    "level": 4,
    "content": "还X呢",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-290",
    "level": 4,
    "content": "你X你的吧",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-291",
    "level": 4,
    "content": "让/叫你X你就X",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-292",
    "level": 4,
    "content": "说什么/怎么（着）也得X",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-293",
    "level": 4,
    "content": "X就X（点儿）吧",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-294",
    "level": 4,
    "content": "X是X",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-295",
    "level": 4,
    "content": "形容词/心理动词+死了/厉害",
    "group": "句子成分",
    "category": "",
    "detail": "程度补语2"
  },
  {
    "id": "hsk4-296",
    "level": 4,
    "content": "动词+得/不+了",
    "group": "句子成分",
    "category": "",
    "detail": "可能补语2"
  },
  {
    "id": "hsk4-297",
    "level": 4,
    "content": "难道……吗？",
    "group": "句子的类型",
    "category": "句类",
    "detail": "反问句2"
  },
  {
    "id": "hsk4-298",
    "level": 4,
    "content": "由疑问代词构成的反问句",
    "group": "句子的类型",
    "category": "句类",
    "detail": "反问句2"
  },
  {
    "id": "hsk4-299",
    "level": 4,
    "content": "主语+把+宾语+动词（+一/了）+动词",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句2"
  },
  {
    "id": "hsk4-300",
    "level": 4,
    "content": "主语+把+宾语+动词+了",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句2"
  },
  {
    "id": "hsk4-301",
    "level": 4,
    "content": "主语+把+宾语+动词+动量补语/时量补语",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句2"
  },
  {
    "id": "hsk4-302",
    "level": 4,
    "content": "主语+把+宾语+状语+动词",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句2"
  },
  {
    "id": "hsk4-303",
    "level": 4,
    "content": "主语+叫/让+宾语+动词+其他成分",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "被动句2"
  },
  {
    "id": "hsk4-304",
    "level": 4,
    "content": "表爱憎义：主语+表扬/批评+宾语1+动词+宾语2",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "兼语句2"
  },
  {
    "id": "hsk4-305",
    "level": 4,
    "content": "表称谓或认定义：主语+收/选+宾语1+做/当/为+宾语2",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "兼语句2"
  },
  {
    "id": "hsk4-306",
    "level": 4,
    "content": "表致使：主语+使/让+人称代词+动词短语",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "兼语句2"
  },
  {
    "id": "hsk4-307",
    "level": 4,
    "content": "A不如B（+形容词）",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "比较句3"
  },
  {
    "id": "hsk4-308",
    "level": 4,
    "content": "跟……相比",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "比较句3"
  },
  {
    "id": "hsk4-309",
    "level": 4,
    "content": "用双重否定表示强调",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "双重否定句"
  },
  {
    "id": "hsk4-310",
    "level": 4,
    "content": "不是……，而是……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "并列复句"
  },
  {
    "id": "hsk4-311",
    "level": 4,
    "content": "既……，又/也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "并列复句"
  },
  {
    "id": "hsk4-312",
    "level": 4,
    "content": "一方面……，另一方面……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "并列复句"
  },
  {
    "id": "hsk4-313",
    "level": 4,
    "content": "首先……，其次……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "承接复句"
  },
  {
    "id": "hsk4-314",
    "level": 4,
    "content": "首先……，然后……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "承接复句"
  },
  {
    "id": "hsk4-315",
    "level": 4,
    "content": "……，于是……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "承接复句"
  },
  {
    "id": "hsk4-316",
    "level": 4,
    "content": "……,甚至……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "递进复句"
  },
  {
    "id": "hsk4-317",
    "level": 4,
    "content": "不仅/不光……，还/而且……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "递进复句"
  },
  {
    "id": "hsk4-318",
    "level": 4,
    "content": "……，并且……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "递进复句"
  },
  {
    "id": "hsk4-319",
    "level": 4,
    "content": "连……也/都……，……更……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "递进复句"
  },
  {
    "id": "hsk4-320",
    "level": 4,
    "content": "不是……，就是……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "选择复句"
  },
  {
    "id": "hsk4-321",
    "level": 4,
    "content": "尽管……，但是/可是……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "转折复句"
  },
  {
    "id": "hsk4-322",
    "level": 4,
    "content": "……，然而……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "转折复句"
  },
  {
    "id": "hsk4-323",
    "level": 4,
    "content": "……，不过……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "转折复句"
  },
  {
    "id": "hsk4-324",
    "level": 4,
    "content": "……X是X，就是/不过……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "转折复句"
  },
  {
    "id": "hsk4-325",
    "level": 4,
    "content": "……，否则……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "假设复句"
  },
  {
    "id": "hsk4-326",
    "level": 4,
    "content": "要是……，就……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "假设复句"
  },
  {
    "id": "hsk4-327",
    "level": 4,
    "content": "要是……，（就）……，否则……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "假设复句"
  },
  {
    "id": "hsk4-328",
    "level": 4,
    "content": "不管……，都/也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "条件复句"
  },
  {
    "id": "hsk4-329",
    "level": 4,
    "content": "无论……，都/也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "条件复句"
  },
  {
    "id": "hsk4-330",
    "level": 4,
    "content": "既然……，就……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "因果复句"
  },
  {
    "id": "hsk4-331",
    "level": 4,
    "content": "（由于）……，因此……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "因果复句"
  },
  {
    "id": "hsk4-332",
    "level": 4,
    "content": "……，好……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "目的复句"
  },
  {
    "id": "hsk4-333",
    "level": 4,
    "content": "即使……，也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "让步复句"
  },
  {
    "id": "hsk4-334",
    "level": 4,
    "content": "就是……，也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "让步复句"
  },
  {
    "id": "hsk4-335",
    "level": 4,
    "content": "无标记",
    "group": "句子的类型",
    "category": "复句",
    "detail": "紧缩复句"
  },
  {
    "id": "hsk4-336",
    "level": 4,
    "content": "不……也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "紧缩复句"
  },
  {
    "id": "hsk4-337",
    "level": 4,
    "content": "概数表示法3：数词+来+量词",
    "group": "特殊表达法",
    "category": "数的表示法",
    "detail": ""
  },
  {
    "id": "hsk4-338",
    "level": 4,
    "content": "用“大约、左右、前后”表示概数",
    "group": "特殊表达法",
    "category": "数的表示法",
    "detail": ""
  },
  {
    "id": "hsk4-339",
    "level": 4,
    "content": "小数、分数、百分数、倍数的表示法",
    "group": "特殊表达法",
    "category": "数的表示法",
    "detail": ""
  },
  {
    "id": "hsk5-340",
    "level": 5,
    "content": "—头",
    "group": "语素",
    "category": "后缀",
    "detail": ""
  },
  {
    "id": "hsk5-341",
    "level": 5,
    "content": "彼此、如此、本",
    "group": "词类",
    "category": "代词",
    "detail": "指示代词"
  },
  {
    "id": "hsk5-342",
    "level": 5,
    "content": "册、朵、届、颗、匹、行、架、群、支、根、批、束、副、集、周",
    "group": "词类",
    "category": "量词",
    "detail": "名量词"
  },
  {
    "id": "hsk5-343",
    "level": 5,
    "content": "眼",
    "group": "词类",
    "category": "量词",
    "detail": "动量词"
  },
  {
    "id": "hsk5-344",
    "level": 5,
    "content": "过于、相当、较1、可2、格外、极其",
    "group": "词类",
    "category": "副词",
    "detail": "程度副词"
  },
  {
    "id": "hsk5-345",
    "level": 5,
    "content": "时刻、曾经、立刻、连忙、始终、早已、即将、急忙、渐渐、尽快、早晚",
    "group": "词类",
    "category": "副词",
    "detail": "时间副词"
  },
  {
    "id": "hsk5-346",
    "level": 5,
    "content": "老是、通常、时常",
    "group": "词类",
    "category": "副词",
    "detail": "频率副词"
  },
  {
    "id": "hsk5-347",
    "level": 5,
    "content": "尽量、亲自",
    "group": "词类",
    "category": "副词",
    "detail": "方式副词"
  },
  {
    "id": "hsk5-348",
    "level": 5,
    "content": "便、一旦",
    "group": "词类",
    "category": "副词",
    "detail": "关联副词"
  },
  {
    "id": "hsk5-349",
    "level": 5,
    "content": "似乎、仿佛",
    "group": "词类",
    "category": "副词",
    "detail": "情态副词"
  },
  {
    "id": "hsk5-350",
    "level": 5,
    "content": "毕竟、居然、反正、根本、果然、简直、绝对、的确、反而、白、刚好、可3",
    "group": "词类",
    "category": "副词",
    "detail": "语气副词"
  },
  {
    "id": "hsk5-351",
    "level": 5,
    "content": "自从",
    "group": "词类",
    "category": "介词",
    "detail": "引出时间、处所"
  },
  {
    "id": "hsk5-352",
    "level": 5,
    "content": "朝、沿（着）",
    "group": "词类",
    "category": "介词",
    "detail": "引出方向、路径"
  },
  {
    "id": "hsk5-353",
    "level": 5,
    "content": "替、同1、较2",
    "group": "词类",
    "category": "介词",
    "detail": "引出对象"
  },
  {
    "id": "hsk5-354",
    "level": 5,
    "content": "凭",
    "group": "词类",
    "category": "介词",
    "detail": "引出凭借、依据"
  },
  {
    "id": "hsk5-355",
    "level": 5,
    "content": "据",
    "group": "词类",
    "category": "介词",
    "detail": "引出凭借、依据"
  },
  {
    "id": "hsk5-356",
    "level": 5,
    "content": "依据",
    "group": "词类",
    "category": "介词",
    "detail": "引出凭借、依据"
  },
  {
    "id": "hsk5-357",
    "level": 5,
    "content": "以及、同2",
    "group": "词类",
    "category": "连词",
    "detail": "连接词或词组"
  },
  {
    "id": "hsk5-358",
    "level": 5,
    "content": "从而、可见、假如、总之",
    "group": "词类",
    "category": "连词",
    "detail": "连接分句或句子"
  },
  {
    "id": "hsk5-359",
    "level": 5,
    "content": "似的",
    "group": "词类",
    "category": "助词",
    "detail": "其他助词"
  },
  {
    "id": "hsk5-360",
    "level": 5,
    "content": "A来A去",
    "group": "短语",
    "category": "固定短语",
    "detail": "四字格"
  },
  {
    "id": "hsk5-361",
    "level": 5,
    "content": "A着A着",
    "group": "短语",
    "category": "固定短语",
    "detail": "四字格"
  },
  {
    "id": "hsk5-362",
    "level": 5,
    "content": "没A没B",
    "group": "短语",
    "category": "固定短语",
    "detail": "四字格"
  },
  {
    "id": "hsk5-363",
    "level": 5,
    "content": "说A就A",
    "group": "短语",
    "category": "固定短语",
    "detail": "四字格"
  },
  {
    "id": "hsk5-364",
    "level": 5,
    "content": "不得了",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk5-365",
    "level": 5,
    "content": "用不着",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk5-366",
    "level": 5,
    "content": "从……来看",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-367",
    "level": 5,
    "content": "A的A，B的B",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-368",
    "level": 5,
    "content": "（自）……以来",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-369",
    "level": 5,
    "content": "由……组成",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-370",
    "level": 5,
    "content": "X也不是，Y也不是",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-371",
    "level": 5,
    "content": "X也X不得，Y也Y不得",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-372",
    "level": 5,
    "content": "X是它，Y也是它",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-373",
    "level": 5,
    "content": "X着也是X着",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-374",
    "level": 5,
    "content": "不管怎样说",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-375",
    "level": 5,
    "content": "真有你/他/她的",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-376",
    "level": 5,
    "content": "X什么X",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-377",
    "level": 5,
    "content": "什么X不X（的）",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-378",
    "level": 5,
    "content": "不X白不X",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-379",
    "level": 5,
    "content": "X来X去，都是/就是……",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-380",
    "level": 5,
    "content": "动词+什么（就）是什么",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-381",
    "level": 5,
    "content": "多项状语",
    "group": "句子成分",
    "category": "状语",
    "detail": ""
  },
  {
    "id": "hsk5-382",
    "level": 5,
    "content": "动词+得/不得",
    "group": "句子成分",
    "category": "补语",
    "detail": "可能补语2"
  },
  {
    "id": "hsk5-383",
    "level": 5,
    "content": "形容词/心理动词+得+不得了",
    "group": "句子成分",
    "category": "补语",
    "detail": "程度补语2"
  },
  {
    "id": "hsk5-384",
    "level": 5,
    "content": "趋向补语的引申用法：表示状态意义：动词/形容词+下来/下去/起来/过来/过去",
    "group": "句子成分",
    "category": "补语",
    "detail": "趋向补语3"
  },
  {
    "id": "hsk5-385",
    "level": 5,
    "content": "动词/形容词+得+动词短语",
    "group": "句子成分",
    "category": "补语",
    "detail": "状态补语2"
  },
  {
    "id": "hsk5-386",
    "level": 5,
    "content": "动词/形容词+得+主谓短语",
    "group": "句子成分",
    "category": "补语",
    "detail": "状态补语2"
  },
  {
    "id": "hsk5-387",
    "level": 5,
    "content": "动词/形容词+得+固定短语",
    "group": "句子成分",
    "category": "补语",
    "detail": "状态补语2"
  },
  {
    "id": "hsk5-388",
    "level": 5,
    "content": "表示存在、具有：主语+有+着+宾语",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“有”字句3"
  },
  {
    "id": "hsk5-389",
    "level": 5,
    "content": "表示附着：主语+动词+有+宾语",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“有”字句3"
  },
  {
    "id": "hsk5-390",
    "level": 5,
    "content": "主语+把+宾语+一+动词",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句3"
  },
  {
    "id": "hsk5-391",
    "level": 5,
    "content": "主语+把+宾语1+动词+宾语2",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句3"
  },
  {
    "id": "hsk5-392",
    "level": 5,
    "content": "前后两个动词性词语具有因果、转折、条件关系",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "连动句3"
  },
  {
    "id": "hsk5-393",
    "level": 5,
    "content": "A+形容词+B+数量补语",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "比较句4"
  },
  {
    "id": "hsk5-394",
    "level": 5,
    "content": "主语+被/叫/让+宾语+给+动词+其他成分",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "被动句3"
  },
  {
    "id": "hsk5-395",
    "level": 5,
    "content": "……，便……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "承接复句"
  },
  {
    "id": "hsk5-396",
    "level": 5,
    "content": "或是……，或是……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "选择复句"
  },
  {
    "id": "hsk5-397",
    "level": 5,
    "content": "一旦……，就……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "假设复句"
  },
  {
    "id": "hsk5-398",
    "level": 5,
    "content": "假如……，（就）……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "假设复句"
  },
  {
    "id": "hsk5-399",
    "level": 5,
    "content": "万一……，（就）……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "假设复句"
  },
  {
    "id": "hsk5-400",
    "level": 5,
    "content": "……，要不然/不然……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "假设复句"
  },
  {
    "id": "hsk5-401",
    "level": 5,
    "content": "……，因而……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "因果复句"
  },
  {
    "id": "hsk5-402",
    "level": 5,
    "content": "……，可见……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "因果复句"
  },
  {
    "id": "hsk5-403",
    "level": 5,
    "content": "哪怕……，也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "让步复句"
  },
  {
    "id": "hsk5-404",
    "level": 5,
    "content": "不但不/不但没有……，反而……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "递进复句"
  },
  {
    "id": "hsk5-405",
    "level": 5,
    "content": "不是……，还/还是……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "递进复句"
  },
  {
    "id": "hsk5-406",
    "level": 5,
    "content": "……，为的是……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "目的复句"
  },
  {
    "id": "hsk5-407",
    "level": 5,
    "content": "没有……就没有……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "紧缩复句"
  },
  {
    "id": "hsk5-408",
    "level": 5,
    "content": "不……不……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "紧缩复句"
  },
  {
    "id": "hsk5-409",
    "level": 5,
    "content": "再……也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "紧缩复句"
  },
  {
    "id": "hsk6-410",
    "level": 6,
    "content": "超—、多—、反—、无—、亚—、准—",
    "group": "语素",
    "category": "类前缀",
    "detail": ""
  },
  {
    "id": "hsk6-411",
    "level": 6,
    "content": "—化、—式、—型、—性",
    "group": "语素",
    "category": "类后缀",
    "detail": ""
  },
  {
    "id": "hsk6-412",
    "level": 6,
    "content": "人家",
    "group": "词类",
    "category": "代词",
    "detail": "人称代词"
  },
  {
    "id": "hsk6-413",
    "level": 6,
    "content": "专用名量词：串、滴、枝、扇、卷1、卷2",
    "group": "词类",
    "category": "量词",
    "detail": "名量词"
  },
  {
    "id": "hsk6-414",
    "level": 6,
    "content": "番",
    "group": "词类",
    "category": "量词",
    "detail": "动量词"
  },
  {
    "id": "hsk6-415",
    "level": 6,
    "content": "特、异常、较为",
    "group": "词类",
    "category": "副词",
    "detail": "程度副词"
  },
  {
    "id": "hsk6-416",
    "level": 6,
    "content": "净、一同、大都",
    "group": "词类",
    "category": "副词",
    "detail": "范围副词"
  },
  {
    "id": "hsk6-417",
    "level": 6,
    "content": "一时、不时、仍旧、依旧、一向",
    "group": "词类",
    "category": "副词",
    "detail": "时间副词"
  },
  {
    "id": "hsk6-418",
    "level": 6,
    "content": "一再、再三",
    "group": "词类",
    "category": "副词",
    "detail": "频率副词"
  },
  {
    "id": "hsk6-419",
    "level": 6,
    "content": "不禁、赶忙、特地、特意、偷偷",
    "group": "词类",
    "category": "副词",
    "detail": "方式副词"
  },
  {
    "id": "hsk6-420",
    "level": 6,
    "content": "未必",
    "group": "词类",
    "category": "副词",
    "detail": "否定副词"
  },
  {
    "id": "hsk6-421",
    "level": 6,
    "content": "恰好、倒是、干脆、明明、总算",
    "group": "词类",
    "category": "副词",
    "detail": "语气副词"
  },
  {
    "id": "hsk6-422",
    "level": 6,
    "content": "于",
    "group": "词类",
    "category": "介词",
    "detail": "引出时间、处所"
  },
  {
    "id": "hsk6-423",
    "level": 6,
    "content": "至于",
    "group": "词类",
    "category": "介词",
    "detail": "引出对象"
  },
  {
    "id": "hsk6-424",
    "level": 6,
    "content": "因",
    "group": "词类",
    "category": "介词",
    "detail": "引出目的、原因"
  },
  {
    "id": "hsk6-425",
    "level": 6,
    "content": "除",
    "group": "词类",
    "category": "介词",
    "detail": "表示排除"
  },
  {
    "id": "hsk6-426",
    "level": 6,
    "content": "不料",
    "group": "词类",
    "category": "连词",
    "detail": "连接分句或句子"
  },
  {
    "id": "hsk6-427",
    "level": 6,
    "content": "所",
    "group": "词类",
    "category": "助词",
    "detail": "结构助词"
  },
  {
    "id": "hsk6-428",
    "level": 6,
    "content": "啦、嘛",
    "group": "词类",
    "category": "助词",
    "detail": "语气助词"
  },
  {
    "id": "hsk6-429",
    "level": 6,
    "content": "也好",
    "group": "词类",
    "category": "助词",
    "detail": "其他助词"
  },
  {
    "id": "hsk6-430",
    "level": 6,
    "content": "A这A那",
    "group": "短语",
    "category": "固定短语",
    "detail": "四字格"
  },
  {
    "id": "hsk6-431",
    "level": 6,
    "content": "左A右B",
    "group": "短语",
    "category": "固定短语",
    "detail": "四字格"
  },
  {
    "id": "hsk6-432",
    "level": 6,
    "content": "好（不）容易",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk6-433",
    "level": 6,
    "content": "那倒（也）是",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk6-434",
    "level": 6,
    "content": "算了",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk6-435",
    "level": 6,
    "content": "得了",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk6-436",
    "level": 6,
    "content": "A一+量词，B一+量词",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-437",
    "level": 6,
    "content": "东一A，西一A",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-438",
    "level": 6,
    "content": "到……为止",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-439",
    "level": 6,
    "content": "X到Y头上来了",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-440",
    "level": 6,
    "content": "不X不……，一X……",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-441",
    "level": 6,
    "content": "好你个X",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-442",
    "level": 6,
    "content": "早（也）不X，晚（也）不X",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-443",
    "level": 6,
    "content": "看/瞧+把+宾语（施事）+X得",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-444",
    "level": 6,
    "content": "放着X不Y",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-445",
    "level": 6,
    "content": "X了就X了，（没）有……",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-446",
    "level": 6,
    "content": "这/那也不X，那/这也不Y",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-447",
    "level": 6,
    "content": "X归X，Y归Y",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-448",
    "level": 6,
    "content": "看你X的/瞧他X的",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-449",
    "level": 6,
    "content": "动词/形容词+透+了",
    "group": "句子成分",
    "category": "补语",
    "detail": "程度补语3"
  },
  {
    "id": "hsk6-450",
    "level": 6,
    "content": "主语（非生物体）+把+宾语+动词+其他成分",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句4"
  },
  {
    "id": "hsk6-451",
    "level": 6,
    "content": "主语+把+宾语（施事）+动词+其他成分",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句4"
  },
  {
    "id": "hsk6-452",
    "level": 6,
    "content": "一时……一时……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "并列复句"
  },
  {
    "id": "hsk6-453",
    "level": 6,
    "content": "要么……，要么……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "选择复句"
  },
  {
    "id": "hsk6-454",
    "level": 6,
    "content": "虽……，但/可/却/也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "转折复句"
  },
  {
    "id": "hsk6-455",
    "level": 6,
    "content": "凡是……，都……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "条件复句"
  },
  {
    "id": "hsk6-456",
    "level": 6,
    "content": "除非……，才……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "条件复句"
  },
  {
    "id": "hsk6-457",
    "level": 6,
    "content": "除非……，否则/不然……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "条件复句"
  },
  {
    "id": "hsk6-458",
    "level": 6,
    "content": "就算……，也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "让步复句"
  },
  {
    "id": "hsk6-459",
    "level": 6,
    "content": "……，以便……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "目的复句"
  }
];
