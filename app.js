const LANGUAGES = [
  {
    id: "python",
    name: "Python",
    logo: "Py",
    category: "مبتدئ",
    accent: "#ffd166",
    tint: "#3a3020",
    desc: "لغة سهلة وواضحة للويب والذكاء الاصطناعي وتحليل البيانات.",
    snippet: 'name = "Developer"\nprint(f"Hello, {name}!")',
    concepts: [
      ["المتغيرات", 'احفظ قيمة باسم مثل name = "Developer".'],
      ["الطباعة", "تُظهر print() النتيجة على الشاشة."],
      ["القوائم", "تجمع عدة قيم داخل [ ] ويمكنك إضافة عناصر إليها."],
    ],
    questions: [
      [
        "ما وظيفة print()؟",
        ["عرض نتيجة على الشاشة", "حذف ملف", "إنشاء حلقة"],
        0,
      ],
      ["ما الرمز المستخدم للتعليق؟", ["//", "#", "<!--"], 1],
      ["أي نوع يخزن True أو False؟", ["str", "bool", "list"], 1],
      ["كيف تنشئ دالة؟", ["func", "def", "function"], 1],
    ],
  },
  {
    id: "javascript",
    name: "JavaScript",
    logo: "JS",
    category: "ويب",
    accent: "#ffd84d",
    tint: "#39351c",
    desc: "لغة تفاعلية تشغّل مواقع الويب وتطبيقات الخوادم.",
    snippet: 'const name = "Developer";\nconsole.log(`Hello, ${name}!`);',
    concepts: [
      ["المتغيرات", "استخدم const للقيمة الثابتة وlet للقيمة التي تتغير."],
      ["الطباعة", "console.log() يرسل النتيجة إلى وحدة التحكم."],
      ["الدوال", "اكتب function أو استخدم الصيغة السهمية =>."],
    ],
    questions: [
      [
        "ما الدالة التي تطبع في وحدة التحكم؟",
        ["print()", "console.log()", "echo()"],
        1,
      ],
      ["أي كلمة تنشئ متغيرًا قابلًا للتغيير؟", ["let", "fixed", "varname"], 0],
      ["ما نوع القيمة في Boolean؟", ["نص فقط", "true أو false", "قائمة"], 1],
      ["أي عامل يقارن القيمة والنوع معًا؟", ["==", "=", "==="], 2],
    ],
  },
  {
    id: "typescript",
    name: "TypeScript",
    logo: "TS",
    category: "ويب",
    accent: "#70a7ff",
    tint: "#202d47",
    desc: "JavaScript مع أنواع تساعدك على اكتشاف الأخطاء مبكرًا.",
    snippet: 'const name: string = "Developer";\nconsole.log(name);',
    concepts: [
      ["الأنواع", "حدّد نوع المتغير مثل string أو number."],
      ["التحقق", "تُظهر أخطاء الأنواع قبل تشغيل البرنامج."],
      ["التوافق", "تُحوّل TypeScript إلى JavaScript للمتصفح."],
    ],
    questions: [
      [
        "ما فائدة TypeScript الأساسية؟",
        ["إضافة أنواع ثابتة", "تصميم الصور", "إنشاء قواعد بيانات فقط"],
        0,
      ],
      ["أي نوع يمثل نصًا؟", ["text", "string", "charlist"], 1],
      ["إلى أي لغة تُحوّل عادة؟", ["Python", "JavaScript", "C++"], 1],
      ["أي عامل يوضح نوعًا في تعريف المتغير؟", [":", "@", "#"], 0],
    ],
  },
  {
    id: "java",
    name: "Java",
    logo: "J",
    category: "تطبيقات",
    accent: "#ff9a67",
    tint: "#3b2927",
    desc: "لغة متعددة الاستخدامات لتطبيقات المؤسسات وأندرويد.",
    snippet:
      'class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello!");\n  }\n}',
    concepts: [
      ["الفئات", "تُنظّم البرامج داخل classes."],
      ["الأنواع", "تُعرّف نوع المتغير مثل int أو String."],
      ["التشغيل", "تعمل البرامج عبر آلة Java الافتراضية JVM."],
    ],
    questions: [
      ["ما نوع العدد الصحيح غالبًا؟", ["int", "word", "number"], 0],
      ["أين تبدأ نقطة التشغيل؟", ["main", "startHere", "launch"], 0],
      [
        "ما الأمر الشائع للطباعة؟",
        ["console.log()", "System.out.println()", "echo()"],
        1,
      ],
      ["ما الامتداد الشائع لملف المصدر؟", [".java", ".jav", ".jv"], 0],
    ],
  },
  {
    id: "cpp",
    name: "C++",
    logo: "C++",
    category: "أنظمة",
    accent: "#86a8ff",
    tint: "#252b49",
    desc: "لغة قوية للألعاب والأنظمة والبرامج عالية الأداء.",
    snippet: '#include <iostream>\nint main() {\n  std::cout << "Hello!";\n}',
    concepts: [
      ["الأداء", "تتيح تحكمًا واسعًا في الذاكرة والموارد."],
      ["المكتبات", "تضيف include أدوات جاهزة للبرنامج."],
      ["الأنواع", "حدّد النوع مثل int وstd::string."],
    ],
    questions: [
      [
        "ما المكتبة الشائعة للإدخال والإخراج؟",
        ["iostream", "stdiox", "printlib"],
        0,
      ],
      ["ما رمز إنهاء العبارة غالبًا؟", [";", ".", ":"], 0],
      ["ما وظيفة cout؟", ["قراءة ملف", "إخراج نص", "إنشاء فئة"], 1],
      ["أي نوع مناسب لعدد صحيح؟", ["int", "text", "bool"], 0],
    ],
  },
  {
    id: "c",
    name: "C",
    logo: "C",
    category: "أنظمة",
    accent: "#a6b8ff",
    tint: "#252b49",
    desc: "لغة أساسية لبناء الأنظمة والبرمجيات المضمنة.",
    snippet:
      '#include <stdio.h>\nint main(void) {\n  printf("Hello!");\n  return 0;\n}',
    concepts: [
      ["الدوال", "قسّم البرنامج إلى دوال واضحة."],
      ["الذاكرة", "تمنحك C تحكمًا مباشرًا بالذاكرة."],
      ["المكتبات", "توفّر stdio.h دوال الإدخال والإخراج."],
    ],
    questions: [
      [
        "ما الدالة الشائعة لطباعة نص؟",
        ["printf()", "console.log()", "printline()"],
        0,
      ],
      ["ما الامتداد المعتاد؟", [".c", ".ccs", ".cl"], 0],
      [
        "ما وظيفة #include؟",
        ["إضافة ملف ترويسة", "إنهاء البرنامج", "تعريف حلقة"],
        0,
      ],
      ["أي نوع يمثل حرفًا واحدًا؟", ["char", "string", "letter"], 0],
    ],
  },
  {
    id: "csharp",
    name: "C#",
    logo: "C#",
    category: "تطبيقات",
    accent: "#c49aff",
    tint: "#30233e",
    desc: "لغة حديثة للألعاب عبر Unity وتطبيقات .NET.",
    snippet: 'Console.WriteLine("Hello, Developer!");',
    concepts: [
      [".NET", "تعمل ضمن منظومة تطوير واسعة من Microsoft."],
      ["الفئات", "استخدم class لتنظيم البيانات والسلوك."],
      ["الألعاب", "تُستخدم كثيرًا مع محرك Unity."],
    ],
    questions: [
      [
        "ما أمر الطباعة في تطبيق Console؟",
        ["Console.WriteLine()", "printf()", "print()"],
        0,
      ],
      ["أي محرك ألعاب يستخدم C# كثيرًا؟", ["Unity", "Blender", "Figma"], 0],
      ["ما المنظومة المرتبطة بها؟", [".NET", ".DOC", ".PNG"], 0],
      ["أي كلمة تعرّف فئة؟", ["class", "structor", "define"], 0],
    ],
  },
  {
    id: "php",
    name: "PHP",
    logo: "PHP",
    category: "ويب",
    accent: "#b3a5ff",
    tint: "#2b2941",
    desc: "لغة خوادم شائعة لبناء المواقع الديناميكية.",
    snippet: '<?php\n$name = "Developer";\necho "Hello, $name!";\n?>',
    concepts: [
      ["الخادم", "يُنفّذ PHP غالبًا على الخادم قبل إرسال الصفحة."],
      ["المتغيرات", "تبدأ أسماء المتغيرات بعلامة $."],
      ["الطباعة", "تُستخدم echo لإخراج النص."],
    ],
    questions: [
      ["بماذا يبدأ اسم المتغير؟", ["$", "@", "%"], 0],
      ["ما أمر إخراج النص الشائع؟", ["echo", "say", "console"], 0],
      ["أين تُنفّذ PHP غالبًا؟", ["الخادم", "لوحة المفاتيح", "المتصفح فقط"], 0],
      ["ما امتداد الملف؟", [".php", ".ph", ".phtmlx"], 0],
    ],
  },
  {
    id: "go",
    name: "Go",
    logo: "Go",
    category: "أنظمة",
    accent: "#74deea",
    tint: "#20383e",
    desc: "لغة عملية وسريعة للخدمات والشبكات.",
    snippet:
      'package main\nimport "fmt"\nfunc main() { fmt.Println("Hello!") }',
    concepts: [
      ["البساطة", "تصميم واضح يساعد على بناء خدمات قابلة للصيانة."],
      ["التزامن", "تدعم goroutines تشغيل مهام متزامنة بسهولة."],
      ["التنسيق", "توفّر gofmt تنسيقًا موحدًا للشيفرة."],
    ],
    questions: [
      ["ما اسم أداة تنسيق Go؟", ["gofmt", "gopaint", "gostyle"], 0],
      ["ما الوحدة المتزامنة الخفيفة؟", ["goroutine", "threadlet", "gopipe"], 0],
      ["ما اسم الحزمة في المثال الأساسي؟", ["main", "root", "start"], 0],
      ["ما أمر الطباعة في fmt؟", ["Println", "WriteText", "echo"], 0],
    ],
  },
  {
    id: "rust",
    name: "Rust",
    logo: "Rs",
    category: "أنظمة",
    accent: "#ffad7b",
    tint: "#3a2c28",
    desc: "لغة أنظمة تركّز على الأداء وأمان الذاكرة.",
    snippet:
      'fn main() {\n  let name = "Developer";\n  println!("Hello, {name}!");\n}',
    concepts: [
      ["الملكية", "نظام يضبط استخدام الذاكرة أثناء الترجمة."],
      ["الأمان", "يساعد على منع أخطاء الذاكرة الشائعة."],
      ["الأداء", "تنتج برامج سريعة دون جامع قمامة تقليدي."],
    ],
    questions: [
      ["ما الكلمة التي تبدأ بها الدالة؟", ["fn", "def", "func"], 0],
      [
        "ما فائدة نظام الملكية؟",
        ["سلامة الذاكرة", "تنسيق الألوان", "إدارة الصور"],
        0,
      ],
      ["ما أداة البناء المعتادة؟", ["Cargo", "RustyBuild", "CrateMaker"], 0],
      ["ما علامة الماكرو في println!؟", ["!", "?", "&"], 0],
    ],
  },
  {
    id: "swift",
    name: "Swift",
    logo: "Sw",
    category: "تطبيقات",
    accent: "#ff9876",
    tint: "#392926",
    desc: "لغة Apple لتطبيقات iPhone وMac.",
    snippet: 'let name = "Developer"\nprint("Hello, \\(name)!")',
    concepts: [
      ["التعريف", "استخدم let للقيم الثابتة وvar للقيم المتغيرة."],
      ["التطبيقات", "تُستخدم لبناء تطبيقات منصات Apple."],
      ["السلامة", "تساعد الأنواع الاختيارية على التعامل مع القيم الغائبة."],
    ],
    questions: [
      ["أي كلمة لقيمة ثابتة؟", ["let", "fixed", "constvar"], 0],
      ["أي شركة تطور Swift؟", ["Apple", "Google", "Mozilla"], 0],
      ["ما الدالة التي تطبع؟", ["print()", "echo()", "show()"], 0],
      ["أي كلمة لمتغير قابل للتغيير؟", ["var", "let", "static"], 0],
    ],
  },
  {
    id: "kotlin",
    name: "Kotlin",
    logo: "Kt",
    category: "تطبيقات",
    accent: "#bc92ff",
    tint: "#30253e",
    desc: "لغة موجزة لتطبيقات أندرويد والخدمات.",
    snippet:
      'fun main() {\n  val name = "Developer"\n  println("Hello, $name!")\n}',
    concepts: [
      ["أندرويد", "لغة أساسية حديثة لتطوير Android."],
      ["المتغيرات", "val للقيمة الثابتة وvar للقيمة المتغيرة."],
      ["الدوال", "تبدأ تعريف الدالة بالكلمة fun."],
    ],
    questions: [
      ["ما الكلمة التي تبدأ تعريف الدالة؟", ["fun", "def", "method"], 0],
      ["أي كلمة لقيمة ثابتة؟", ["val", "var", "fixed"], 0],
      ["أين تُستخدم كثيرًا؟", ["Android", "Excel", "Photoshop"], 0],
      ["ما أمر طباعة السطر؟", ["println()", "printline()", "echo()"], 0],
    ],
  },
  {
    id: "ruby",
    name: "Ruby",
    logo: "Rb",
    category: "ويب",
    accent: "#ff7e9a",
    tint: "#3c2634",
    desc: "لغة سهلة القراءة تُستخدم في الويب والأتمتة.",
    snippet: 'name = "Developer"\nputs "Hello, #{name}!"',
    concepts: [
      ["الوضوح", "صياغتها قريبة من اللغة الطبيعية."],
      ["الويب", "يشتهر إطار Ruby on Rails ببناء المواقع."],
      ["الطباعة", "تُستخدم puts لطباعة سطر."],
    ],
    questions: [
      ["ما أمر الطباعة مع سطر جديد؟", ["puts", "echo", "sayline"], 0],
      ["ما إطار الويب المشهور؟", ["Rails", "Django", "Laravel"], 0],
      [
        "هل يلزم تعريف نوع المتغير غالبًا؟",
        ["لا", "نعم دائمًا", "فقط للأرقام"],
        0,
      ],
      ["ما اسم اللغة؟", ["Ruby", "Crystal فقط", "Pearl"], 0],
    ],
  },
  {
    id: "dart",
    name: "Dart",
    logo: "D",
    category: "تطبيقات",
    accent: "#65cfff",
    tint: "#203545",
    desc: "لغة Flutter لبناء تطبيقات متعددة المنصات.",
    snippet:
      'void main() {\n  const name = "Developer";\n  print("Hello, $name!");\n}',
    concepts: [
      ["Flutter", "تستخدم Dart لبناء تطبيقات من قاعدة واحدة."],
      ["الأنواع", "تدعم أنواعًا ثابتة واستدلالًا ذكيًا."],
      ["التطوير", "تدعم إعادة التحميل السريع أثناء البناء."],
    ],
    questions: [
      ["أي إطار يستخدم Dart؟", ["Flutter", "Rails", "Unity"], 0],
      ["ما الكلمة الشائعة للثابت؟", ["const", "fixed", "finalize"], 0],
      ["ما أمر الطباعة؟", ["print()", "echo()", "puts()"], 0],
      ["ما اسم اللغة؟", ["Dart", "Drake", "Dart++"], 0],
    ],
  },
  {
    id: "r",
    name: "R",
    logo: "R",
    category: "بيانات",
    accent: "#83aaff",
    tint: "#242c45",
    desc: "لغة للتحليل الإحصائي والرسوم البيانية.",
    snippet: 'name <- "Developer"\nprint(paste("Hello", name))',
    concepts: [
      ["الإحصاء", "أدوات قوية لتحليل البيانات واختبار الفرضيات."],
      ["الرسوم", "أنشئ رسومًا بيانية باستخدام ggplot2."],
      ["المتجهات", "تتعامل R بكفاءة مع مجموعات القيم."],
    ],
    questions: [
      [
        "في أي مجال تشتهر R؟",
        ["الإحصاء والبيانات", "تصميم الأثاث", "تحرير الفيديو"],
        0,
      ],
      ["ما عامل الإسناد الشائع؟", ["<-", "->>", ":=:"], 0],
      ["ما الحزمة المعروفة للرسوم؟", ["ggplot2", "paintR", "chartbox"], 0],
      ["أي بنية تخزن عدة قيم؟", ["vector", "pixel", "socket"], 0],
    ],
  },
  {
    id: "sql",
    name: "SQL",
    logo: "SQL",
    category: "بيانات",
    accent: "#75d7c4",
    tint: "#203733",
    desc: "لغة الاستعلام عن البيانات وتنظيمها في قواعد البيانات.",
    snippet: "SELECT name\nFROM students\nWHERE score > 80;",
    concepts: [
      ["الاستعلام", "SELECT يحدد الأعمدة التي تريد قراءتها."],
      ["الجداول", "FROM يحدد الجدول الذي تبحث فيه."],
      ["التصفية", "WHERE يختار الصفوف التي تطابق شرطًا."],
    ],
    questions: [
      ["ما الأمر الذي يقرأ بيانات؟", ["SELECT", "DELETE", "CREATE ONLY"], 0],
      ["ما الكلمة التي تحدد الجدول؟", ["FROM", "INTO", "WITHIN"], 0],
      [
        "ما دور WHERE؟",
        ["تصفية النتائج", "حذف قاعدة البيانات", "ترتيب الأعمدة"],
        0,
      ],
      ["أي أمر يضيف صفًا؟", ["INSERT", "FETCH", "APPENDROW"], 0],
    ],
  },
  {
    id: "html",
    name: "HTML",
    logo: "< >",
    category: "ويب",
    accent: "#ff986b",
    tint: "#392b24",
    desc: "لغة ترميز تحدد بنية ومحتوى صفحات الويب.",
    snippet: "<h1>مرحبًا يا منصة البرمجة!</h1>\n<p>أنا أتعلم البرمجة.</p>",
    concepts: [
      ["العناصر", "اكتب المحتوى بين وسمين مثل <p> و</p>."],
      ["العناوين", "استخدم h1 إلى h6 للعناوين."],
      ["الروابط", "أنشئ رابطًا باستخدام العنصر <a>."],
    ],
    questions: [
      [
        "ما وظيفة HTML؟",
        ["بناء هيكل الصفحة", "إدارة قواعد البيانات", "تحريك الروبوت"],
        0,
      ],
      ["أي وسم لعنوان رئيسي؟", ["<h1>", "<head1>", "<titletext>"], 0],
      ["أي وسم لإنشاء رابط؟", ["<a>", "<linkto>", "<url>"], 0],
      [
        "هل HTML لغة برمجة؟",
        ["لغة ترميز", "لغة قواعد بيانات", "نظام تشغيل"],
        0,
      ],
    ],
  },
  {
    id: "css",
    name: "CSS",
    logo: "#",
    category: "ويب",
    accent: "#8aa8ff",
    tint: "#242c45",
    desc: "لغة تنسيق تتحكم بمظهر صفحات الويب وتخطيطها.",
    snippet: "h1 {\n  color: #9b83ff;\n  text-align: center;\n}",
    concepts: [
      ["المحددات", "اختر العناصر التي تريد تنسيقها."],
      ["الخصائص", "غيّر اللون والحجم والمسافات."],
      ["التخطيط", "استخدم Flexbox وGrid لترتيب المحتوى."],
    ],
    questions: [
      [
        "ما وظيفة CSS؟",
        ["تنسيق شكل الصفحة", "إنشاء قاعدة البيانات", "تشغيل الخادم فقط"],
        0,
      ],
      [
        "ما الخاصية التي تغيّر لون النص؟",
        ["color", "font-paint", "text-style-color"],
        0,
      ],
      ["ما أداة التخطيط الشبكي؟", ["Grid", "Sketch", "Route"], 0],
      ["ما الرمز الذي يسبق محدد المعرّف؟", ["#", "@", "&"], 0],
    ],
  },
  {
    id: "bash",
    name: "Bash",
    logo: "$_",
    category: "أدوات",
    accent: "#80dfb4",
    tint: "#21372e",
    desc: "لغة أوامر لأتمتة المهام وإدارة الأنظمة.",
    snippet: 'name="Developer"\necho "Hello, $name!"',
    concepts: [
      ["الطرفية", "نفّذ الأوامر مباشرة في سطر الأوامر."],
      ["الأتمتة", "اجمع الأوامر في ملف script لتكرارها."],
      ["المتغيرات", "استخدم $ لقراءة قيمة المتغير."],
    ],
    questions: [
      ["ما أمر عرض النص؟", ["echo", "printline", "say"], 0],
      [
        "أين تعمل Bash غالبًا؟",
        ["سطر الأوامر", "محرر الصور", "المتصفح فقط"],
        0,
      ],
      ["كيف نقرأ قيمة متغير؟", ["$name", "&name", "%name"], 0],
      [
        "ما فائدة script؟",
        ["أتمتة مجموعة أوامر", "رسم الأيقونات", "ضغط الصور"],
        0,
      ],
    ],
  },
  {
    id: "lua",
    name: "Lua",
    logo: "Lu",
    category: "ألعاب",
    accent: "#a8b5ff",
    tint: "#252b42",
    desc: "لغة خفيفة للألعاب والبرامج القابلة للتضمين.",
    snippet: 'local name = "Developer"\nprint("Hello, " .. name)',
    concepts: [
      ["الخفة", "مصممة لتكون صغيرة وسهلة الدمج."],
      ["الألعاب", "تُستخدم في الألعاب والمحركات المضمنة."],
      ["المتغيرات", "local ينشئ متغيرًا محلي النطاق."],
    ],
    questions: [
      ["ما الكلمة لمتغير محلي؟", ["local", "privatevar", "inside"], 0],
      ["كيف نربط نصين؟", ["..", "++", "::"], 0],
      ["ما أمر الطباعة؟", ["print()", "echo()", "puts()"], 0],
      [
        "ما ميزة Lua؟",
        ["خفيفة وسهلة الدمج", "تعمل دون حاسوب", "لغة تنسيق فقط"],
        0,
      ],
    ],
  },
  {
    id: "scratch",
    name: "Scratch",
    logo: "S",
    category: "مبتدئ",
    accent: "#ffb966",
    tint: "#3a3025",
    desc: "برمجة مرئية بالكتل للمبتدئين وصناعة الألعاب.",
    snippet:
      'عند النقر على العلم الأخضر\n  قل "مرحبًا!" لمدة 2 ثانية\n  تحرك 10 خطوات',
    concepts: [
      ["الكتل", "اسحب اللبنات وركّبها بدل كتابة الشيفرة."],
      ["الأحداث", "ابدأ مشروعك عند النقر على العلم الأخضر."],
      ["المشاريع", "أنشئ قصصًا تفاعلية وألعابًا بسيطة."],
    ],
    questions: [
      [
        "كيف تبني البرامج في Scratch؟",
        ["تركيب كتل مرئية", "كتابة أرقام ثنائية", "رسم جداول"],
        0,
      ],
      ["ما رمز بدء المشروع؟", ["العلم الأخضر", "جرس أحمر", "مفتاح أزرق"], 0],
      [
        "ماذا يمكنك صنعه؟",
        ["ألعاب وقصص", "قواعد بيانات فقط", "نظام تشغيل كامل"],
        0,
      ],
      [
        "لمن تناسب Scratch؟",
        ["المبتدئين", "معالجي الصور فقط", "مديري الشبكات فقط"],
        0,
      ],
    ],
  },
  {
    id: "scala",
    name: "Scala",
    logo: "Sc",
    category: "بيانات",
    accent: "#ff8392",
    tint: "#3a262d",
    desc: "لغة تجمع البرمجة الوظيفية مع بيئة JVM.",
    snippet:
      'object Main extends App {\n  val name = "Developer"\n  println(s"Hello, $name!")\n}',
    concepts: [
      ["JVM", "تعمل على آلة Java الافتراضية."],
      ["البرمجة الوظيفية", "تشجع على استخدام الدوال والقيم الثابتة."],
      ["البيانات", "تُستخدم مع Apache Spark للبيانات الضخمة."],
    ],
    questions: [
      ["على أي بيئة تعمل Scala غالبًا؟", ["JVM", "CLR فقط", "Scratch VM"], 0],
      ["أي كلمة تعرّف قيمة ثابتة؟", ["val", "varlet", "fixed"], 0],
      ["أي أداة بيانات ترتبط بها؟", ["Apache Spark", "Photoshop", "Unity"], 0],
      [
        "أي أسلوب تدعمه بقوة؟",
        ["البرمجة الوظيفية", "تحرير الفيديو", "تنسيق HTML"],
        0,
      ],
    ],
  },
  {
    id: "perl",
    name: "Perl",
    logo: "Prl",
    category: "أدوات",
    accent: "#8293b7",
    tint: "#252c3b",
    desc: "لغة لمعالجة النصوص وأتمتة المهام.",
    snippet: 'my $name = "Developer";\nprint $name;',
    concepts: [
      ["المتغيرات", "تبدأ المتغيرات القياسية بعلامة $."],
      ["النصوص", "أدوات قوية لمعالجة النصوص."],
      ["الأتمتة", "تستخدم في مهام النظام."],
    ],
    questions: [
      [
        "بأي رمز يبدأ المتغير القياسي؟",
        ["علامة الدولار", "علامة النسبة", "علامة المربع"],
        0,
      ],
      [
        "في أي مجال تشتهر Perl؟",
        ["معالجة النصوص", "تصميم الواجهات", "النمذجة"],
        0,
      ],
      ["ما أمر الطباعة؟", ["print", "echoLine", "sayText"], 0],
      [
        "ما طبيعة Perl؟",
        ["لغة متعددة الاستخدامات", "لغة تنسيق فقط", "قاعدة بيانات"],
        0,
      ],
    ],
  },
  {
    id: "haskell",
    name: "Haskell",
    logo: "Hs",
    category: "بيانات",
    accent: "#9a92bb",
    tint: "#2c2939",
    desc: "لغة وظيفية نقية تساعد على بناء برامج دقيقة.",
    snippet: 'main = putStrLn "Hello"',
    concepts: [
      ["الدوال", "تعتمد على تركيب الدوال والقيم."],
      ["النقاء", "الدوال النقية تعطي النتيجة نفسها للمدخل نفسه."],
      ["الأنواع", "نظام أنواع قوي."],
    ],
    questions: [
      [
        "ما أسلوب Haskell الأساسي؟",
        ["البرمجة الوظيفية", "تنسيق الصفحات", "إدارة الجداول"],
        0,
      ],
      [
        "ما ميزة الدالة النقية؟",
        ["نتيجة ثابتة للمدخل نفسه", "تغيير متغيرات عالميًا", "اتصال بالإنترنت"],
        0,
      ],
      ["ما دالة طباعة السطر؟", ["putStrLn", "echo", "printfHtml"], 0],
      ["كيف يوصف نظام أنواعها؟", ["قوي", "غير موجود", "خاص بالصور"], 0],
    ],
  },
  {
    id: "elixir",
    name: "Elixir",
    logo: "Ex",
    category: "أنظمة",
    accent: "#a89bc3",
    tint: "#302b39",
    desc: "لغة لبناء خدمات متزامنة وموثوقة على BEAM.",
    snippet: 'name = "Developer"\nIO.puts(name)',
    concepts: [
      ["BEAM", "تعمل على آلة Erlang الافتراضية."],
      ["التزامن", "مناسبة للخدمات كثيرة الاتصالات."],
      ["البيانات", "تستخدم بيانات غير قابلة للتغيير."],
    ],
    questions: [
      ["على أي آلة تعمل Elixir؟", ["BEAM", "JVM فقط", "CLR فقط"], 0],
      [
        "ما مجال قوتها؟",
        ["الخدمات المتزامنة", "تصميم الشعارات", "تحرير الصوت"],
        0,
      ],
      ["ما دالة الطباعة؟", ["IO.puts()", "System.print()", "echoHtml()"], 0],
      [
        "هل البيانات قابلة للتغيير افتراضيًا؟",
        ["لا", "نعم دائمًا", "فقط في SQL"],
        0,
      ],
    ],
  },
  {
    id: "julia",
    name: "Julia",
    logo: "Jl",
    category: "بيانات",
    accent: "#9e9c7b",
    tint: "#303126",
    desc: "لغة للحوسبة العلمية والرياضيات عالية الأداء.",
    snippet: 'name = "Developer"\nprintln(name)',
    concepts: [
      ["الحوسبة", "مناسبة للأعمال العلمية والعددية."],
      ["الأداء", "تجمع سهولة الاستخدام مع أداء عالٍ."],
      ["المكتبات", "حزم للتعلم الآلي والرسم البياني."],
    ],
    questions: [
      [
        "في أي مجال تستخدم Julia؟",
        ["الحوسبة العلمية", "بناء HTML فقط", "إدارة البريد"],
        0,
      ],
      ["ما دالة الطباعة؟", ["println()", "say()", "renderText()"], 0],
      [
        "بماذا تتميز؟",
        ["الحسابات العددية عالية الأداء", "تحرير الصور فقط", "عدم دعم الأرقام"],
        0,
      ],
      ["ما مدير الحزم؟", ["Pkg", "JuliaStore", "NumBox"], 0],
    ],
  },
  {
    id: "objectivec",
    name: "Objective-C",
    logo: "Obj-C",
    category: "تطبيقات",
    accent: "#8a9aa7",
    tint: "#283038",
    desc: "لغة كائنية ارتبطت بتطوير تطبيقات Apple.",
    snippet: 'NSLog(@"Hello");',
    concepts: [
      ["الكائنات", "تستخدم الرسائل للتعامل مع الكائنات."],
      ["Apple", "استُخدمت لتطبيقات macOS وiOS."],
      ["التوافق", "يمكن دمجها مع مشاريع Swift."],
    ],
    questions: [
      ["ما الشركة المرتبطة بها؟", ["Apple", "Adobe", "Nvidia"], 0],
      ["ما دالة التسجيل؟", ["NSLog()", "Console.Write()", "printlnHtml()"], 0],
      ["أي أسلوب تدعم؟", ["كائني التوجه", "تنسيق شبكات", "جداول حسابية"], 0],
      ["يمكن دمجها مع أي لغة حديثة؟", ["Swift", "Ruby", "Go"], 0],
    ],
  },
  {
    id: "assembly",
    name: "Assembly",
    logo: "ASM",
    category: "أنظمة",
    accent: "#b5a995",
    tint: "#333029",
    desc: "لغة منخفضة المستوى قريبة من تعليمات المعالج.",
    snippet: "MOV AX, 1\nADD AX, 2",
    concepts: [
      ["المعالج", "تعليماتها ترتبط ببنية المعالج."],
      ["السجلات", "تتعامل مباشرة مع سجلات CPU."],
      ["المستوى", "تمنح تحكمًا منخفض المستوى."],
    ],
    questions: [
      [
        "ما الذي تتعامل معه مباشرة؟",
        ["تعليمات المعالج", "عناصر صفحة الويب", "جداول SQL"],
        0,
      ],
      ["أين يحفظ المعالج بيانات سريعة؟", ["السجلات", "الوسوم", "الصفحات"], 0],
      ["ما معنى MOV غالبًا؟", ["نقل قيمة", "حذف برنامج", "إنشاء صورة"], 0],
      ["ما مستوى اللغة؟", ["منخفض المستوى", "لغة تنسيق", "لغة استعلام"], 0],
    ],
  },
  {
    id: "powershell",
    name: "PowerShell",
    logo: "PS",
    category: "أدوات",
    accent: "#849eb8",
    tint: "#26303a",
    desc: "أداة أوامر وسكربتات لإدارة الأنظمة وأتمتتها.",
    snippet: '$name = "Developer"\nWrite-Output $name',
    concepts: [
      ["الأوامر", "أوامر واضحة لإدارة النظام."],
      ["الأتمتة", "اجمع خطوات الإدارة في سكربت."],
      ["الكائنات", "تعالج مخرجات الأوامر ككائنات منظمة."],
    ],
    questions: [
      ["ما أمر إخراج النص؟", ["Write-Output", "printPage", "echoHtml"], 0],
      [
        "ما الرمز الشائع للمتغير؟",
        ["علامة الدولار", "علامة النسبة", "علامة المربع"],
        0,
      ],
      [
        "ما الاستخدام الأساسي؟",
        ["إدارة الأنظمة", "تحرير الصور", "تصميم ثلاثي الأبعاد"],
        0,
      ],
      ["كيف تسمى أوامر PowerShell؟", ["Cmdlets", "Widgets", "Selectors"], 0],
    ],
  },
  {
    id: "solidity",
    name: "Solidity",
    logo: "Sol",
    category: "ويب",
    accent: "#8797a6",
    tint: "#272f37",
    desc: "لغة للعقود الذكية على شبكات Ethereum المتوافقة.",
    snippet: "pragma solidity ^0.8.0;\ncontract Hello { }",
    concepts: [
      ["العقود", "اكتب منطقًا يعمل على شبكة بلوك تشين."],
      ["Ethereum", "تستخدم على Ethereum وشبكات متوافقة."],
      ["الترجمة", "يترجم الكود إلى صيغة تنفذها الشبكة."],
    ],
    questions: [
      ["ما الذي تبنيه Solidity؟", ["عقود ذكية", "صفحات CSS", "أنظمة ملفات"], 0],
      ["أي شبكة ترتبط بها؟", ["Ethereum", "Bluetooth", "Wi-Fi"], 0],
      ["ما الكلمة التي تبدأ تعريف عقد؟", ["contract", "class فقط", "table"], 0],
      [
        "أين ينفذ العقد؟",
        ["شبكة بلوك تشين", "محرر النصوص", "لوحة المفاتيح"],
        0,
      ],
    ],
  },
];
const CHARACTERS = [
  { name: "المبرمج الصغير", mark: "01", price: 0 },
  { name: "نينجا الكود", mark: "N", price: 1000 },
  { name: "ساحر الخوارزميات", mark: "A", price: 1400 },
  { name: "خبير الأمن السيبراني", mark: "S", price: 1900 },
  { name: "رائد الفضاء الرقمي", mark: "D", price: 2700 },
  { name: "المهندس الكبير", mark: "E", price: 4200 },
  { name: "مهندس الشبكات", mark: "NW", price: 4800 },
  { name: "قبطان البيانات", mark: "DB", price: 5500 },
  { name: "حارس الأنظمة", mark: "OS", price: 6200 },
];
const DEFAULT = {
  xp: 0,
  level: 1,
  streak: 0,
  visits: 0,
  character: "المبرمج الصغير",
  unlocked: ["المبرمج الصغير"],
  language: "python",
  completed: {},
  lastVisit: null,
};
let player = loadPlayer(),
  view = "home",
  activeLanguage = "python",
  difficulty = "easy",
  quiz = null,
  toastTimer;
function loadPlayer() {
  try {
    return {
      ...DEFAULT,
      ...JSON.parse(localStorage.getItem("awniPlayer") || "{}"),
    };
  } catch {
    return { ...DEFAULT };
  }
}
function save() {
  player.level = Math.floor(player.xp / 250) + 1;
  localStorage.setItem("awniPlayer", JSON.stringify(player));
  updateHeader();
}
function updateHeader() {
  document.getElementById("topXp").textContent = player.xp;
  document.getElementById("topStreak").textContent = player.streak;
  document.getElementById("sideXp").textContent = `${player.xp} XP`;
  document.getElementById("sideLevel").textContent = `المستوى ${player.level}`;
}
function toast(text) {
  const el = document.getElementById("toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2300);
}
function language(id) {
  return LANGUAGES.find((x) => x.id === id) || LANGUAGES[0];
}
function setView(next) {
  view = next;
  document
    .querySelectorAll(".nav-item")
    .forEach((b) => b.classList.toggle("active", b.dataset.view === view));
  document.getElementById("pageTitle").textContent =
    {
      home: "الرئيسية",
      learn: "تعلّم اللغات",
      quiz: "التحديات",
      shop: "متجر الشخصيات",
      profile: "ملفي وإنجازاتي",
    }[view] || "تعلّم";
  document.querySelector(".sidebar").classList.remove("open");
  render();
}
function progress(id) {
  return player.completed[id] || 0;
}
function card(lang, large = false) {
  const n = progress(lang.id),
    pct = Math.min(100, n * 25);
  return `<article class="language-card" style="--accent:${lang.accent};--tint:${lang.tint}" data-language="${lang.id}"><div class="lang-top"><span class="lang-logo">${lang.logo}</span><span class="lang-tag">${lang.category}</span></div><h3>${lang.name}</h3><p>${lang.desc}</p><div class="progress-track"><span style="width:${pct}%"></span></div><div class="progress-meta"><span>${n ? `${n} تحديات مكتملة` : "ابدأ رحلتك"}</span><span>${pct}%</span></div></article>`;
}
function home() {
  const langs = LANGUAGES.slice(0, 8),
    recent = language(player.language);
  return `<section class="hero"><div class="hero-copy"><span class="eyebrow">منصة عربية لتعلّم البرمجة</span><h1>كل سطر كود يقرّبك من هدفك!</h1><p>تعلّم البرمجة خطوة بخطوة، اختبر معلوماتك، واجمع نقاط الخبرة لفتح شخصيات جديدة.</p><button class="primary-btn" data-action="learn">ابدأ التعلّم <span>←</span></button></div></section><section class="stats-grid"><div class="stat-card"><span class="stat-icon">XP</span><div><small>نقاط الخبرة</small><b>${player.xp} XP</b></div></div><div class="stat-card"><span class="stat-icon">LV</span><div><small>المستوى الحالي</small><b>${player.level}</b></div></div><div class="stat-card"><span class="stat-icon">DY</span><div><small>سلسلة التعلّم</small><b>${player.streak} يوم</b></div></div><div class="stat-card"><span class="stat-icon">L</span><div><small>اللغات المتاحة</small><b>${LANGUAGES.length} لغة</b></div></div></section><div class="quick-grid"><section class="panel continue-card"><div class="continue-icon" style="color:${recent.accent}">${recent.logo}</div><div><h3>تابع التعلّم · ${recent.name}</h3><p>${recent.desc}</p><button class="primary-btn" data-action="open-language" data-id="${recent.id}">افتح الدرس</button></div></section><section class="panel challenge-card"><div><h3>هل أنت مستعد للتحدي؟</h3><p>أجب عن الأسئلة واجمع XP إضافية.</p><button class="secondary-btn" data-action="quiz">ابدأ التحدي ←</button></div><span class="challenge-art">01</span></section></div><div class="section-head"><h2>استكشف اللغات</h2><button data-action="learn">عرض كل اللغات (${LANGUAGES.length}) ←</button></div><section class="language-grid">${langs.map((x) => card(x)).join("")}</section></div>`;
}
function learn() {
  return `<h1 class="view-title">مكتبة لغات البرمجة</h1><p class="view-subtitle">اختر لغة لتتعرف على أساسياتها وتبدأ أول تحدٍ. ${LANGUAGES.length} لغة وتقنية بانتظارك!</p><div class="toolbar"><input class="search-box" id="searchLang" placeholder="ابحث عن لغة..." aria-label="ابحث عن لغة"><select class="filter-select" id="filterLang"><option value="all">كل المجالات</option>${[...new Set(LANGUAGES.map((x) => x.category))].map((x) => `<option>${x}</option>`).join("")}</select></div><section class="learn-grid" id="learnGrid">${LANGUAGES.map((x) => card(x, true)).join("")}</section>`;
}
function lesson(id) {
  const l = language(id);
  activeLanguage = id;
  return `<button class="quiet-btn" data-action="learn">← العودة إلى المكتبة</button><div class="lesson-layout" style="margin-top:12px"><section class="panel lesson-panel"><span class="eyebrow">دليلك السريع · ${l.category}</span><h2>ابدأ مع ${l.name}</h2><p>${l.desc}</p><pre class="code-block">${escapeHtml(l.snippet)}</pre><h3>مفاهيم أساسية</h3><div class="lesson-concepts">${l.concepts.map((c, i) => `<div class="concept"><b>${i + 1}. ${c[0]}</b><p>${c[1]}</p></div>`).join("")}</div><button class="primary-btn" style="margin-top:18px" data-action="quiz-language" data-id="${id}">اختبر معلوماتك · اكسب XP</button></section><aside class="panel"><h3 style="margin:0 0 8px">مسار ${l.name}</h3><p style="color:var(--muted);font-size:12px;line-height:1.8">تعلّم المفاهيم الأساسية ثم أكمل التحديات لتثبيت المعلومات. كل إجابة صحيحة تكسبك نقاط خبرة.</p><div class="stat-card" style="margin:13px 0"><span class="stat-icon">🏆</span><div><small>التحديات المكتملة</small><b>${progress(id)} / 4</b></div></div><div class="progress-track"><span style="width:${progress(id) * 25}%"></span></div></aside></div>`;
}
function quizView() {
  if (!quiz) return quizSetup();
  const l = language(quiz.language),
    q = l.questions[quiz.index];
  if (!q) return quizResult();
  return `<h1 class="view-title">تحدي ${l.name}</h1><p class="view-subtitle">ركّز في السؤال واختر الإجابة الصحيحة.</p><div class="quiz-layout"><section class="panel quiz-box"><div class="quiz-top"><span>السؤال ${quiz.index + 1} من ${quiz.questions.length}</span><span>${quiz.score} XP</span></div><div class="quiz-progress"><span style="width:${(quiz.index / quiz.questions.length) * 100}%"></span></div><h2 class="quiz-question">${q[0]}</h2><div class="answers">${q[1].map((a, i) => `<button class="answer-option" data-answer="${i}">${["أ", "ب", "ج", "د"][i]}. ${a}</button>`).join("")}</div></section><aside class="panel quiz-side"><h3>📌 تذكير سريع</h3><p>لا تتسرع! فكّر في المفاهيم التي تعلمتها. كل إجابة صحيحة تضيف نقاطًا إلى رصيدك.</p><div class="difficulty-list"><button class="difficulty-btn ${difficulty === "easy" ? "selected" : ""}" data-difficulty="easy">سهل · 50 XP للسؤال</button><button class="difficulty-btn ${difficulty === "medium" ? "selected" : ""}" data-difficulty="medium">متوسط · 80 XP للسؤال</button><button class="difficulty-btn ${difficulty === "hard" ? "selected" : ""}" data-difficulty="hard">صعب · 120 XP للسؤال</button><button class="difficulty-btn ${difficulty === "extreme" ? "selected" : ""}" data-difficulty="extreme">خبير · 180 XP للسؤال</button></div></aside></div>`;
}
function quizSetup() {
  return `<h1 class="view-title">تحديات البرمجة</h1><p class="view-subtitle">اختر لغة واختبر معلوماتك. تزداد نقاط الخبرة مع مستوى الصعوبة!</p><section class="panel" style="max-width:760px;margin:auto;padding:26px"><label style="display:block;font-size:13px;margin-bottom:8px" for="quizLanguage">لغة التحدي</label><select class="field" id="quizLanguage" style="width:100%;margin-bottom:17px">${LANGUAGES.map((l) => `<option value="${l.id}" ${l.id === activeLanguage ? "selected" : ""}>${l.name} · ${l.category}</option>`).join("")}</select><div class="difficulty-list" style="grid-template-columns:repeat(2,1fr);margin:0 0 20px"><button class="difficulty-btn ${difficulty === "easy" ? "selected" : ""}" data-difficulty="easy">سهل · 50 XP</button><button class="difficulty-btn ${difficulty === "medium" ? "selected" : ""}" data-difficulty="medium">متوسط · 80 XP</button><button class="difficulty-btn ${difficulty === "hard" ? "selected" : ""}" data-difficulty="hard">صعب · 120 XP</button><button class="difficulty-btn ${difficulty === "extreme" ? "selected" : ""}" data-difficulty="extreme">خبير · 180 XP</button></div><button class="primary-btn" data-action="start-quiz">ابدأ التحدي ✦</button></section>`;
}
function quizResult() {
  return `<section class="panel empty-state"><div>تم</div><h2>أحسنت! أنهيت التحدي</h2><p>إجابات صحيحة: ${quiz.correct} من ${quiz.questions.length} · حصلت على ${quiz.score} XP</p><button class="primary-btn" data-action="quiz">تحدٍ جديد</button> <button class="secondary-btn" data-action="learn">استكشف اللغات</button></section>`;
}
function sponsor() {
  return `<section class="panel sponsor-panel"><img class="sponsor-logo" src="mg-code-logo.png" alt="شعار MG Code"><div><span class="eyebrow">برعاية</span><h1 class="view-title">سيرفر MG Code</h1><p class="view-subtitle">مجتمع يهتم بالبرمجة والتقنية. انضم إلى السيرفر عبر Discord.</p><a class="primary-btn sponsor-link" href="https://discord.gg/yUHKU2Xuhd" target="_blank" rel="noopener noreferrer">رابط سيرفر Discord</a></div></section>`;
}
function shop() {
  return `<h1 class="view-title">متجر الشخصيات</h1><p class="view-subtitle">اجمع XP وافتح شخصيتك المفضلة. رصيدك الحالي: <b style="color:var(--mint)">${player.xp} XP</b></p><section class="shop-grid">${CHARACTERS.map(
    (c) => {
      const owned = player.unlocked.includes(c.name),
        equipped = player.character === c.name;
      return `<article class="panel character-card"><div class="character-mark">${c.mark}</div><h3>${c.name}</h3><p>${c.price === 0 ? "هدية البداية" : `شخصية مميزة · ${c.price} XP`}</p>${equipped ? '<button class="secondary-btn" disabled>مفعّلة الآن ✓</button>' : owned ? `<button class="secondary-btn" data-action="equip" data-name="${c.name}">استخدم الشخصية</button>` : `<button class="primary-btn" data-action="buy" data-name="${c.name}" data-price="${c.price}">${c.price} XP · افتح</button>`}</article>`;
    },
  ).join("")}</section>`;
}
function profile() {
  const current =
      CHARACTERS.find((x) => x.name === player.character) || CHARACTERS[0],
    next = CHARACTERS.find((x) => !player.unlocked.includes(x.name));
  const achievements = [
    [
      "01",
      "أول خطوة",
      "أكمل أول تحدٍ",
      Object.values(player.completed).some((x) => x > 0),
    ],
    [
      "02",
      "مستكشف",
      "جرّب 3 لغات مختلفة",
      Object.values(player.completed).filter((x) => x > 0).length >= 3,
    ],
    ["XP", "جامع النقاط", "اجمع 500 XP", player.xp >= 500],
    ["03", "مواظب", "سجّل سلسلة 3 أيام", player.streak >= 3],
    [
      "04",
      "بطل التعلّم",
      "أكمل 10 تحديات",
      Object.values(player.completed).reduce((a, b) => a + b, 0) >= 10,
    ],
    [
      "05",
      "خبير البرمجة",
      "افتح كل الشخصيات",
      player.unlocked.length === CHARACTERS.length,
    ],
  ];
  return `<h1 class="view-title">ملفي وإنجازاتي</h1><p class="view-subtitle">تقدّمك محفوظ تلقائيًا على هذا الجهاز.</p><section class="panel profile-head"><div class="profile-avatar">${current.mark}</div><div><h2>${player.character}</h2><p>المستوى ${player.level} · ${player.xp} XP</p></div></section><section class="stats-grid" style="margin-top:15px"><div class="stat-card"><span class="stat-icon">⚡</span><div><small>الخبرة</small><b>${player.xp} XP</b></div></div><div class="stat-card"><span class="stat-icon">🏅</span><div><small>المستوى</small><b>${player.level}</b></div></div><div class="stat-card"><span class="stat-icon">📚</span><div><small>لغات بدأت بها</small><b>${Object.values(player.completed).filter((x) => x > 0).length}</b></div></div><div class="stat-card"><span class="stat-icon">🔥</span><div><small>السلسلة</small><b>${player.streak} يوم</b></div></div></section><div class="section-head"><h2>الإنجازات</h2><span class="lang-tag">${achievements.filter((a) => a[3]).length} / ${achievements.length}</span></div><section class="achievement-grid">${achievements.map((a) => `<article class="achievement-card ${a[3] ? "unlocked" : ""}"><span class="achievement-icon">${a[0]}</span><div><b>${a[1]}</b><small>${a[2]}</small></div></article>`).join("")}</section>${next ? `<p class="view-subtitle" style="margin-top:20px">الشخصية التالية: ${next.name} · ${next.price} XP</p>` : ""}<button class="quiet-btn" style="margin-top:20px" data-action="reset">إعادة ضبط التقدم</button>`;
}
function escapeHtml(s) {
  return s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
function render() {
  updateHeader();
  const root = document.getElementById("content");
  root.innerHTML =
    view === "home"
      ? home()
      : view === "learn"
        ? learn()
        : view === "quiz"
          ? quizView()
          : view === "shop"
            ? shop()
            : view === "sponsor"
              ? sponsor()
              : profile();
}
function beginQuiz(id) {
  activeLanguage = id;
  player.language = id;
  const lang = language(id),
    qs = lang.questions.map((q, i) => ({
      ...q,
      base: [50, 80, 120, 180][
        ["easy", "medium", "hard", "extreme"].indexOf(difficulty)
      ],
    }));
  quiz = {
    language: id,
    questions: qs,
    index: 0,
    score: 0,
    correct: 0,
    answered: false,
  };
  setView("quiz");
}
function answer(index) {
  if (!quiz || quiz.answered) return;
  const q = quiz.questions[quiz.index],
    buttons = [...document.querySelectorAll(".answer-option")],
    correct = q[2] === index;
  quiz.answered = true;
  buttons.forEach((b, i) => {
    if (i === q[2]) b.classList.add("correct");
    if (i === index && !correct) b.classList.add("wrong");
  });
  if (correct) {
    const streakBonus = player.streak >= 2 ? 20 : 0,
      points = q.base + streakBonus;
    quiz.score += points;
    quiz.correct++;
    player.xp += points;
    player.streak++;
    toast(
      `إجابة صحيحة! +${points} XP${streakBonus ? " (منها مكافأة السلسلة)" : ""}`,
    );
  } else {
    player.streak = 0;
    toast(`الإجابة الصحيحة: ${q[1][q[2]]}`);
  }
  save();
  setTimeout(() => {
    quiz.index++;
    quiz.answered = false;
    if (quiz.index >= quiz.questions.length) {
      player.completed[quiz.language] =
        (player.completed[quiz.language] || 0) + 1;
      save();
    }
    render();
  }, 850);
}
function visit() {
  const today = new Date().toISOString().slice(0, 10);
  if (player.lastVisit !== today) {
    const yesterday = new Date(Date.now() - 86400000)
      .toISOString()
      .slice(0, 10);
    player.streak = player.lastVisit === yesterday ? player.streak : 0;
    player.lastVisit = today;
    player.visits++;
    player.xp += 25;
    save();
  }
}
document.addEventListener("click", (e) => {
  const nav = e.target.closest("[data-view]");
  if (nav) {
    setView(nav.dataset.view);
    return;
  }
  const langCard = e.target.closest("[data-language]");
  if (langCard) {
    activeLanguage = langCard.dataset.language;
    player.language = activeLanguage;
    setView("lesson");
    document.getElementById("content").innerHTML = lesson(activeLanguage);
    return;
  }
  const diff = e.target.closest("[data-difficulty]");
  if (diff) {
    difficulty = diff.dataset.difficulty;
    render();
    return;
  }
  const ans = e.target.closest("[data-answer]");
  if (ans) {
    answer(Number(ans.dataset.answer));
    return;
  }
  const act = e.target.closest("[data-action]");
  if (!act) return;
  const id = act.dataset.id;
  switch (act.dataset.action) {
    case "learn":
      setView("learn");
      break;
    case "quiz":
      quiz = null;
      setView("quiz");
      break;
    case "open-language":
      activeLanguage = id;
      document.getElementById("pageTitle").textContent = "تعلّم";
      document
        .querySelectorAll(".nav-item")
        .forEach((b) => b.classList.remove("active"));
      view = "lesson";
      document.getElementById("content").innerHTML = lesson(id);
      break;
    case "quiz-language":
      beginQuiz(id);
      break;
    case "start-quiz":
      beginQuiz(document.getElementById("quizLanguage").value);
      break;
    case "buy": {
      const price = Number(act.dataset.price),
        c = CHARACTERS.find((x) => x.name === act.dataset.name);
      if (player.xp < price) {
        toast(`تحتاج إلى ${price - player.xp} XP إضافية`);
        return;
      }
      player.xp -= price;
      player.unlocked.push(c.name);
      player.character = c.name;
      save();
      toast(`أصبحت شخصية ${c.name} ملكك!`);
      render();
      break;
    }
    case "equip":
      player.character = act.dataset.name;
      save();
      render();
      toast("تم تغيير الشخصية!");
      break;
    case "reset":
      if (confirm("هل تريد إعادة ضبط كل تقدمك؟ لا يمكن التراجع عن ذلك.")) {
        localStorage.removeItem("awniPlayer");
        player = { ...DEFAULT };
        quiz = null;
        setView("home");
        toast("تمت إعادة ضبط التقدم");
      }
      break;
  }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "searchLang" || e.target.id === "filterLang") {
    const term = (
        document.getElementById("searchLang")?.value || ""
      ).toLowerCase(),
      cat = document.getElementById("filterLang")?.value || "all";
    const filtered = LANGUAGES.filter(
      (l) =>
        `${l.name} ${l.desc} ${l.category}`.toLowerCase().includes(term) &&
        (cat === "all" || l.category === cat),
    );
    document.getElementById("learnGrid").innerHTML = filtered.length
      ? filtered.map((l) => card(l, true)).join("")
      : '<div class="empty-state" style="grid-column:1/-1"><div>🔎</div>لم نجد لغة بهذا الاسم.</div>';
  }
});
document
  .getElementById("mobileMenu")
  .addEventListener("click", () =>
    document.querySelector(".sidebar").classList.toggle("open"),
  );
visit();
render();
