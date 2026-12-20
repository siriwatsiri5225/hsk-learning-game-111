/**
 * HSK 3.0 grammar catalogue, levels 1–6 (459 points).
 * Taxonomy/content fields only; example sentences intentionally excluded.
 * Source basis: 2025 HSK syllabus (published Nov 2025; effective Jul 2026),
 * mirrored in chelsea6502/hsk-2025-data/grammar.tsv.
 * Official syllabus portal: https://www.chinesetest.cn/syllabus
 */
export type GrammarCatalogItem = {
  id: string;
  level: number;
  syllabusNumber: number;
  content: string;
  group: string;
  category: string;
  detail: string;
};

export const grammarCatalog: GrammarCatalogItem[] = [
  {
    "id": "hsk1-001",
    "level": 1,
    "syllabusNumber": 1,
    "content": "小—、第—",
    "group": "语素",
    "category": "前缀",
    "detail": ""
  },
  {
    "id": "hsk1-002",
    "level": 1,
    "syllabusNumber": 2,
    "content": "—们、—边",
    "group": "语素",
    "category": "后缀",
    "detail": ""
  },
  {
    "id": "hsk1-003",
    "level": 1,
    "syllabusNumber": 3,
    "content": "上、下、里、外、前、后",
    "group": "词类",
    "category": "名词",
    "detail": "方位名词"
  },
  {
    "id": "hsk1-004",
    "level": 1,
    "syllabusNumber": 4,
    "content": "会、能",
    "group": "词类",
    "category": "动词",
    "detail": "能愿动词"
  },
  {
    "id": "hsk1-005",
    "level": 1,
    "syllabusNumber": 5,
    "content": "想、要",
    "group": "词类",
    "category": "动词",
    "detail": "能愿动词"
  },
  {
    "id": "hsk1-006",
    "level": 1,
    "syllabusNumber": 6,
    "content": "可以",
    "group": "词类",
    "category": "动词",
    "detail": "能愿动词"
  },
  {
    "id": "hsk1-007",
    "level": 1,
    "syllabusNumber": 7,
    "content": "看病、睡觉、说话、上课、下课、上班、下班、生病",
    "group": "词类",
    "category": "动词",
    "detail": "离合词"
  },
  {
    "id": "hsk1-008",
    "level": 1,
    "syllabusNumber": 8,
    "content": "多、多少、几、哪、哪儿、哪里、哪些、什么、谁、怎么、怎么样",
    "group": "词类",
    "category": "代词",
    "detail": "疑问代词"
  },
  {
    "id": "hsk1-009",
    "level": 1,
    "syllabusNumber": 9,
    "content": "我、你、您、他、她、我们、你们、他们、她们、它、它们、大家",
    "group": "词类",
    "category": "代词",
    "detail": "人称代词"
  },
  {
    "id": "hsk1-010",
    "level": 1,
    "syllabusNumber": 10,
    "content": "这、那、这儿、那儿、这里、那里、这些、那些、有的、这个、那个、有些",
    "group": "词类",
    "category": "代词",
    "detail": "指示代词"
  },
  {
    "id": "hsk1-011",
    "level": 1,
    "syllabusNumber": 11,
    "content": "一、二/两、三、四、五、六、七、八、九、零、十、百、半、千",
    "group": "词类",
    "category": "数词",
    "detail": ""
  },
  {
    "id": "hsk1-012",
    "level": 1,
    "syllabusNumber": 12,
    "content": "专用名量词：本、个、家、口、块、件、只、元",
    "group": "词类",
    "category": "量词",
    "detail": "名量词"
  },
  {
    "id": "hsk1-013",
    "level": 1,
    "syllabusNumber": 13,
    "content": "借用名量词：杯",
    "group": "词类",
    "category": "量词",
    "detail": "名量词"
  },
  {
    "id": "hsk1-014",
    "level": 1,
    "syllabusNumber": 14,
    "content": "日、号、岁、点、分、年、天",
    "group": "词类",
    "category": "量词",
    "detail": "时量词"
  },
  {
    "id": "hsk1-015",
    "level": 1,
    "syllabusNumber": 15,
    "content": "非常、很、太、真、有（一）点儿",
    "group": "词类",
    "category": "副词",
    "detail": "程度副词"
  },
  {
    "id": "hsk1-016",
    "level": 1,
    "syllabusNumber": 16,
    "content": "都1",
    "group": "词类",
    "category": "副词",
    "detail": "范围副词"
  },
  {
    "id": "hsk1-017",
    "level": 1,
    "syllabusNumber": 17,
    "content": "在、正在",
    "group": "词类",
    "category": "副词",
    "detail": "时间副词"
  },
  {
    "id": "hsk1-018",
    "level": 1,
    "syllabusNumber": 18,
    "content": "再1",
    "group": "词类",
    "category": "副词",
    "detail": "频率副词"
  },
  {
    "id": "hsk1-019",
    "level": 1,
    "syllabusNumber": 19,
    "content": "还1、也",
    "group": "词类",
    "category": "副词",
    "detail": "关联副词"
  },
  {
    "id": "hsk1-020",
    "level": 1,
    "syllabusNumber": 20,
    "content": "不、没（有）、不要",
    "group": "词类",
    "category": "副词",
    "detail": "否定副词"
  },
  {
    "id": "hsk1-021",
    "level": 1,
    "syllabusNumber": 21,
    "content": "在",
    "group": "词类",
    "category": "介词",
    "detail": "引出时间、处所"
  },
  {
    "id": "hsk1-022",
    "level": 1,
    "syllabusNumber": 22,
    "content": "和1、对",
    "group": "词类",
    "category": "介词",
    "detail": "引出对象"
  },
  {
    "id": "hsk1-023",
    "level": 1,
    "syllabusNumber": 23,
    "content": "和2",
    "group": "词类",
    "category": "连词",
    "detail": "连接词语或短语"
  },
  {
    "id": "hsk1-024",
    "level": 1,
    "syllabusNumber": 24,
    "content": "的1",
    "group": "词类",
    "category": "助词",
    "detail": "结构助词"
  },
  {
    "id": "hsk1-025",
    "level": 1,
    "syllabusNumber": 25,
    "content": "了1",
    "group": "词类",
    "category": "助词",
    "detail": "动态助词"
  },
  {
    "id": "hsk1-026",
    "level": 1,
    "syllabusNumber": 26,
    "content": "吧1、了2 、吗、呢1、呢2、呢3",
    "group": "词类",
    "category": "助词",
    "detail": "语气助词"
  },
  {
    "id": "hsk1-027",
    "level": 1,
    "syllabusNumber": 27,
    "content": "喂",
    "group": "词类",
    "category": "叹词",
    "detail": ""
  },
  {
    "id": "hsk1-028",
    "level": 1,
    "syllabusNumber": 28,
    "content": "联合短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "基本结构类型"
  },
  {
    "id": "hsk1-029",
    "level": 1,
    "syllabusNumber": 29,
    "content": "偏正短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "基本结构类型"
  },
  {
    "id": "hsk1-030",
    "level": 1,
    "syllabusNumber": 30,
    "content": "动宾短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "基本结构类型"
  },
  {
    "id": "hsk1-031",
    "level": 1,
    "syllabusNumber": 31,
    "content": "主谓短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "基本结构类型"
  },
  {
    "id": "hsk1-032",
    "level": 1,
    "syllabusNumber": 32,
    "content": "数量短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "其他结构类型"
  },
  {
    "id": "hsk1-033",
    "level": 1,
    "syllabusNumber": 33,
    "content": "介宾短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "其他结构类型"
  },
  {
    "id": "hsk1-034",
    "level": 1,
    "syllabusNumber": 34,
    "content": "方位短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "其他结构类型"
  },
  {
    "id": "hsk1-035",
    "level": 1,
    "syllabusNumber": 35,
    "content": "名词、代词或名词性短语作主语",
    "group": "句子成分",
    "category": "主语",
    "detail": ""
  },
  {
    "id": "hsk1-036",
    "level": 1,
    "syllabusNumber": 36,
    "content": "名词、代词、数词或数量短语作谓语",
    "group": "句子成分",
    "category": "谓语",
    "detail": ""
  },
  {
    "id": "hsk1-037",
    "level": 1,
    "syllabusNumber": 37,
    "content": "动词或动词性短语、形容词或形容词性短语作谓语",
    "group": "句子成分",
    "category": "谓语",
    "detail": ""
  },
  {
    "id": "hsk1-038",
    "level": 1,
    "syllabusNumber": 38,
    "content": "名词、代词或名词性短语作宾语",
    "group": "句子成分",
    "category": "宾语",
    "detail": ""
  },
  {
    "id": "hsk1-039",
    "level": 1,
    "syllabusNumber": 39,
    "content": "名词性词语、形容词性短语、数量短语作定语",
    "group": "句子成分",
    "category": "定语",
    "detail": ""
  },
  {
    "id": "hsk1-040",
    "level": 1,
    "syllabusNumber": 40,
    "content": "副词、形容词作状语",
    "group": "表示时间、处所的词语作状语",
    "category": "句子成分",
    "detail": "状语"
  },
  {
    "id": "hsk1-041",
    "level": 1,
    "syllabusNumber": 41,
    "content": "动词+动量补语",
    "group": "句子成分",
    "category": "补语",
    "detail": "数量补语1"
  },
  {
    "id": "hsk1-042",
    "level": 1,
    "syllabusNumber": 42,
    "content": "主谓句1：动词谓语句",
    "group": "句子的类型",
    "category": "句型",
    "detail": "单句"
  },
  {
    "id": "hsk1-043",
    "level": 1,
    "syllabusNumber": 43,
    "content": "主谓句2：形容词谓语句",
    "group": "句子的类型",
    "category": "句型",
    "detail": "单句"
  },
  {
    "id": "hsk1-044",
    "level": 1,
    "syllabusNumber": 44,
    "content": "主谓句3：名词谓语句",
    "group": "句子的类型",
    "category": "句型",
    "detail": "单句"
  },
  {
    "id": "hsk1-045",
    "level": 1,
    "syllabusNumber": 45,
    "content": "非主谓句",
    "group": "句子的类型",
    "category": "句型",
    "detail": "单句"
  },
  {
    "id": "hsk1-046",
    "level": 1,
    "syllabusNumber": 46,
    "content": "",
    "group": "句子的类型",
    "category": "句类",
    "detail": "陈述句"
  },
  {
    "id": "hsk1-047",
    "level": 1,
    "syllabusNumber": 47,
    "content": "是非问句",
    "group": "句子的类型",
    "category": "句类",
    "detail": "疑问句"
  },
  {
    "id": "hsk1-048",
    "level": 1,
    "syllabusNumber": 48,
    "content": "特指问句",
    "group": "句子的类型",
    "category": "句类",
    "detail": "疑问句"
  },
  {
    "id": "hsk1-049",
    "level": 1,
    "syllabusNumber": 49,
    "content": "正反问句",
    "group": "句子的类型",
    "category": "句类",
    "detail": "疑问句"
  },
  {
    "id": "hsk1-050",
    "level": 1,
    "syllabusNumber": 50,
    "content": "",
    "group": "句子的类型",
    "category": "句类",
    "detail": "祈使句"
  },
  {
    "id": "hsk1-051",
    "level": 1,
    "syllabusNumber": 51,
    "content": "",
    "group": "句子的类型",
    "category": "句类",
    "detail": "感叹句"
  },
  {
    "id": "hsk1-052",
    "level": 1,
    "syllabusNumber": 52,
    "content": "表示等同或类属",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“是”字句1"
  },
  {
    "id": "hsk1-053",
    "level": 1,
    "syllabusNumber": 53,
    "content": "表示领有",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“有”字句1"
  },
  {
    "id": "hsk1-054",
    "level": 1,
    "syllabusNumber": 54,
    "content": "所处+是+名词",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "存现句1"
  },
  {
    "id": "hsk1-055",
    "level": 1,
    "syllabusNumber": 55,
    "content": "处所+有+数量短语+名词",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "存现句1"
  },
  {
    "id": "hsk1-056",
    "level": 1,
    "syllabusNumber": 56,
    "content": "前后动作先后发生，后一动作是前一动作的目的",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "连动句1"
  },
  {
    "id": "hsk1-057",
    "level": 1,
    "syllabusNumber": 57,
    "content": "前一动作是后一动作的方式",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "连动句1"
  },
  {
    "id": "hsk1-058",
    "level": 1,
    "syllabusNumber": 58,
    "content": "主语+动词+宾语1+宾语2",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "双宾语句1"
  },
  {
    "id": "hsk1-059",
    "level": 1,
    "syllabusNumber": 59,
    "content": "",
    "group": "句子的类型",
    "category": "复句",
    "detail": "不用关联词语的复句"
  },
  {
    "id": "hsk1-060",
    "level": 1,
    "syllabusNumber": 60,
    "content": "……，也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "并列复句"
  },
  {
    "id": "hsk1-061",
    "level": 1,
    "syllabusNumber": 61,
    "content": "……，还……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "并列复句"
  },
  {
    "id": "hsk1-062",
    "level": 1,
    "syllabusNumber": 62,
    "content": "用动态助词“了1”表示",
    "group": "动作的态",
    "category": "",
    "detail": "完成态"
  },
  {
    "id": "hsk1-063",
    "level": 1,
    "syllabusNumber": 63,
    "content": "用语气助词“了2”表示",
    "group": "动作的态",
    "category": "",
    "detail": "变化态"
  },
  {
    "id": "hsk1-064",
    "level": 1,
    "syllabusNumber": 64,
    "content": "……在/正在+动词",
    "group": "动作的态",
    "category": "",
    "detail": "进行态"
  },
  {
    "id": "hsk1-065",
    "level": 1,
    "syllabusNumber": 65,
    "content": "……在/正在+动词……+呢",
    "group": "动作的态",
    "category": "",
    "detail": "进行态"
  },
  {
    "id": "hsk1-066",
    "level": 1,
    "syllabusNumber": 66,
    "content": "……呢",
    "group": "动作的态",
    "category": "",
    "detail": "进行态"
  },
  {
    "id": "hsk1-067",
    "level": 1,
    "syllabusNumber": 67,
    "content": "钱数表示法",
    "group": "特殊表达法",
    "category": "数的表达法",
    "detail": ""
  },
  {
    "id": "hsk1-068",
    "level": 1,
    "syllabusNumber": 68,
    "content": "序数表达法1：第+数词",
    "group": "特殊表达法",
    "category": "数的表达法",
    "detail": ""
  },
  {
    "id": "hsk1-069",
    "level": 1,
    "syllabusNumber": 69,
    "content": "年、月、日、星期表示法",
    "group": "特殊表达法",
    "category": "时间表示法",
    "detail": ""
  },
  {
    "id": "hsk1-070",
    "level": 1,
    "syllabusNumber": 70,
    "content": "钟点表示法",
    "group": "特殊表达法",
    "category": "时间表示法",
    "detail": ""
  },
  {
    "id": "hsk2-001",
    "level": 2,
    "syllabusNumber": 71,
    "content": "面",
    "group": "语素",
    "category": "后缀",
    "detail": ""
  },
  {
    "id": "hsk2-002",
    "level": 2,
    "syllabusNumber": 72,
    "content": "左、右",
    "group": "词类",
    "category": "名词",
    "detail": "方位名词"
  },
  {
    "id": "hsk2-003",
    "level": 2,
    "syllabusNumber": 73,
    "content": "AA、A一A、A了A、ABAB",
    "group": "词类",
    "category": "动词",
    "detail": "动词重叠"
  },
  {
    "id": "hsk2-004",
    "level": 2,
    "syllabusNumber": 74,
    "content": "可能",
    "group": "词类",
    "category": "动词",
    "detail": "能愿动词"
  },
  {
    "id": "hsk2-005",
    "level": 2,
    "syllabusNumber": 75,
    "content": "帮忙、游泳、跳舞、跑步",
    "group": "词类",
    "category": "动词",
    "detail": "离合词"
  },
  {
    "id": "hsk2-006",
    "level": 2,
    "syllabusNumber": 76,
    "content": "为什么",
    "group": "词类",
    "category": "代词",
    "detail": "疑问代词"
  },
  {
    "id": "hsk2-007",
    "level": 2,
    "syllabusNumber": 77,
    "content": "自己",
    "group": "词类",
    "category": "代词",
    "detail": "人称代词"
  },
  {
    "id": "hsk2-008",
    "level": 2,
    "syllabusNumber": 78,
    "content": "那么、那样、这么、这样、每",
    "group": "词类",
    "category": "代词",
    "detail": "指示代词"
  },
  {
    "id": "hsk2-009",
    "level": 2,
    "syllabusNumber": 79,
    "content": "AA、AABB",
    "group": "词类",
    "category": "形容词",
    "detail": "形容词重叠"
  },
  {
    "id": "hsk2-010",
    "level": 2,
    "syllabusNumber": 80,
    "content": "万、好多、多",
    "group": "词类",
    "category": "数词",
    "detail": ""
  },
  {
    "id": "hsk2-011",
    "level": 2,
    "syllabusNumber": 81,
    "content": "专用名量词：条、位、间、名",
    "group": "词类",
    "category": "量词",
    "detail": "名量词"
  },
  {
    "id": "hsk2-012",
    "level": 2,
    "syllabusNumber": 82,
    "content": "借用名量词：包",
    "group": "词类",
    "category": "量词",
    "detail": "名量词"
  },
  {
    "id": "hsk2-013",
    "level": 2,
    "syllabusNumber": 83,
    "content": "次",
    "group": "词类",
    "category": "量词",
    "detail": "动量词"
  },
  {
    "id": "hsk2-014",
    "level": 2,
    "syllabusNumber": 84,
    "content": "多、好、最",
    "group": "词类",
    "category": "副词",
    "detail": "程度副词"
  },
  {
    "id": "hsk2-015",
    "level": 2,
    "syllabusNumber": 85,
    "content": "一起",
    "group": "词类",
    "category": "副词",
    "detail": "范围副词"
  },
  {
    "id": "hsk2-016",
    "level": 2,
    "syllabusNumber": 86,
    "content": "还2、已经、有时（候）、快、快要、正",
    "group": "词类",
    "category": "副词",
    "detail": "时间副词"
  },
  {
    "id": "hsk2-017",
    "level": 2,
    "syllabusNumber": 87,
    "content": "常、经常",
    "group": "词类",
    "category": "副词",
    "detail": "频率副词"
  },
  {
    "id": "hsk2-018",
    "level": 2,
    "syllabusNumber": 88,
    "content": "别",
    "group": "词类",
    "category": "副词",
    "detail": "否定副词"
  },
  {
    "id": "hsk2-019",
    "level": 2,
    "syllabusNumber": 89,
    "content": "再2、就1",
    "group": "词类",
    "category": "副词",
    "detail": "关联副词"
  },
  {
    "id": "hsk2-020",
    "level": 2,
    "syllabusNumber": 90,
    "content": "都2、就2、还是1",
    "group": "词类",
    "category": "副词",
    "detail": "语气副词"
  },
  {
    "id": "hsk2-021",
    "level": 2,
    "syllabusNumber": 91,
    "content": "从1",
    "group": "词类",
    "category": "介词",
    "detail": "引出时间、处所"
  },
  {
    "id": "hsk2-022",
    "level": 2,
    "syllabusNumber": 92,
    "content": "往",
    "group": "词类",
    "category": "介词",
    "detail": "引出方向、路径"
  },
  {
    "id": "hsk2-023",
    "level": 2,
    "syllabusNumber": 93,
    "content": "从2",
    "group": "词类",
    "category": "介词",
    "detail": "引出方向、路径"
  },
  {
    "id": "hsk2-024",
    "level": 2,
    "syllabusNumber": 94,
    "content": "给",
    "group": "词类",
    "category": "介词",
    "detail": "引出对象"
  },
  {
    "id": "hsk2-025",
    "level": 2,
    "syllabusNumber": 95,
    "content": "比",
    "group": "词类",
    "category": "介词",
    "detail": "引出对象"
  },
  {
    "id": "hsk2-026",
    "level": 2,
    "syllabusNumber": 96,
    "content": "跟1",
    "group": "词类",
    "category": "介词",
    "detail": "引出对象"
  },
  {
    "id": "hsk2-027",
    "level": 2,
    "syllabusNumber": 97,
    "content": "因为1",
    "group": "词类",
    "category": "介词",
    "detail": "引出原因"
  },
  {
    "id": "hsk2-028",
    "level": 2,
    "syllabusNumber": 98,
    "content": "跟2",
    "group": "词类",
    "category": "连词",
    "detail": "连接词或短语"
  },
  {
    "id": "hsk2-029",
    "level": 2,
    "syllabusNumber": 99,
    "content": "但、但是、那、虽然、还是2、因为2、所以",
    "group": "词类",
    "category": "连词",
    "detail": "连接分句或者句子"
  },
  {
    "id": "hsk2-030",
    "level": 2,
    "syllabusNumber": 100,
    "content": "得、地",
    "group": "词类",
    "category": "助词",
    "detail": "结构助词"
  },
  {
    "id": "hsk2-031",
    "level": 2,
    "syllabusNumber": 101,
    "content": "过",
    "group": "词类",
    "category": "助词",
    "detail": "动态助词"
  },
  {
    "id": "hsk2-032",
    "level": 2,
    "syllabusNumber": 102,
    "content": "着",
    "group": "词类",
    "category": "助词",
    "detail": "动态助词"
  },
  {
    "id": "hsk2-033",
    "level": 2,
    "syllabusNumber": 103,
    "content": "呢4、吧2、的2、啊1",
    "group": "词类",
    "category": "助词",
    "detail": "语气助词"
  },
  {
    "id": "hsk2-034",
    "level": 2,
    "syllabusNumber": 104,
    "content": "动补短语1",
    "group": "短语",
    "category": "结构类型",
    "detail": "基本结构类型"
  },
  {
    "id": "hsk2-035",
    "level": 2,
    "syllabusNumber": 105,
    "content": "“的”字短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "其他结构类型"
  },
  {
    "id": "hsk2-036",
    "level": 2,
    "syllabusNumber": 106,
    "content": "连谓短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "其他结构类型"
  },
  {
    "id": "hsk2-037",
    "level": 2,
    "syllabusNumber": 107,
    "content": "兼语短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "其他结构类型"
  },
  {
    "id": "hsk2-038",
    "level": 2,
    "syllabusNumber": 108,
    "content": "",
    "group": "短语",
    "category": "功能类型",
    "detail": "名词性短语"
  },
  {
    "id": "hsk2-039",
    "level": 2,
    "syllabusNumber": 109,
    "content": "",
    "group": "短语",
    "category": "功能类型",
    "detail": "动词性短语"
  },
  {
    "id": "hsk2-040",
    "level": 2,
    "syllabusNumber": 110,
    "content": "",
    "group": "短语",
    "category": "功能类型",
    "detail": "形容词性短语"
  },
  {
    "id": "hsk2-041",
    "level": 2,
    "syllabusNumber": 111,
    "content": "什么的",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk2-042",
    "level": 2,
    "syllabusNumber": 112,
    "content": "还是……吧",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk2-043",
    "level": 2,
    "syllabusNumber": 113,
    "content": "要/快要/就要……了",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk2-044",
    "level": 2,
    "syllabusNumber": 114,
    "content": "都……了",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk2-045",
    "level": 2,
    "syllabusNumber": 115,
    "content": "受事主语",
    "group": "句子成分",
    "category": "主语",
    "detail": ""
  },
  {
    "id": "hsk2-046",
    "level": 2,
    "syllabusNumber": 116,
    "content": "名词性短语作谓语",
    "group": "句子成分",
    "category": "谓语",
    "detail": ""
  },
  {
    "id": "hsk2-047",
    "level": 2,
    "syllabusNumber": 117,
    "content": "动词或动词性短语、主谓短语作定语",
    "group": "句子成分",
    "category": "定语",
    "detail": ""
  },
  {
    "id": "hsk2-048",
    "level": 2,
    "syllabusNumber": 118,
    "content": "动词+错/懂/好/会/完",
    "group": "句子成分",
    "category": "补语",
    "detail": "结果补语1"
  },
  {
    "id": "hsk2-049",
    "level": 2,
    "syllabusNumber": 119,
    "content": "简单趋向补语的趋向意义用法：动词+来/去",
    "group": "句子成分",
    "category": "补语",
    "detail": "趋向补语1"
  },
  {
    "id": "hsk2-050",
    "level": 2,
    "syllabusNumber": 120,
    "content": "简单趋向补语的趋向意义用法：动词+上/下/进/出/过/回",
    "group": "句子成分",
    "category": "补语",
    "detail": "趋向补语1"
  },
  {
    "id": "hsk2-051",
    "level": 2,
    "syllabusNumber": 121,
    "content": "复合趋向补语的趋向意义用法：动词+出来/出去/过来/过去/回来/回去/进来/进去/起来/上来/上去/下来/下去",
    "group": "句子成分",
    "category": "补语",
    "detail": "趋向补语1"
  },
  {
    "id": "hsk2-052",
    "level": 2,
    "syllabusNumber": 122,
    "content": "动词+得+形容词性短语",
    "group": "句子成分",
    "category": "补语",
    "detail": "状态补语1"
  },
  {
    "id": "hsk2-053",
    "level": 2,
    "syllabusNumber": 123,
    "content": "表示动作持续的时间",
    "group": "句子成分",
    "category": "补语",
    "detail": "数量补语2"
  },
  {
    "id": "hsk2-054",
    "level": 2,
    "syllabusNumber": 124,
    "content": "形容词+数量补语",
    "group": "句子成分",
    "category": "补语",
    "detail": "数量补语2"
  },
  {
    "id": "hsk2-055",
    "level": 2,
    "syllabusNumber": 125,
    "content": "主谓句4：主谓谓语句",
    "group": "句子的类型",
    "category": "句型",
    "detail": "单句"
  },
  {
    "id": "hsk2-056",
    "level": 2,
    "syllabusNumber": 126,
    "content": "用“还是”连接的选择问句",
    "group": "句子的类型",
    "category": "句类",
    "detail": "疑问句"
  },
  {
    "id": "hsk2-057",
    "level": 2,
    "syllabusNumber": 127,
    "content": "用“别”的祈使句",
    "group": "句子的类型",
    "category": "句类",
    "detail": "祈使句"
  },
  {
    "id": "hsk2-058",
    "level": 2,
    "syllabusNumber": 128,
    "content": "表示说明或特征",
    "group": "句子的类型",
    "category": "特殊句式",
    "detail": "“是”字句2"
  },
  {
    "id": "hsk2-059",
    "level": 2,
    "syllabusNumber": 129,
    "content": "表示达到",
    "group": "句子的类型",
    "category": "特殊句式",
    "detail": "“有”字句2"
  },
  {
    "id": "hsk2-060",
    "level": 2,
    "syllabusNumber": 130,
    "content": "处所+动词+着(+数量短语)+名词",
    "group": "句子的类型",
    "category": "特殊句式",
    "detail": "存现句2"
  },
  {
    "id": "hsk2-061",
    "level": 2,
    "syllabusNumber": 131,
    "content": "A比B+形容词",
    "group": "句子的类型",
    "category": "特殊句式",
    "detail": "比较句1"
  },
  {
    "id": "hsk2-062",
    "level": 2,
    "syllabusNumber": 132,
    "content": "A比B+形容词+数量补语/程度补语",
    "group": "句子的类型",
    "category": "特殊句式",
    "detail": "比较句1"
  },
  {
    "id": "hsk2-063",
    "level": 2,
    "syllabusNumber": 133,
    "content": "A有/没有B（+这么/那么）+形容词",
    "group": "句子的类型",
    "category": "特殊句式",
    "detail": "比较句1"
  },
  {
    "id": "hsk2-064",
    "level": 2,
    "syllabusNumber": 134,
    "content": "A比B+动词+得+形容词/A+动词+得+比+B+形容词",
    "group": "句子的类型",
    "category": "特殊句式",
    "detail": "比较句1"
  },
  {
    "id": "hsk2-065",
    "level": 2,
    "syllabusNumber": 135,
    "content": "强调时间、地点、方式、动作者",
    "group": "句子的类型",
    "category": "特殊句式",
    "detail": "“是……的”句1"
  },
  {
    "id": "hsk2-066",
    "level": 2,
    "syllabusNumber": 136,
    "content": "表使令：主语+请/叫/让……+宾语1+动词+宾语2",
    "group": "句子的类型",
    "category": "特殊句式",
    "detail": "兼语句1"
  },
  {
    "id": "hsk2-067",
    "level": 2,
    "syllabusNumber": 137,
    "content": "主语+动词+给+宾语1+宾语2",
    "group": "句子的类型",
    "category": "特殊句式",
    "detail": "双宾语句2"
  },
  {
    "id": "hsk2-068",
    "level": 2,
    "syllabusNumber": 138,
    "content": "（是）……，还是……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "选择复句"
  },
  {
    "id": "hsk2-069",
    "level": 2,
    "syllabusNumber": 139,
    "content": "虽然……，但是……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "转折复句"
  },
  {
    "id": "hsk2-070",
    "level": 2,
    "syllabusNumber": 140,
    "content": "因为……，所以……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "因果复句"
  },
  {
    "id": "hsk2-071",
    "level": 2,
    "syllabusNumber": 141,
    "content": "一……就……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "紧缩复句"
  },
  {
    "id": "hsk2-072",
    "level": 2,
    "syllabusNumber": 142,
    "content": "动词+着：表示状态的持续",
    "group": "动作的态",
    "category": "",
    "detail": "持续态"
  },
  {
    "id": "hsk2-073",
    "level": 2,
    "syllabusNumber": 143,
    "content": "动词+着：表示动作的持续",
    "group": "动作的态",
    "category": "",
    "detail": "持续态"
  },
  {
    "id": "hsk2-074",
    "level": 2,
    "syllabusNumber": 144,
    "content": "用动态助词“过”表示",
    "group": "动作的态",
    "category": "",
    "detail": "经历态"
  },
  {
    "id": "hsk2-075",
    "level": 2,
    "syllabusNumber": 145,
    "content": "序数表示法2：数词+量词",
    "group": "特殊表达法",
    "category": "数的表达法",
    "detail": ""
  },
  {
    "id": "hsk2-076",
    "level": 2,
    "syllabusNumber": 146,
    "content": "概数表达法1：用“几”表示概数",
    "group": "特殊表达法",
    "category": "数的表达法",
    "detail": ""
  },
  {
    "id": "hsk2-077",
    "level": 2,
    "syllabusNumber": 147,
    "content": "概数表达法1：数词+多+量词",
    "group": "特殊表达法",
    "category": "数的表达法",
    "detail": ""
  },
  {
    "id": "hsk2-078",
    "level": 2,
    "syllabusNumber": 148,
    "content": "概数表达法1：数词+量词+多",
    "group": "特殊表达法",
    "category": "数的表达法",
    "detail": ""
  },
  {
    "id": "hsk3-001",
    "level": 3,
    "syllabusNumber": 149,
    "content": "老—",
    "group": "语素",
    "category": "前缀",
    "detail": ""
  },
  {
    "id": "hsk3-002",
    "level": 3,
    "syllabusNumber": 150,
    "content": "—家、—子、—员",
    "group": "语素",
    "category": "后缀",
    "detail": ""
  },
  {
    "id": "hsk3-003",
    "level": 3,
    "syllabusNumber": 151,
    "content": "东、南、西、北、北方、东方、南方、西方、中间",
    "group": "词类",
    "category": "名词",
    "detail": "方位名词"
  },
  {
    "id": "hsk3-004",
    "level": 3,
    "syllabusNumber": 152,
    "content": "需要、该、应该、愿意、得",
    "group": "词类",
    "category": "动词",
    "detail": "能愿动词"
  },
  {
    "id": "hsk3-005",
    "level": 3,
    "syllabusNumber": 153,
    "content": "动宾式离合词：放假、见面、结婚、洗澡",
    "group": "词类",
    "category": "动词",
    "detail": "离合词"
  },
  {
    "id": "hsk3-006",
    "level": 3,
    "syllabusNumber": 154,
    "content": "动补式离合词：打开、看见、离开、完成、分开",
    "group": "词类",
    "category": "动词",
    "detail": "离合词"
  },
  {
    "id": "hsk3-007",
    "level": 3,
    "syllabusNumber": 155,
    "content": "怎样",
    "group": "词类",
    "category": "代词",
    "detail": "疑问代词"
  },
  {
    "id": "hsk3-008",
    "level": 3,
    "syllabusNumber": 156,
    "content": "疑问代词的非疑问用法：任指用法：①疑问代词+都……    ②疑问代词+疑问代词",
    "group": "词类",
    "category": "代词",
    "detail": "疑问代词"
  },
  {
    "id": "hsk3-009",
    "level": 3,
    "syllabusNumber": 157,
    "content": "疑问代词的非疑问用法：不定指用法",
    "group": "词类",
    "category": "代词",
    "detail": "疑问代词"
  },
  {
    "id": "hsk3-010",
    "level": 3,
    "syllabusNumber": 158,
    "content": "别人、咱们",
    "group": "词类",
    "category": "代词",
    "detail": "人称代词"
  },
  {
    "id": "hsk3-011",
    "level": 3,
    "syllabusNumber": 159,
    "content": "别的、其他",
    "group": "词类",
    "category": "代词",
    "detail": "指示代词"
  },
  {
    "id": "hsk3-012",
    "level": 3,
    "syllabusNumber": 160,
    "content": "专用名量词：把、双、张、种、层、封、页、辆、节、所、班、段、头、句公斤、斤、角、毛、刻、米",
    "group": "词类",
    "category": "量词",
    "detail": "名量词"
  },
  {
    "id": "hsk3-013",
    "level": 3,
    "syllabusNumber": 161,
    "content": "借用名量词：碗、盘",
    "group": "词类",
    "category": "量词",
    "detail": "名量词"
  },
  {
    "id": "hsk3-014",
    "level": 3,
    "syllabusNumber": 162,
    "content": "口、回、遍、声",
    "group": "词类",
    "category": "量词",
    "detail": "动量词"
  },
  {
    "id": "hsk3-015",
    "level": 3,
    "syllabusNumber": 163,
    "content": "个个、张张",
    "group": "词类",
    "category": "量词",
    "detail": "量词重叠"
  },
  {
    "id": "hsk3-016",
    "level": 3,
    "syllabusNumber": 164,
    "content": "比较、还3、更、特别、挺、有些、越、极",
    "group": "词类",
    "category": "副词",
    "detail": "程度副词"
  },
  {
    "id": "hsk3-017",
    "level": 3,
    "syllabusNumber": 165,
    "content": "就3、一块儿、一共、只、到处、只是",
    "group": "词类",
    "category": "副词",
    "detail": "范围副词"
  },
  {
    "id": "hsk3-018",
    "level": 3,
    "syllabusNumber": 166,
    "content": "才1、马上、先、一会儿、刚、刚刚、一直",
    "group": "词类",
    "category": "副词",
    "detail": "时间副词"
  },
  {
    "id": "hsk3-019",
    "level": 3,
    "syllabusNumber": 167,
    "content": "总、总是、又、常常",
    "group": "词类",
    "category": "副词",
    "detail": "频率副词"
  },
  {
    "id": "hsk3-020",
    "level": 3,
    "syllabusNumber": 168,
    "content": "一边",
    "group": "词类",
    "category": "副词",
    "detail": "关联副词"
  },
  {
    "id": "hsk3-021",
    "level": 3,
    "syllabusNumber": 169,
    "content": "大概、必须、差不多、一定、好像、几乎",
    "group": "词类",
    "category": "副词",
    "detail": "情态副词"
  },
  {
    "id": "hsk3-022",
    "level": 3,
    "syllabusNumber": 170,
    "content": "当然、其实、终于、才2、才3、就4",
    "group": "词类",
    "category": "副词",
    "detail": "语气副词"
  },
  {
    "id": "hsk3-023",
    "level": 3,
    "syllabusNumber": 171,
    "content": "不必、不用",
    "group": "词类",
    "category": "副词",
    "detail": "否定副词"
  },
  {
    "id": "hsk3-024",
    "level": 3,
    "syllabusNumber": 172,
    "content": "为1、向1、关于",
    "group": "词类",
    "category": "介词",
    "detail": "引出对象"
  },
  {
    "id": "hsk3-025",
    "level": 3,
    "syllabusNumber": 173,
    "content": "向2",
    "group": "词类",
    "category": "介词",
    "detail": "引出方向、路径"
  },
  {
    "id": "hsk3-026",
    "level": 3,
    "syllabusNumber": 174,
    "content": "为了、为2",
    "group": "词类",
    "category": "介词",
    "detail": "引出目的、原因"
  },
  {
    "id": "hsk3-027",
    "level": 3,
    "syllabusNumber": 175,
    "content": "把、被",
    "group": "词类",
    "category": "介词",
    "detail": "引出施事、受事"
  },
  {
    "id": "hsk3-028",
    "level": 3,
    "syllabusNumber": 176,
    "content": "根据",
    "group": "词类",
    "category": "介词",
    "detail": "引出凭借、依据"
  },
  {
    "id": "hsk3-029",
    "level": 3,
    "syllabusNumber": 177,
    "content": "或、或者",
    "group": "词类",
    "category": "连词",
    "detail": "连接词或者短语"
  },
  {
    "id": "hsk3-030",
    "level": 3,
    "syllabusNumber": 178,
    "content": "只有、只要、不但、而且、如果、可1、可是、然后",
    "group": "词类",
    "category": "连词",
    "detail": "连接分句或句子"
  },
  {
    "id": "hsk3-031",
    "level": 3,
    "syllabusNumber": 179,
    "content": "的话",
    "group": "词类",
    "category": "助词",
    "detail": "其他助词"
  },
  {
    "id": "hsk3-032",
    "level": 3,
    "syllabusNumber": 180,
    "content": "同位短语",
    "group": "短语",
    "category": "结构类型",
    "detail": "其他结构类型"
  },
  {
    "id": "hsk3-033",
    "level": 3,
    "syllabusNumber": 181,
    "content": "动补短语2",
    "group": "短语",
    "category": "结构类型",
    "detail": "其他结构类型"
  },
  {
    "id": "hsk3-034",
    "level": 3,
    "syllabusNumber": 182,
    "content": "数量重叠：数词+量词+数词+量词",
    "group": "短语",
    "category": "结构类型",
    "detail": "其他结构类型"
  },
  {
    "id": "hsk3-035",
    "level": 3,
    "syllabusNumber": 183,
    "content": "不A 不 B",
    "group": "短语",
    "category": "固定短语",
    "detail": "四字格"
  },
  {
    "id": "hsk3-036",
    "level": 3,
    "syllabusNumber": 184,
    "content": "不一会儿",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk3-037",
    "level": 3,
    "syllabusNumber": 185,
    "content": "看来",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk3-038",
    "level": 3,
    "syllabusNumber": 186,
    "content": "在……看来",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk3-039",
    "level": 3,
    "syllabusNumber": 187,
    "content": "越来越",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk3-040",
    "level": 3,
    "syllabusNumber": 188,
    "content": "看起来",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk3-041",
    "level": 3,
    "syllabusNumber": 189,
    "content": "看上去",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk3-042",
    "level": 3,
    "syllabusNumber": 190,
    "content": "一般来说",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk3-043",
    "level": 3,
    "syllabusNumber": 191,
    "content": "不怎么样",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk3-044",
    "level": 3,
    "syllabusNumber": 192,
    "content": "除了 ……（以外），……还/也/都……",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk3-045",
    "level": 3,
    "syllabusNumber": 193,
    "content": "从……起",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk3-046",
    "level": 3,
    "syllabusNumber": 194,
    "content": "对……来说",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk3-047",
    "level": 3,
    "syllabusNumber": 195,
    "content": "一……也/都+不/没……",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk3-048",
    "level": 3,
    "syllabusNumber": 196,
    "content": "一点儿也不",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk3-049",
    "level": 3,
    "syllabusNumber": 197,
    "content": "越……越……",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk3-050",
    "level": 3,
    "syllabusNumber": 198,
    "content": "（在）……以前/以后/前/后",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk3-051",
    "level": 3,
    "syllabusNumber": 199,
    "content": "X什么(啊)",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk3-052",
    "level": 3,
    "syllabusNumber": 200,
    "content": "该……了",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk3-053",
    "level": 3,
    "syllabusNumber": 201,
    "content": "在……上/下/中",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk3-054",
    "level": 3,
    "syllabusNumber": 202,
    "content": "动词或动词性短语、形容词或形容词性短语作主语",
    "group": "句子成分",
    "category": "主语",
    "detail": ""
  },
  {
    "id": "hsk3-055",
    "level": 3,
    "syllabusNumber": 203,
    "content": "主谓短语作主语",
    "group": "句子成分",
    "category": "主语",
    "detail": ""
  },
  {
    "id": "hsk3-056",
    "level": 3,
    "syllabusNumber": 204,
    "content": "多项定语",
    "group": "句子成分",
    "category": "定语",
    "detail": ""
  },
  {
    "id": "hsk3-057",
    "level": 3,
    "syllabusNumber": 205,
    "content": "动词+到/住/走/上",
    "group": "句子成分",
    "category": "补语",
    "detail": "结果补语2"
  },
  {
    "id": "hsk3-058",
    "level": 3,
    "syllabusNumber": 206,
    "content": "趋向补语的引申用法：表示结果意义：动词+出/起/下",
    "group": "句子成分",
    "category": "补语",
    "detail": "趋向补语2"
  },
  {
    "id": "hsk3-059",
    "level": 3,
    "syllabusNumber": 207,
    "content": "趋向补语的引申用法：表示动作行为的开始：动词+上/起来",
    "group": "句子成分",
    "category": "补语",
    "detail": "趋向补语2"
  },
  {
    "id": "hsk3-060",
    "level": 3,
    "syllabusNumber": 208,
    "content": "趋向补语的引申用法：表示动作行为的持续：动词+下去/下来",
    "group": "句子成分",
    "category": "补语",
    "detail": "趋向补语2"
  },
  {
    "id": "hsk3-061",
    "level": 3,
    "syllabusNumber": 209,
    "content": "动词+得/不+动词/形容词",
    "group": "句子成分",
    "category": "补语",
    "detail": "可能补语1"
  },
  {
    "id": "hsk3-062",
    "level": 3,
    "syllabusNumber": 210,
    "content": "形容词+得很",
    "group": "句子成分",
    "category": "补语",
    "detail": "程度补语1"
  },
  {
    "id": "hsk3-063",
    "level": 3,
    "syllabusNumber": 211,
    "content": "形容词/动词+极了/坏了",
    "group": "句子成分",
    "category": "补语",
    "detail": "程度补语1"
  },
  {
    "id": "hsk3-064",
    "level": 3,
    "syllabusNumber": 212,
    "content": "表示动作结束到某个时间点的间隔时间",
    "group": "句子成分",
    "category": "补语",
    "detail": "数量补语3"
  },
  {
    "id": "hsk3-065",
    "level": 3,
    "syllabusNumber": 213,
    "content": "“怎样+动词”的特指问句",
    "group": "句子的类型",
    "category": "句类",
    "detail": "疑问句"
  },
  {
    "id": "hsk3-066",
    "level": 3,
    "syllabusNumber": 214,
    "content": "用反问句表示强调：不是……吗？",
    "group": "句子的类型",
    "category": "句类",
    "detail": "反问句1"
  },
  {
    "id": "hsk3-067",
    "level": 3,
    "syllabusNumber": 215,
    "content": "主语+把+宾语+动词+在/到+处所",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句1"
  },
  {
    "id": "hsk3-068",
    "level": 3,
    "syllabusNumber": 216,
    "content": "主语+把+宾语1+动词（+给）+宾语2",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句1"
  },
  {
    "id": "hsk3-069",
    "level": 3,
    "syllabusNumber": 217,
    "content": "主语+把+宾语+动词+结果补语/趋向补语/状态补语",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句1"
  },
  {
    "id": "hsk3-070",
    "level": 3,
    "syllabusNumber": 218,
    "content": "主语+被+宾语+动词+其他成分",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "被动句1"
  },
  {
    "id": "hsk3-071",
    "level": 3,
    "syllabusNumber": 219,
    "content": "主语+被+动词+其他成分",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "被动句1"
  },
  {
    "id": "hsk3-072",
    "level": 3,
    "syllabusNumber": 220,
    "content": "“着”表示动作的伴随：动词1+着+动词2",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "连动句2"
  },
  {
    "id": "hsk3-073",
    "level": 3,
    "syllabusNumber": 221,
    "content": "A比B+更/还+形容词",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "比较句2"
  },
  {
    "id": "hsk3-074",
    "level": 3,
    "syllabusNumber": 222,
    "content": "A跟B一样",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "比较句2"
  },
  {
    "id": "hsk3-075",
    "level": 3,
    "syllabusNumber": 223,
    "content": "A跟B一样+形容词",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "比较句2"
  },
  {
    "id": "hsk3-076",
    "level": 3,
    "syllabusNumber": 224,
    "content": "A不比B+形容词",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "比较句2"
  },
  {
    "id": "hsk3-077",
    "level": 3,
    "syllabusNumber": 225,
    "content": "A比B+多/少/早/晚+动词+数量短语",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "比较句2"
  },
  {
    "id": "hsk3-078",
    "level": 3,
    "syllabusNumber": 226,
    "content": "表示出现：处所词+动词+趋向补语/结果补语+动态助词（了）+数量短语+人/物",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "存现句3"
  },
  {
    "id": "hsk3-079",
    "level": 3,
    "syllabusNumber": 227,
    "content": "表示消失：处所词+动词+结果补语+动态助词（了）+数量短语+人/物",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "存现句3"
  },
  {
    "id": "hsk3-080",
    "level": 3,
    "syllabusNumber": 228,
    "content": "强调说话人的看法或态度",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“是……的”句2"
  },
  {
    "id": "hsk3-081",
    "level": 3,
    "syllabusNumber": 229,
    "content": "主语+动词+宾语+动词+补语",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "重动句"
  },
  {
    "id": "hsk3-082",
    "level": 3,
    "syllabusNumber": 230,
    "content": "先……，再/然后……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "承接复句"
  },
  {
    "id": "hsk3-083",
    "level": 3,
    "syllabusNumber": 231,
    "content": "或者……，或者……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "选择复句"
  },
  {
    "id": "hsk3-084",
    "level": 3,
    "syllabusNumber": 232,
    "content": "一会儿……，一会儿……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "并列复句"
  },
  {
    "id": "hsk3-085",
    "level": 3,
    "syllabusNumber": 233,
    "content": "又……，又……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "并列复句"
  },
  {
    "id": "hsk3-086",
    "level": 3,
    "syllabusNumber": 234,
    "content": "一边……，一边……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "并列复句"
  },
  {
    "id": "hsk3-087",
    "level": 3,
    "syllabusNumber": 235,
    "content": "不但……，而且……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "递进复句"
  },
  {
    "id": "hsk3-088",
    "level": 3,
    "syllabusNumber": 236,
    "content": "虽然……，可是……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "转折复句"
  },
  {
    "id": "hsk3-089",
    "level": 3,
    "syllabusNumber": 237,
    "content": "如果……，就……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "假设复句"
  },
  {
    "id": "hsk3-090",
    "level": 3,
    "syllabusNumber": 238,
    "content": "……的话，就……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "假设复句"
  },
  {
    "id": "hsk3-091",
    "level": 3,
    "syllabusNumber": 239,
    "content": "只有……，才……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "条件复句"
  },
  {
    "id": "hsk3-092",
    "level": 3,
    "syllabusNumber": 240,
    "content": "只要……，就……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "条件复句"
  },
  {
    "id": "hsk3-093",
    "level": 3,
    "syllabusNumber": 241,
    "content": "为了……，……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "目的复句"
  },
  {
    "id": "hsk3-094",
    "level": 3,
    "syllabusNumber": 242,
    "content": "……了……（就）……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "紧缩复句"
  },
  {
    "id": "hsk3-095",
    "level": 3,
    "syllabusNumber": 243,
    "content": "概数表达法2：用“大概”表示概数",
    "group": "特殊表达法",
    "category": "数的表达法",
    "detail": ""
  },
  {
    "id": "hsk3-096",
    "level": 3,
    "syllabusNumber": 244,
    "content": "概数表达法2：相邻数词连用表示概数",
    "group": "特殊表达法",
    "category": "数的表达法",
    "detail": ""
  },
  {
    "id": "hsk4-001",
    "level": 4,
    "syllabusNumber": 245,
    "content": "敢",
    "group": "词类",
    "category": "动词",
    "detail": "能愿动词"
  },
  {
    "id": "hsk4-002",
    "level": 4,
    "syllabusNumber": 246,
    "content": "各、各位、各种、任何、此",
    "group": "词类",
    "category": "代词",
    "detail": "指示代词"
  },
  {
    "id": "hsk4-003",
    "level": 4,
    "syllabusNumber": 247,
    "content": "专用名量词：打、袋、棵、台、幅",
    "group": "词类",
    "category": "量词",
    "detail": "名量词"
  },
  {
    "id": "hsk4-004",
    "level": 4,
    "syllabusNumber": 248,
    "content": "借用名量词：脸、手、盒、屋子、桌子",
    "group": "词类",
    "category": "量词",
    "detail": "名量词"
  },
  {
    "id": "hsk4-005",
    "level": 4,
    "syllabusNumber": 249,
    "content": "场、顿、趟",
    "group": "词类",
    "category": "量词",
    "detail": "动量词"
  },
  {
    "id": "hsk4-006",
    "level": 4,
    "syllabusNumber": 250,
    "content": "十分、更加、稍、稍微、尤其、多么",
    "group": "词类",
    "category": "副词",
    "detail": "程度副词"
  },
  {
    "id": "hsk4-007",
    "level": 4,
    "syllabusNumber": 251,
    "content": "共、全、光、仅、仅仅、至少",
    "group": "词类",
    "category": "副词",
    "detail": "范围副词"
  },
  {
    "id": "hsk4-008",
    "level": 4,
    "syllabusNumber": 252,
    "content": "按时、从来、赶紧、赶快、已、忽然、将、将要、从、本来",
    "group": "词类",
    "category": "副词",
    "detail": "时间副词"
  },
  {
    "id": "hsk4-009",
    "level": 4,
    "syllabusNumber": 253,
    "content": "重新、往往、偶尔、再次、老",
    "group": "词类",
    "category": "副词",
    "detail": "频率副词"
  },
  {
    "id": "hsk4-010",
    "level": 4,
    "syllabusNumber": 254,
    "content": "故意、互相、相互",
    "group": "词类",
    "category": "副词",
    "detail": "方式副词"
  },
  {
    "id": "hsk4-011",
    "level": 4,
    "syllabusNumber": 255,
    "content": "却",
    "group": "词类",
    "category": "副词",
    "detail": "关联副词"
  },
  {
    "id": "hsk4-012",
    "level": 4,
    "syllabusNumber": 256,
    "content": "也许、恐怕",
    "group": "词类",
    "category": "副词",
    "detail": "情态副词"
  },
  {
    "id": "hsk4-013",
    "level": 4,
    "syllabusNumber": 257,
    "content": "才4、就5、并1、还4、竟然、究竟、正好、到底、难道、千万、确实、只好、差（一）点儿",
    "group": "词类",
    "category": "副词",
    "detail": "语气副词"
  },
  {
    "id": "hsk4-014",
    "level": 4,
    "syllabusNumber": 258,
    "content": "自、当、由1、随着、等1",
    "group": "词类",
    "category": "介词",
    "detail": "引出时间、处所"
  },
  {
    "id": "hsk4-015",
    "level": 4,
    "syllabusNumber": 259,
    "content": "将、由2、叫、让",
    "group": "词类",
    "category": "介词",
    "detail": "引出施事、受事"
  },
  {
    "id": "hsk4-016",
    "level": 4,
    "syllabusNumber": 260,
    "content": "由于1",
    "group": "词类",
    "category": "介词",
    "detail": "引出原因"
  },
  {
    "id": "hsk4-017",
    "level": 4,
    "syllabusNumber": 261,
    "content": "对于、与1",
    "group": "词类",
    "category": "介词",
    "detail": "引出对象"
  },
  {
    "id": "hsk4-018",
    "level": 4,
    "syllabusNumber": 262,
    "content": "作为、按、按照",
    "group": "词类",
    "category": "介词",
    "detail": "引出凭借、依据"
  },
  {
    "id": "hsk4-019",
    "level": 4,
    "syllabusNumber": 263,
    "content": "并2、而1、与2",
    "group": "词类",
    "category": "连词",
    "detail": "连接词或词组"
  },
  {
    "id": "hsk4-020",
    "level": 4,
    "syllabusNumber": 264,
    "content": "此外、而2、既然、甚至、不过、并且",
    "group": "词类",
    "category": "连词",
    "detail": "连接分句或句子"
  },
  {
    "id": "hsk4-021",
    "level": 4,
    "syllabusNumber": 265,
    "content": "不光、不仅、另外、要是、因此、由于2、加上",
    "group": "词类",
    "category": "连词",
    "detail": "连接分句或句子"
  },
  {
    "id": "hsk4-022",
    "level": 4,
    "syllabusNumber": 266,
    "content": "等2、者、之、就是",
    "group": "词类",
    "category": "助词",
    "detail": "其他助词"
  },
  {
    "id": "hsk4-023",
    "level": 4,
    "syllabusNumber": 267,
    "content": "啊、嗯",
    "group": "词类",
    "category": "叹词",
    "detail": ""
  },
  {
    "id": "hsk4-024",
    "level": 4,
    "syllabusNumber": 268,
    "content": "数词+形容词+量词",
    "group": "短语",
    "category": "结构类型",
    "detail": ""
  },
  {
    "id": "hsk4-025",
    "level": 4,
    "syllabusNumber": 269,
    "content": "一A一B",
    "group": "短语",
    "category": "固定短语",
    "detail": "四字格"
  },
  {
    "id": "hsk4-026",
    "level": 4,
    "syllabusNumber": 270,
    "content": "无A无B",
    "group": "短语",
    "category": "固定短语",
    "detail": "四字格"
  },
  {
    "id": "hsk4-027",
    "level": 4,
    "syllabusNumber": 271,
    "content": "有A有B",
    "group": "短语",
    "category": "固定短语",
    "detail": "四字格"
  },
  {
    "id": "hsk4-028",
    "level": 4,
    "syllabusNumber": 272,
    "content": "来得及/来不及",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk4-029",
    "level": 4,
    "syllabusNumber": 273,
    "content": "有的是",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk4-030",
    "level": 4,
    "syllabusNumber": 274,
    "content": "说不定",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk4-031",
    "level": 4,
    "syllabusNumber": 275,
    "content": "不怎么",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk4-032",
    "level": 4,
    "syllabusNumber": 276,
    "content": "就是说/这就是说",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk4-033",
    "level": 4,
    "syllabusNumber": 277,
    "content": "一+量词+比+一+量词",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-034",
    "level": 4,
    "syllabusNumber": 278,
    "content": "在……方面",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-035",
    "level": 4,
    "syllabusNumber": 279,
    "content": "够……的",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-036",
    "level": 4,
    "syllabusNumber": 280,
    "content": "拿……来说",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-037",
    "level": 4,
    "syllabusNumber": 281,
    "content": "再也不/没……",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-038",
    "level": 4,
    "syllabusNumber": 282,
    "content": "怎么都/也+不/没……",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-039",
    "level": 4,
    "syllabusNumber": 283,
    "content": "为了……而……",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-040",
    "level": 4,
    "syllabusNumber": 284,
    "content": "动词+一X是一X",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-041",
    "level": 4,
    "syllabusNumber": 285,
    "content": "（没）有什么（好）X的",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-042",
    "level": 4,
    "syllabusNumber": 286,
    "content": "X是X，Y是Y",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-043",
    "level": 4,
    "syllabusNumber": 287,
    "content": "X也得X，不X也得X",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-044",
    "level": 4,
    "syllabusNumber": 288,
    "content": "X就是了",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-045",
    "level": 4,
    "syllabusNumber": 289,
    "content": "还X呢",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-046",
    "level": 4,
    "syllabusNumber": 290,
    "content": "你X你的吧",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-047",
    "level": 4,
    "syllabusNumber": 291,
    "content": "让/叫你X你就X",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-048",
    "level": 4,
    "syllabusNumber": 292,
    "content": "说什么/怎么（着）也得X",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-049",
    "level": 4,
    "syllabusNumber": 293,
    "content": "X就X（点儿）吧",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-050",
    "level": 4,
    "syllabusNumber": 294,
    "content": "X是X",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk4-051",
    "level": 4,
    "syllabusNumber": 295,
    "content": "形容词/心理动词+死了/厉害",
    "group": "句子成分",
    "category": "",
    "detail": "程度补语2"
  },
  {
    "id": "hsk4-052",
    "level": 4,
    "syllabusNumber": 296,
    "content": "动词+得/不+了",
    "group": "句子成分",
    "category": "",
    "detail": "可能补语2"
  },
  {
    "id": "hsk4-053",
    "level": 4,
    "syllabusNumber": 297,
    "content": "难道……吗？",
    "group": "句子的类型",
    "category": "句类",
    "detail": "反问句2"
  },
  {
    "id": "hsk4-054",
    "level": 4,
    "syllabusNumber": 298,
    "content": "由疑问代词构成的反问句",
    "group": "句子的类型",
    "category": "句类",
    "detail": "反问句2"
  },
  {
    "id": "hsk4-055",
    "level": 4,
    "syllabusNumber": 299,
    "content": "主语+把+宾语+动词（+一/了）+动词",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句2"
  },
  {
    "id": "hsk4-056",
    "level": 4,
    "syllabusNumber": 300,
    "content": "主语+把+宾语+动词+了",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句2"
  },
  {
    "id": "hsk4-057",
    "level": 4,
    "syllabusNumber": 301,
    "content": "主语+把+宾语+动词+动量补语/时量补语",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句2"
  },
  {
    "id": "hsk4-058",
    "level": 4,
    "syllabusNumber": 302,
    "content": "主语+把+宾语+状语+动词",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句2"
  },
  {
    "id": "hsk4-059",
    "level": 4,
    "syllabusNumber": 303,
    "content": "主语+叫/让+宾语+动词+其他成分",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "被动句2"
  },
  {
    "id": "hsk4-060",
    "level": 4,
    "syllabusNumber": 304,
    "content": "表爱憎义：主语+表扬/批评+宾语1+动词+宾语2",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "兼语句2"
  },
  {
    "id": "hsk4-061",
    "level": 4,
    "syllabusNumber": 305,
    "content": "表称谓或认定义：主语+收/选+宾语1+做/当/为+宾语2",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "兼语句2"
  },
  {
    "id": "hsk4-062",
    "level": 4,
    "syllabusNumber": 306,
    "content": "表致使：主语+使/让+人称代词+动词短语",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "兼语句2"
  },
  {
    "id": "hsk4-063",
    "level": 4,
    "syllabusNumber": 307,
    "content": "A不如B（+形容词）",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "比较句3"
  },
  {
    "id": "hsk4-064",
    "level": 4,
    "syllabusNumber": 308,
    "content": "跟……相比",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "比较句3"
  },
  {
    "id": "hsk4-065",
    "level": 4,
    "syllabusNumber": 309,
    "content": "用双重否定表示强调",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "双重否定句"
  },
  {
    "id": "hsk4-066",
    "level": 4,
    "syllabusNumber": 310,
    "content": "不是……，而是……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "并列复句"
  },
  {
    "id": "hsk4-067",
    "level": 4,
    "syllabusNumber": 311,
    "content": "既……，又/也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "并列复句"
  },
  {
    "id": "hsk4-068",
    "level": 4,
    "syllabusNumber": 312,
    "content": "一方面……，另一方面……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "并列复句"
  },
  {
    "id": "hsk4-069",
    "level": 4,
    "syllabusNumber": 313,
    "content": "首先……，其次……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "承接复句"
  },
  {
    "id": "hsk4-070",
    "level": 4,
    "syllabusNumber": 314,
    "content": "首先……，然后……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "承接复句"
  },
  {
    "id": "hsk4-071",
    "level": 4,
    "syllabusNumber": 315,
    "content": "……，于是……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "承接复句"
  },
  {
    "id": "hsk4-072",
    "level": 4,
    "syllabusNumber": 316,
    "content": "……,甚至……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "递进复句"
  },
  {
    "id": "hsk4-073",
    "level": 4,
    "syllabusNumber": 317,
    "content": "不仅/不光……，还/而且……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "递进复句"
  },
  {
    "id": "hsk4-074",
    "level": 4,
    "syllabusNumber": 318,
    "content": "……，并且……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "递进复句"
  },
  {
    "id": "hsk4-075",
    "level": 4,
    "syllabusNumber": 319,
    "content": "连……也/都……，……更……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "递进复句"
  },
  {
    "id": "hsk4-076",
    "level": 4,
    "syllabusNumber": 320,
    "content": "不是……，就是……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "选择复句"
  },
  {
    "id": "hsk4-077",
    "level": 4,
    "syllabusNumber": 321,
    "content": "尽管……，但是/可是……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "转折复句"
  },
  {
    "id": "hsk4-078",
    "level": 4,
    "syllabusNumber": 322,
    "content": "……，然而……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "转折复句"
  },
  {
    "id": "hsk4-079",
    "level": 4,
    "syllabusNumber": 323,
    "content": "……，不过……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "转折复句"
  },
  {
    "id": "hsk4-080",
    "level": 4,
    "syllabusNumber": 324,
    "content": "……X是X，就是/不过……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "转折复句"
  },
  {
    "id": "hsk4-081",
    "level": 4,
    "syllabusNumber": 325,
    "content": "……，否则……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "假设复句"
  },
  {
    "id": "hsk4-082",
    "level": 4,
    "syllabusNumber": 326,
    "content": "要是……，就……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "假设复句"
  },
  {
    "id": "hsk4-083",
    "level": 4,
    "syllabusNumber": 327,
    "content": "要是……，（就）……，否则……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "假设复句"
  },
  {
    "id": "hsk4-084",
    "level": 4,
    "syllabusNumber": 328,
    "content": "不管……，都/也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "条件复句"
  },
  {
    "id": "hsk4-085",
    "level": 4,
    "syllabusNumber": 329,
    "content": "无论……，都/也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "条件复句"
  },
  {
    "id": "hsk4-086",
    "level": 4,
    "syllabusNumber": 330,
    "content": "既然……，就……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "因果复句"
  },
  {
    "id": "hsk4-087",
    "level": 4,
    "syllabusNumber": 331,
    "content": "（由于）……，因此……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "因果复句"
  },
  {
    "id": "hsk4-088",
    "level": 4,
    "syllabusNumber": 332,
    "content": "……，好……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "目的复句"
  },
  {
    "id": "hsk4-089",
    "level": 4,
    "syllabusNumber": 333,
    "content": "即使……，也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "让步复句"
  },
  {
    "id": "hsk4-090",
    "level": 4,
    "syllabusNumber": 334,
    "content": "就是……，也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "让步复句"
  },
  {
    "id": "hsk4-091",
    "level": 4,
    "syllabusNumber": 335,
    "content": "无标记",
    "group": "句子的类型",
    "category": "复句",
    "detail": "紧缩复句"
  },
  {
    "id": "hsk4-092",
    "level": 4,
    "syllabusNumber": 336,
    "content": "不……也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "紧缩复句"
  },
  {
    "id": "hsk4-093",
    "level": 4,
    "syllabusNumber": 337,
    "content": "概数表示法3：数词+来+量词",
    "group": "特殊表达法",
    "category": "数的表示法",
    "detail": ""
  },
  {
    "id": "hsk4-094",
    "level": 4,
    "syllabusNumber": 338,
    "content": "用“大约、左右、前后”表示概数",
    "group": "特殊表达法",
    "category": "数的表示法",
    "detail": ""
  },
  {
    "id": "hsk4-095",
    "level": 4,
    "syllabusNumber": 339,
    "content": "小数、分数、百分数、倍数的表示法",
    "group": "特殊表达法",
    "category": "数的表示法",
    "detail": ""
  },
  {
    "id": "hsk5-001",
    "level": 5,
    "syllabusNumber": 340,
    "content": "—头",
    "group": "语素",
    "category": "后缀",
    "detail": ""
  },
  {
    "id": "hsk5-002",
    "level": 5,
    "syllabusNumber": 341,
    "content": "彼此、如此、本",
    "group": "词类",
    "category": "代词",
    "detail": "指示代词"
  },
  {
    "id": "hsk5-003",
    "level": 5,
    "syllabusNumber": 342,
    "content": "册、朵、届、颗、匹、行、架、群、支、根、批、束、副、集、周",
    "group": "词类",
    "category": "量词",
    "detail": "名量词"
  },
  {
    "id": "hsk5-004",
    "level": 5,
    "syllabusNumber": 343,
    "content": "眼",
    "group": "词类",
    "category": "量词",
    "detail": "动量词"
  },
  {
    "id": "hsk5-005",
    "level": 5,
    "syllabusNumber": 344,
    "content": "过于、相当、较1、可2、格外、极其",
    "group": "词类",
    "category": "副词",
    "detail": "程度副词"
  },
  {
    "id": "hsk5-006",
    "level": 5,
    "syllabusNumber": 345,
    "content": "时刻、曾经、立刻、连忙、始终、早已、即将、急忙、渐渐、尽快、早晚",
    "group": "词类",
    "category": "副词",
    "detail": "时间副词"
  },
  {
    "id": "hsk5-007",
    "level": 5,
    "syllabusNumber": 346,
    "content": "老是、通常、时常",
    "group": "词类",
    "category": "副词",
    "detail": "频率副词"
  },
  {
    "id": "hsk5-008",
    "level": 5,
    "syllabusNumber": 347,
    "content": "尽量、亲自",
    "group": "词类",
    "category": "副词",
    "detail": "方式副词"
  },
  {
    "id": "hsk5-009",
    "level": 5,
    "syllabusNumber": 348,
    "content": "便、一旦",
    "group": "词类",
    "category": "副词",
    "detail": "关联副词"
  },
  {
    "id": "hsk5-010",
    "level": 5,
    "syllabusNumber": 349,
    "content": "似乎、仿佛",
    "group": "词类",
    "category": "副词",
    "detail": "情态副词"
  },
  {
    "id": "hsk5-011",
    "level": 5,
    "syllabusNumber": 350,
    "content": "毕竟、居然、反正、根本、果然、简直、绝对、的确、反而、白、刚好、可3",
    "group": "词类",
    "category": "副词",
    "detail": "语气副词"
  },
  {
    "id": "hsk5-012",
    "level": 5,
    "syllabusNumber": 351,
    "content": "自从",
    "group": "词类",
    "category": "介词",
    "detail": "引出时间、处所"
  },
  {
    "id": "hsk5-013",
    "level": 5,
    "syllabusNumber": 352,
    "content": "朝、沿（着）",
    "group": "词类",
    "category": "介词",
    "detail": "引出方向、路径"
  },
  {
    "id": "hsk5-014",
    "level": 5,
    "syllabusNumber": 353,
    "content": "替、同1、较2",
    "group": "词类",
    "category": "介词",
    "detail": "引出对象"
  },
  {
    "id": "hsk5-015",
    "level": 5,
    "syllabusNumber": 354,
    "content": "凭",
    "group": "词类",
    "category": "介词",
    "detail": "引出凭借、依据"
  },
  {
    "id": "hsk5-016",
    "level": 5,
    "syllabusNumber": 355,
    "content": "据",
    "group": "词类",
    "category": "介词",
    "detail": "引出凭借、依据"
  },
  {
    "id": "hsk5-017",
    "level": 5,
    "syllabusNumber": 356,
    "content": "依据",
    "group": "词类",
    "category": "介词",
    "detail": "引出凭借、依据"
  },
  {
    "id": "hsk5-018",
    "level": 5,
    "syllabusNumber": 357,
    "content": "以及、同2",
    "group": "词类",
    "category": "连词",
    "detail": "连接词或词组"
  },
  {
    "id": "hsk5-019",
    "level": 5,
    "syllabusNumber": 358,
    "content": "从而、可见、假如、总之",
    "group": "词类",
    "category": "连词",
    "detail": "连接分句或句子"
  },
  {
    "id": "hsk5-020",
    "level": 5,
    "syllabusNumber": 359,
    "content": "似的",
    "group": "词类",
    "category": "助词",
    "detail": "其他助词"
  },
  {
    "id": "hsk5-021",
    "level": 5,
    "syllabusNumber": 360,
    "content": "A来A去",
    "group": "短语",
    "category": "固定短语",
    "detail": "四字格"
  },
  {
    "id": "hsk5-022",
    "level": 5,
    "syllabusNumber": 361,
    "content": "A着A着",
    "group": "短语",
    "category": "固定短语",
    "detail": "四字格"
  },
  {
    "id": "hsk5-023",
    "level": 5,
    "syllabusNumber": 362,
    "content": "没A没B",
    "group": "短语",
    "category": "固定短语",
    "detail": "四字格"
  },
  {
    "id": "hsk5-024",
    "level": 5,
    "syllabusNumber": 363,
    "content": "说A就A",
    "group": "短语",
    "category": "固定短语",
    "detail": "四字格"
  },
  {
    "id": "hsk5-025",
    "level": 5,
    "syllabusNumber": 364,
    "content": "不得了",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk5-026",
    "level": 5,
    "syllabusNumber": 365,
    "content": "用不着",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk5-027",
    "level": 5,
    "syllabusNumber": 366,
    "content": "从……来看",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-028",
    "level": 5,
    "syllabusNumber": 367,
    "content": "A的A，B的B",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-029",
    "level": 5,
    "syllabusNumber": 368,
    "content": "（自）……以来",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-030",
    "level": 5,
    "syllabusNumber": 369,
    "content": "由……组成",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-031",
    "level": 5,
    "syllabusNumber": 370,
    "content": "X也不是，Y也不是",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-032",
    "level": 5,
    "syllabusNumber": 371,
    "content": "X也X不得，Y也Y不得",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-033",
    "level": 5,
    "syllabusNumber": 372,
    "content": "X是它，Y也是它",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-034",
    "level": 5,
    "syllabusNumber": 373,
    "content": "X着也是X着",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-035",
    "level": 5,
    "syllabusNumber": 374,
    "content": "不管怎样说",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-036",
    "level": 5,
    "syllabusNumber": 375,
    "content": "真有你/他/她的",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-037",
    "level": 5,
    "syllabusNumber": 376,
    "content": "X什么X",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-038",
    "level": 5,
    "syllabusNumber": 377,
    "content": "什么X不X（的）",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-039",
    "level": 5,
    "syllabusNumber": 378,
    "content": "不X白不X",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-040",
    "level": 5,
    "syllabusNumber": 379,
    "content": "X来X去，都是/就是……",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-041",
    "level": 5,
    "syllabusNumber": 380,
    "content": "动词+什么（就）是什么",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk5-042",
    "level": 5,
    "syllabusNumber": 381,
    "content": "多项状语",
    "group": "句子成分",
    "category": "状语",
    "detail": ""
  },
  {
    "id": "hsk5-043",
    "level": 5,
    "syllabusNumber": 382,
    "content": "动词+得/不得",
    "group": "句子成分",
    "category": "补语",
    "detail": "可能补语2"
  },
  {
    "id": "hsk5-044",
    "level": 5,
    "syllabusNumber": 383,
    "content": "形容词/心理动词+得+不得了",
    "group": "句子成分",
    "category": "补语",
    "detail": "程度补语2"
  },
  {
    "id": "hsk5-045",
    "level": 5,
    "syllabusNumber": 384,
    "content": "趋向补语的引申用法：表示状态意义：动词/形容词+下来/下去/起来/过来/过去",
    "group": "句子成分",
    "category": "补语",
    "detail": "趋向补语3"
  },
  {
    "id": "hsk5-046",
    "level": 5,
    "syllabusNumber": 385,
    "content": "动词/形容词+得+动词短语",
    "group": "句子成分",
    "category": "补语",
    "detail": "状态补语2"
  },
  {
    "id": "hsk5-047",
    "level": 5,
    "syllabusNumber": 386,
    "content": "动词/形容词+得+主谓短语",
    "group": "句子成分",
    "category": "补语",
    "detail": "状态补语2"
  },
  {
    "id": "hsk5-048",
    "level": 5,
    "syllabusNumber": 387,
    "content": "动词/形容词+得+固定短语",
    "group": "句子成分",
    "category": "补语",
    "detail": "状态补语2"
  },
  {
    "id": "hsk5-049",
    "level": 5,
    "syllabusNumber": 388,
    "content": "表示存在、具有：主语+有+着+宾语",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“有”字句3"
  },
  {
    "id": "hsk5-050",
    "level": 5,
    "syllabusNumber": 389,
    "content": "表示附着：主语+动词+有+宾语",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“有”字句3"
  },
  {
    "id": "hsk5-051",
    "level": 5,
    "syllabusNumber": 390,
    "content": "主语+把+宾语+一+动词",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句3"
  },
  {
    "id": "hsk5-052",
    "level": 5,
    "syllabusNumber": 391,
    "content": "主语+把+宾语1+动词+宾语2",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句3"
  },
  {
    "id": "hsk5-053",
    "level": 5,
    "syllabusNumber": 392,
    "content": "前后两个动词性词语具有因果、转折、条件关系",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "连动句3"
  },
  {
    "id": "hsk5-054",
    "level": 5,
    "syllabusNumber": 393,
    "content": "A+形容词+B+数量补语",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "比较句4"
  },
  {
    "id": "hsk5-055",
    "level": 5,
    "syllabusNumber": 394,
    "content": "主语+被/叫/让+宾语+给+动词+其他成分",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "被动句3"
  },
  {
    "id": "hsk5-056",
    "level": 5,
    "syllabusNumber": 395,
    "content": "……，便……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "承接复句"
  },
  {
    "id": "hsk5-057",
    "level": 5,
    "syllabusNumber": 396,
    "content": "或是……，或是……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "选择复句"
  },
  {
    "id": "hsk5-058",
    "level": 5,
    "syllabusNumber": 397,
    "content": "一旦……，就……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "假设复句"
  },
  {
    "id": "hsk5-059",
    "level": 5,
    "syllabusNumber": 398,
    "content": "假如……，（就）……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "假设复句"
  },
  {
    "id": "hsk5-060",
    "level": 5,
    "syllabusNumber": 399,
    "content": "万一……，（就）……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "假设复句"
  },
  {
    "id": "hsk5-061",
    "level": 5,
    "syllabusNumber": 400,
    "content": "……，要不然/不然……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "假设复句"
  },
  {
    "id": "hsk5-062",
    "level": 5,
    "syllabusNumber": 401,
    "content": "……，因而……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "因果复句"
  },
  {
    "id": "hsk5-063",
    "level": 5,
    "syllabusNumber": 402,
    "content": "……，可见……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "因果复句"
  },
  {
    "id": "hsk5-064",
    "level": 5,
    "syllabusNumber": 403,
    "content": "哪怕……，也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "让步复句"
  },
  {
    "id": "hsk5-065",
    "level": 5,
    "syllabusNumber": 404,
    "content": "不但不/不但没有……，反而……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "递进复句"
  },
  {
    "id": "hsk5-066",
    "level": 5,
    "syllabusNumber": 405,
    "content": "不是……，还/还是……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "递进复句"
  },
  {
    "id": "hsk5-067",
    "level": 5,
    "syllabusNumber": 406,
    "content": "……，为的是……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "目的复句"
  },
  {
    "id": "hsk5-068",
    "level": 5,
    "syllabusNumber": 407,
    "content": "没有……就没有……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "紧缩复句"
  },
  {
    "id": "hsk5-069",
    "level": 5,
    "syllabusNumber": 408,
    "content": "不……不……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "紧缩复句"
  },
  {
    "id": "hsk5-070",
    "level": 5,
    "syllabusNumber": 409,
    "content": "再……也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "紧缩复句"
  },
  {
    "id": "hsk6-001",
    "level": 6,
    "syllabusNumber": 410,
    "content": "超—、多—、反—、无—、亚—、准—",
    "group": "语素",
    "category": "类前缀",
    "detail": ""
  },
  {
    "id": "hsk6-002",
    "level": 6,
    "syllabusNumber": 411,
    "content": "—化、—式、—型、—性",
    "group": "语素",
    "category": "类后缀",
    "detail": ""
  },
  {
    "id": "hsk6-003",
    "level": 6,
    "syllabusNumber": 412,
    "content": "人家",
    "group": "词类",
    "category": "代词",
    "detail": "人称代词"
  },
  {
    "id": "hsk6-004",
    "level": 6,
    "syllabusNumber": 413,
    "content": "专用名量词：串、滴、枝、扇、卷1、卷2",
    "group": "词类",
    "category": "量词",
    "detail": "名量词"
  },
  {
    "id": "hsk6-005",
    "level": 6,
    "syllabusNumber": 414,
    "content": "番",
    "group": "词类",
    "category": "量词",
    "detail": "动量词"
  },
  {
    "id": "hsk6-006",
    "level": 6,
    "syllabusNumber": 415,
    "content": "特、异常、较为",
    "group": "词类",
    "category": "副词",
    "detail": "程度副词"
  },
  {
    "id": "hsk6-007",
    "level": 6,
    "syllabusNumber": 416,
    "content": "净、一同、大都",
    "group": "词类",
    "category": "副词",
    "detail": "范围副词"
  },
  {
    "id": "hsk6-008",
    "level": 6,
    "syllabusNumber": 417,
    "content": "一时、不时、仍旧、依旧、一向",
    "group": "词类",
    "category": "副词",
    "detail": "时间副词"
  },
  {
    "id": "hsk6-009",
    "level": 6,
    "syllabusNumber": 418,
    "content": "一再、再三",
    "group": "词类",
    "category": "副词",
    "detail": "频率副词"
  },
  {
    "id": "hsk6-010",
    "level": 6,
    "syllabusNumber": 419,
    "content": "不禁、赶忙、特地、特意、偷偷",
    "group": "词类",
    "category": "副词",
    "detail": "方式副词"
  },
  {
    "id": "hsk6-011",
    "level": 6,
    "syllabusNumber": 420,
    "content": "未必",
    "group": "词类",
    "category": "副词",
    "detail": "否定副词"
  },
  {
    "id": "hsk6-012",
    "level": 6,
    "syllabusNumber": 421,
    "content": "恰好、倒是、干脆、明明、总算",
    "group": "词类",
    "category": "副词",
    "detail": "语气副词"
  },
  {
    "id": "hsk6-013",
    "level": 6,
    "syllabusNumber": 422,
    "content": "于",
    "group": "词类",
    "category": "介词",
    "detail": "引出时间、处所"
  },
  {
    "id": "hsk6-014",
    "level": 6,
    "syllabusNumber": 423,
    "content": "至于",
    "group": "词类",
    "category": "介词",
    "detail": "引出对象"
  },
  {
    "id": "hsk6-015",
    "level": 6,
    "syllabusNumber": 424,
    "content": "因",
    "group": "词类",
    "category": "介词",
    "detail": "引出目的、原因"
  },
  {
    "id": "hsk6-016",
    "level": 6,
    "syllabusNumber": 425,
    "content": "除",
    "group": "词类",
    "category": "介词",
    "detail": "表示排除"
  },
  {
    "id": "hsk6-017",
    "level": 6,
    "syllabusNumber": 426,
    "content": "不料",
    "group": "词类",
    "category": "连词",
    "detail": "连接分句或句子"
  },
  {
    "id": "hsk6-018",
    "level": 6,
    "syllabusNumber": 427,
    "content": "所",
    "group": "词类",
    "category": "助词",
    "detail": "结构助词"
  },
  {
    "id": "hsk6-019",
    "level": 6,
    "syllabusNumber": 428,
    "content": "啦、嘛",
    "group": "词类",
    "category": "助词",
    "detail": "语气助词"
  },
  {
    "id": "hsk6-020",
    "level": 6,
    "syllabusNumber": 429,
    "content": "也好",
    "group": "词类",
    "category": "助词",
    "detail": "其他助词"
  },
  {
    "id": "hsk6-021",
    "level": 6,
    "syllabusNumber": 430,
    "content": "A这A那",
    "group": "短语",
    "category": "固定短语",
    "detail": "四字格"
  },
  {
    "id": "hsk6-022",
    "level": 6,
    "syllabusNumber": 431,
    "content": "左A右B",
    "group": "短语",
    "category": "固定短语",
    "detail": "四字格"
  },
  {
    "id": "hsk6-023",
    "level": 6,
    "syllabusNumber": 432,
    "content": "好（不）容易",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk6-024",
    "level": 6,
    "syllabusNumber": 433,
    "content": "那倒（也）是",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk6-025",
    "level": 6,
    "syllabusNumber": 434,
    "content": "算了",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk6-026",
    "level": 6,
    "syllabusNumber": 435,
    "content": "得了",
    "group": "短语",
    "category": "固定短语",
    "detail": "其他"
  },
  {
    "id": "hsk6-027",
    "level": 6,
    "syllabusNumber": 436,
    "content": "A一+量词，B一+量词",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-028",
    "level": 6,
    "syllabusNumber": 437,
    "content": "东一A，西一A",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-029",
    "level": 6,
    "syllabusNumber": 438,
    "content": "到……为止",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-030",
    "level": 6,
    "syllabusNumber": 439,
    "content": "X到Y头上来了",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-031",
    "level": 6,
    "syllabusNumber": 440,
    "content": "不X不……，一X……",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-032",
    "level": 6,
    "syllabusNumber": 441,
    "content": "好你个X",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-033",
    "level": 6,
    "syllabusNumber": 442,
    "content": "早（也）不X，晚（也）不X",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-034",
    "level": 6,
    "syllabusNumber": 443,
    "content": "看/瞧+把+宾语（施事）+X得",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-035",
    "level": 6,
    "syllabusNumber": 444,
    "content": "放着X不Y",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-036",
    "level": 6,
    "syllabusNumber": 445,
    "content": "X了就X了，（没）有……",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-037",
    "level": 6,
    "syllabusNumber": 446,
    "content": "这/那也不X，那/这也不Y",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-038",
    "level": 6,
    "syllabusNumber": 447,
    "content": "X归X，Y归Y",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-039",
    "level": 6,
    "syllabusNumber": 448,
    "content": "看你X的/瞧他X的",
    "group": "固定格式",
    "category": "",
    "detail": ""
  },
  {
    "id": "hsk6-040",
    "level": 6,
    "syllabusNumber": 449,
    "content": "动词/形容词+透+了",
    "group": "句子成分",
    "category": "补语",
    "detail": "程度补语3"
  },
  {
    "id": "hsk6-041",
    "level": 6,
    "syllabusNumber": 450,
    "content": "主语（非生物体）+把+宾语+动词+其他成分",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句4"
  },
  {
    "id": "hsk6-042",
    "level": 6,
    "syllabusNumber": 451,
    "content": "主语+把+宾语（施事）+动词+其他成分",
    "group": "句子的类型",
    "category": "特殊句型",
    "detail": "“把”字句4"
  },
  {
    "id": "hsk6-043",
    "level": 6,
    "syllabusNumber": 452,
    "content": "一时……一时……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "并列复句"
  },
  {
    "id": "hsk6-044",
    "level": 6,
    "syllabusNumber": 453,
    "content": "要么……，要么……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "选择复句"
  },
  {
    "id": "hsk6-045",
    "level": 6,
    "syllabusNumber": 454,
    "content": "虽……，但/可/却/也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "转折复句"
  },
  {
    "id": "hsk6-046",
    "level": 6,
    "syllabusNumber": 455,
    "content": "凡是……，都……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "条件复句"
  },
  {
    "id": "hsk6-047",
    "level": 6,
    "syllabusNumber": 456,
    "content": "除非……，才……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "条件复句"
  },
  {
    "id": "hsk6-048",
    "level": 6,
    "syllabusNumber": 457,
    "content": "除非……，否则/不然……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "条件复句"
  },
  {
    "id": "hsk6-049",
    "level": 6,
    "syllabusNumber": 458,
    "content": "就算……，也……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "让步复句"
  },
  {
    "id": "hsk6-050",
    "level": 6,
    "syllabusNumber": 459,
    "content": "……，以便……",
    "group": "句子的类型",
    "category": "复句",
    "detail": "目的复句"
  }
];
