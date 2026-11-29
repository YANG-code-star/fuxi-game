/* Python数据分析 —— 真实课件题库（课件1-9：Python基础/NumPy/Pandas/Matplotlib/Seaborn/概率分布/参数估计） */
window.ReviewRPG = window.ReviewRPG || { courses: [] };
window.ReviewRPG.courses.push({
  id: 'pydata',
  name: 'Python数据分析',
  emoji: '🐍',
  hue: 145,
  desc: 'Python基础 · NumPy · Pandas · Matplotlib · Seaborn · 概率分布 · 参数估计',
  chapters: [
    {
      title: '第1章 数据分析起步与环境',
      stages: 2,
      monsterPool: [
        { emoji: '🦖', name: '索引暴龙' },
        { emoji: '👾', name: 'NaN幽灵' }
      ],
      boss: { emoji: '🧙', name: 'DataFrame大魔王' },
      questions: [
        {
          type: 'single', tag: 'pandas',
          stem: 'pandas 中用于存储二维表格数据的核心数据结构是？',
          options: ['Series', 'DataFrame', 'ndarray', 'list'],
          answer: 1,
          explain: 'DataFrame 是带行、列标签的二维表格；Series 是一维带标签数组；ndarray 是 NumPy 的多维数组；list 是 Python 原生列表。'
        },
        {
          type: 'single', tag: 'NumPy',
          stem: "执行 import numpy as np 后，np.array([1,2,3]).mean() 的结果是？",
          options: ['2.0', '3.0', '6.0', '2'],
          answer: 0,
          explain: 'mean() 求算术平均：(1+2+3)/3 = 2.0，返回浮点数。'
        },
        {
          type: 'single', tag: 'pandas',
          stem: '使用 pandas 读取 CSV 文件的常用函数是？',
          options: ['pd.open_csv()', 'pd.read_csv()', 'pd.load_csv()', 'pd.import_csv()'],
          answer: 1,
          explain: "pd.read_csv('文件路径') 读取CSV并返回DataFrame；对应的写出函数是 df.to_csv()。"
        },
        {
          type: 'single', tag: 'pandas',
          stem: 'df.head() 在不传参数时默认显示前几行？',
          options: ['3 行', '5 行', '10 行', '全部行'],
          answer: 1,
          explain: 'df.head(n=5) 默认查看前5行，df.tail() 查看末尾几行，是拿到数据后探索阶段最常用的方法。'
        },
        {
          type: 'single', tag: 'NumPy',
          stem: '下列关于 NumPy 数组（ndarray）的说法，正确的是？',
          options: ['同一数组可以随意混装不同类型的元素', '数组中的元素必须是相同类型', '数组长度不能超过1000', '数组不能进行批量数学运算'],
          answer: 1,
          explain: 'ndarray 要求元素同质（类型相同），这正是它支持向量化运算、速度快的原因；混装类型请用 Python 的 list。'
        },
        {
          type: 'judge', tag: 'pandas',
          stem: 'pandas 的 Series 是一维带标签的数组结构。',
          answer: true,
          explain: 'Series = 数据 + 索引（标签）；DataFrame 可以看作由多个 Series 按列组成。'
        },
        {
          type: 'judge', tag: 'Python基础',
          stem: 'Python 中表达式 2**3 的运算结果是 6。',
          answer: false,
          explain: '** 是幂（乘方）运算，2**3 = 8；2*3 才等于 6。别把幂运算和乘法搞混！'
        },
        {
          type: 'blank', tag: 'Python基础',
          stem: '表达式 len([1,2,3,4]) 的运行结果是____',
          answers: ['4'],
          explain: 'len() 返回列表元素的个数。'
        },
        {
          type: 'blank', tag: 'pandas',
          stem: 'df.dropna() 的作用是删除含____值的行。（提示：pandas 中用 NaN 表示这种值）',
          answers: ['缺失', '缺失值', '空', '空值', 'nan'],
          explain: 'NaN 是缺失值的标记。dropna() 删除含缺失值的行，fillna() 用于填充缺失值，两者是数据清洗的基本操作。'
        },
        {
          type: 'blank', tag: '工具',
          stem: 'Jupyter Notebook 中"运行当前单元格"的快捷键是 Shift + ____',
          answers: ['Enter', 'enter', '回车'],
          explain: 'Shift+Enter 运行当前单元格并跳到下一个；Ctrl+Enter 只运行当前单元格不跳转。'
        },
        {
          type: 'match', tag: '工具',
          stem: '将下列工具与其主要用途配对',
          pairs: [
            ['NumPy', '提供 ndarray 多维数组与数值计算'],
            ['pandas', '提供 Series / DataFrame 表格数据处理'],
            ['Matplotlib', '数据可视化绘图'],
            ['Jupyter Notebook', '交互式编写与运行代码的笔记本环境']
          ],
          explain: '数据分析四件套：NumPy 管数值、pandas 管表格、Matplotlib 管图、Jupyter 管环境。'
        },
        {
          type: 'essay', tag: '简答',
          stem: '简述数据分析的一般流程（从拿到问题到得出结论）。',
          answer: '① 明确问题与目标 → ② 数据收集/读取 → ③ 数据清洗（处理缺失值、异常值、重复值）→ ④ 数据分析与建模（统计汇总、分组聚合、建模）→ ⑤ 结果可视化 → ⑥ 得出结论并汇报。',
          explain: '流程题常考"顺序"和"每一步的典型操作"，比如清洗阶段常做去重、填补缺失值；可视化阶段用 Matplotlib 画图。'
        }
      ]
    },
    /* ==================== 第2章 Python编程基础（课件2&3） ==================== */
    {
      title: '第2章 Python编程基础',
      stages: 2,
      monsterPool: [
        { emoji: '🐍', name: '缩进蟒' },
        { emoji: '🔑', name: '字典守卫' }
      ],
      boss: { emoji: '🧩', name: '类型混乱兽' },
      questions: [
        {
          type: 'single', tag: 'Python简介',
          stem: 'Python 语言的创始人是？',
          options: ['吉多·范罗苏姆（Guido van Rossum）', '詹姆斯·高斯林（James Gosling）', '丹尼斯·里奇（Dennis Ritchie）', '比尔·盖茨（Bill Gates）'],
          answer: 0,
          explain: 'Python 由荷兰人 Guido van Rossum 于 1989 年圣诞节假期开始编写，1991 年发布 0.9.0 第一个公开版本。名字部分来自他喜欢的喜剧团体"蒙提·派森（Monty Python）"。'
        },
        {
          type: 'single', tag: '数据类型',
          stem: 'Python 的 6 种基本数据类型中，"一旦初始化就不能修改"的是？',
          options: ['list（列表）', 'tuple（元组）', 'dict（字典）', 'set（集合）'],
          answer: 1,
          explain: '元组 tuple 用小括号定义（也可以不用括号），初始化后不能修改元素，只能索引、切片、连接、拆包，适合存储代码中不变的数据，保障代码安全。'
        },
        {
          type: 'single', tag: '数据类型',
          stem: '创建一个空集合（set），正确的写法是？',
          options: ['{}', 'set()', '[]', '()'],
          answer: 1,
          explain: '创建空集合必须用 set()——因为 {} 在 Python 中创建的是空字典！非空集合可以用 {1,2,3} 或 set([1,2,3])。这是课件强调的易错点。'
        },
        {
          type: 'single', tag: '运算符',
          stem: '执行 print(9 // 2, -9 // 2) 的输出是？',
          options: ['4 -4', '4.5 -4.5', '4 -5', '5 -4'],
          answer: 2,
          explain: '// 是取整除（向下取整）：9//2=4；而 -9//2 向下取到 -5（不是 -4）！课件专门强调"向下取接近除数的整数"。'
        },
        {
          type: 'single', tag: '字符串',
          stem: 's = "Python"，则 s[2:5] 的结果是？',
          options: ["'yth'", "'tho'", "'thon'", "'ytho'"],
          answer: 1,
          explain: '切片 str[start:end] 从 start 开始到 end-1 截止：s[2]=\'t\'、s[3]=\'h\'、s[4]=\'o\'，所以是 \'tho\'（不含索引 5 的字符）。'
        },
        {
          type: 'single', tag: '字符串',
          stem: 'str.find(sub) 在子串 sub 未找到时的返回值是？',
          options: ['0', '-1', 'None', '报错'],
          answer: 1,
          explain: 'find 返回子串首次出现的索引位置，找不到时返回 -1（不抛异常）。类似地 replace(old,new) 可替换子串，count(sub) 统计出现次数。'
        },
        {
          type: 'single', tag: '字符串',
          stem: 'visits=500，orders=25，conversion=orders/visits*100，执行 print(f"转化率：{conversion:.2f}%") 输出？',
          options: ['转化率：5%', '转化率：5.00%', '转化率：5.0%', '转化率：{5.00}%'],
          answer: 1,
          explain: 'f-字符串在字符串前加 f，用 {变量:格式} 嵌入：.2f 表示保留 2 位小数。conversion=25/500*100=5.0，格式化后输出 5.00%。课件强调：金融、医疗场景小数位数写错会造成数据误导！'
        },
        {
          type: 'judge', tag: '字典',
          stem: '字典的 key 必须唯一且只能用不可变对象（如字符串），value 可以是任何类型且不要求唯一。',
          answer: true,
          explain: '字典是键/值对的映射：Key 唯一且不可变（字符串、数字），Value 可重复、可为任意类型（数字/字符串/列表/字典均可）。键/值对没有顺序。'
        },
        {
          type: 'single', tag: '列表',
          stem: 'L = [1, 2, 3]，执行 L.append([4, 5]) 后 L 是？',
          options: ['[1, 2, 3, 4, 5]', '[1, 2, 3, [4, 5]]', '[[1, 2, 3], [4, 5]]', '报错'],
          answer: 1,
          explain: 'append(v) 把 v 整个作为一个元素加到结尾；要把多个元素逐个加进去应该用 extend([4,5])。这是 append 与 extend 的经典区别。'
        },
        {
          type: 'single', tag: '列表推导式',
          stem: 'vec = [2, 4, 6, 8, 10]，则 [3*x for x in vec if x > 6] 的结果是？',
          options: ['[6, 12, 18, 24, 30]', '[24, 30]', '[8, 10]', '[6, 12, 18]'],
          answer: 1,
          explain: '列表推导式 [表达式 for k in L if 条件]：先筛选 x>6 的元素（8、10），再逐个乘 3，得到 [24, 30]。等价于 for 循环 + if 判断 + append。课件例题。'
        },
        {
          type: 'single', tag: '流程控制',
          stem: 'i = 0，while i < 20 循环中 if i % 3 == 0: print(i, end=" ")，i 每轮加 1。输出是？',
          options: ['0 3 6 9 12 15 18', '0 3 6 9 12 15 18 21', '3 6 9 12 15 18', '0 1 2 3 4 ... 19'],
          answer: 0,
          explain: '打印 0~19 中能被 3 整除的数：0、3、6、9、12、15、18（i=20 时不满足 i<20，循环结束）。end=" " 表示用空格代替换行。课件例题。'
        },
        {
          type: 'single', tag: '流程控制',
          stem: '下列哪个值在 if 条件判断中会被解释为"假"（False）？',
          options: ["'0'（非空字符串）", '[]（空列表）', '[0]（含一个元素的列表）', '-1'],
          answer: 1,
          explain: 'Python 中 False、0、None、""（空字符串）、()、[]、{} 都会被解释为假。注意 \'0\' 是非空字符串（真）、[0] 是非空列表（真）、-1 非零（真）。'
        },
        {
          type: 'blank', tag: '函数',
          stem: 'polynominal = lambda x, y, z: 1 + 2*x + y**2 + z*y，则 polynominal(1, 2, 3) = ____（填数值）。',
          answers: ['13', '十三'],
          explain: 'lambda 是匿名函数：代入 x=1、y=2、z=3 → 1+2×1+2²+3×2 = 1+2+4+6 = 13。def 定义完整函数；lambda 一行搞定，常作为参数传给 map/filter/sorted。课件例题。'
        },
        {
          type: 'judge', tag: '语法',
          stem: 'Python 使用缩进来表示代码块，同一个代码块的语句必须包含相同的缩进空格数。',
          answer: true,
          explain: '缩进是 Python 最具特色的语法：不需要大括号 {}，冒号(:)后的代码块靠相同缩进界定。缩进错误会直接导致语法错误或逻辑错误。'
        }
      ]
    },
    /* ==================== 第3章 NumPy数值计算（课件4） ==================== */
    {
      title: '第3章 NumPy数值计算',
      stages: 2,
      monsterPool: [
        { emoji: '🧮', name: '广播幽魂' },
        { emoji: '📐', name: '维度妖' }
      ],
      boss: { emoji: '🤖', name: 'ufunc巨像' },
      questions: [
        {
          type: 'single', tag: 'NumPy',
          stem: 'NumPy 提供的两种基本对象是？',
          options: ['Series 和 DataFrame', 'ndarray 和 ufunc', 'list 和 dict', 'figure 和 axes'],
          answer: 1,
          explain: 'ndarray 是存储单一数据类型的多维数组；ufunc 是能对数组逐元素处理的通用函数。Series/DataFrame 是 pandas 的对象。'
        },
        {
          type: 'single', tag: 'NumPy',
          stem: 'np.arange(1, 10, 2) 的结果是？',
          options: ['[1, 3, 5, 7, 9]', '[1, 3, 5, 7, 9, 10]', '[1, 2, 3, 4, 5, 6, 7, 8, 9]', '[2, 4, 6, 8]'],
          answer: 0,
          explain: 'arange([start,]stop,[step]) 创建等差一维数组：从 1 开始步长 2，不含结束值 10 → [1 3 5 7 9]。与 range 一样"含头不含尾"。'
        },
        {
          type: 'single', tag: 'NumPy',
          stem: 'np.linspace(0, 1, 5) 的结果是？',
          options: ['[0, 0.25, 0.5, 0.75, 1]', '[0, 0.2, 0.4, 0.6, 0.8]', '[1, 2, 3, 4, 5]', '只有 [0, 1] 两个数'],
          answer: 0,
          explain: 'linspace(start, stop, num) 的第三个参数是元素个数 num（不是步长），默认包含终止值：0 到 1 均匀取 5 个点 → [0, 0.25, 0.5, 0.75, 1]。'
        },
        {
          type: 'single', tag: 'NumPy',
          stem: 'np.array([[1,2,3],[4,5,6]])，则该数组的 ndim、shape、size 分别是？',
          options: ['2、(2,3)、6', '3、(3,2)、6', '2、(2,3)、5', '1、(6,)、6'],
          answer: 0,
          explain: 'ndim 返回轴的个数（2 维）；shape 返回维度（2 行 3 列）；size 返回元素个数（2×3=6）。课件例 3-10 原题。'
        },
        {
          type: 'blank', tag: 'NumPy',
          stem: 'np.arange(6).reshape(2, 3) 创建的数组元素个数是 ____（填数值）。',
          answers: ['6', '六'],
          explain: 'arange(6) 生成 [0,1,2,3,4,5] 共 6 个元素，reshape(2,3) 只改变形状不改变元素个数：2×3=6。reshape 参数可用 -1 让 NumPy 自动推断该维度；ravel/flatten 则是扁平化。'
        },
        {
          type: 'single', tag: 'NumPy',
          stem: '将两个数组横向合并、纵向合并，分别应使用？',
          options: ['vstack 和 hstack', 'hstack 和 vstack', '两个都用 concatenate(axis=1)', 'merge 和 join'],
          answer: 1,
          explain: 'hstack 实现横向合并（列拼接），vstack 实现纵向合并（行拼接）；concatenate 函数两者皆可：axis=1 横向、axis=0 纵向。'
        },
        {
          type: 'judge', tag: 'NumPy',
          stem: 'NumPy 数组的切片返回的是原始数组的视图（不复制数据），修改切片会影响原数组；需要独立副本应使用 copy() 方法。',
          answer: true,
          explain: '这是 NumPy 的重要特性：切片是视图（view），省内存但共享数据；arr[-4:-1].copy() 才能得到独立副本。课件例 3-26 强调。'
        },
        {
          type: 'single', tag: 'NumPy',
          stem: 'x = np.array([1,3,6])，y = np.array([2,3,4])，则 x == y 的结果是？',
          options: ['True', '[False, True, False]', '[False]', '报错'],
          answer: 1,
          explain: 'ufunc 比较运算对每个元素分别比较，返回布尔数组：1==2 假、3==3 真、6==4 假 → [False True False]。逻辑汇总可用 np.any（相当于 or）、np.all（相当于 and）。'
        },
        {
          type: 'single', tag: 'NumPy',
          stem: 'np.where(condition, x, y) 的作用是？',
          options: ['返回条件为 True 的元素个数', '满足 condition 输出 x 的对应元素，否则输出 y 的对应元素', '把 x 和 y 拼接成新数组', '永远返回坐标'],
          answer: 1,
          explain: 'np.where(条件, x, y) 逐元素三目运算：条件真取 x、假取 y。若只传 condition 不传 x、y，则返回满足条件元素的坐标（tuple 形式，如 w>4 → (array([1,2,4]),)）。'
        },
        {
          type: 'single', tag: 'NumPy',
          stem: '关于 ufunc 广播机制，下列说法错误的是？',
          options: ['形状不足的维度在左边补 1 对齐', '维度为 1 的会沿该维度扩展以匹配另一方', '输出数组 shape 取各轴上的最大值', '任何两个形状的数组都能运算'],
          answer: 3,
          explain: '广播有前提：如果两个数组在任何一个维度上都不匹配，且没有任何一个维度等于 1，则引发异常！并不是任意形状都能广播。'
        },
        {
          type: 'single', tag: 'NumPy',
          stem: 'names = np.array(["红色","蓝色","黄色","白色","红色"])，np.unique(names) 的结果是？',
          options: ['统计每种颜色的次数', '去重并返回唯一元素（排序后）', '随机打乱元素', '只保留第一个出现的元素'],
          answer: 1,
          explain: 'unique 去除重复元素并按顺序返回：→ ["白色","红色","蓝色","黄色"]。argsort 返回数组值从小到大的索引值，sort 沿指定 axis 排序。'
        },
        {
          type: 'single', tag: 'NumPy',
          stem: '二维数组 arr，np.sum(arr, axis=0) 计算的是？',
          options: ['横轴（每行）的和', '纵轴（每列）的和', '所有元素的和', '对角线元素的和'],
          answer: 1,
          explain: 'axis=0 沿纵轴计算（按列求和，结果长度=列数）；axis=1 沿横轴计算（按行求和）。不传 axis 时对所有元素求和。mean/std/var 等统计函数同理。'
        },
        {
          type: 'single', tag: 'NumPy',
          stem: 'np.random.randint(100, 200, size=(2,4)) 生成的数组元素范围是？',
          options: ['[100, 200] 含 200', '[100, 200) 不含 200', '(100, 200) 都不含', '[99, 199]'],
          answer: 1,
          explain: 'randint(low, high, size) 生成 [low, high) 的随机整数（不含 high）构成指定形状数组。课件例：randint(100,200,size=(2,4)) 生成 2 行 4 列随机整数。'
        }
      ]
    },
    /* ==================== 第4章 Pandas统计分析（课件5） ==================== */
    {
      title: '第4章 Pandas统计分析',
      stages: 2,
      monsterPool: [
        { emoji: '🐼', name: 'NaN幽灵' },
        { emoji: '📊', name: '索引小妖' }
      ],
      boss: { emoji: '🗃️', name: '表结构暴君' },
      questions: [
        {
          type: 'single', tag: 'pandas',
          stem: 'Series 有两套描述某条数据的手段，它们是？',
          options: ['行和列', '位置（隐式索引）和标签（显式索引）', 'key 和 value', '行索引和列索引'],
          answer: 1,
          explain: 'pd.Series(v, index=i) 指定标签索引后，隐藏的位置索引（0,1,2...）仍然存在——既可以用位置访问也可以用标签访问。这是课件专门强调的点。'
        },
        {
          type: 'single', tag: 'pandas',
          stem: 'sdata = {"a":100, "b":200, "e":300}，执行 pd.Series(sdata, index=["a","b","c","e"])，键 "c" 对应的值是？',
          options: ['0', 'NaN', '100', '报错'],
          answer: 1,
          explain: '通过字典创建 Series 时，index 中存在而字典中没有的键会产生缺失值 NaN（同时 dtype 变为 float64）。课件例 4-6 原题。'
        },
        {
          type: 'single', tag: 'pandas',
          stem: '两个 Series 相加（obj1 + obj2）时，索引不匹配的位置结果是？',
          options: ['按 0 处理', '跳过该位置', 'NaN（缺失）', '取其中一个值'],
          answer: 2,
          explain: '不同索引的数据自动对齐：匹配的索引相加（如 Ohio 35000+35000=70000），不匹配的（California、Utah）产生 NaN。索引对齐是 pandas 的核心机制。课件例 4-7。'
        },
        {
          type: 'single', tag: 'pandas',
          stem: 'pd.DataFrame(data, columns=["name","year","sex","city","address"])，若数据中没有 address 字段，则 address 列？',
          options: ['报错', '整列都是 NaN', '被自动删除', '填充 0'],
          answer: 1,
          explain: '与 Series 一样：传入的列在数据中找不到就会产生 NA（NaN）值。课件例 4-11：address 列全部为 NaN。'
        },
        {
          type: 'judge', tag: 'pandas',
          stem: 'DataFrame 的每一列可以是不同的值类型（数值、字符串、布尔值等）。',
          answer: true,
          explain: 'DataFrame 是表格型结构，含一组有序的列，每列可以是不同类型；既有行索引也有列索引，可看作由 Series 组成的字典（共用同一个索引）。'
        },
        {
          type: 'single', tag: 'pandas',
          stem: '查看 DataFrame 的数据形状（行数、列数）应使用属性？',
          options: ['df.size', 'df.shape', 'df.ndim', 'df.dtypes'],
          answer: 1,
          explain: 'df.shape 返回 (行数, 列数)；size 是元素总个数；ndim 是维度数（DataFrame 恒为 2）；dtypes 是各列类型；values/index/columns 取元素/索引/列名。'
        },
        {
          type: 'single', tag: 'pandas',
          stem: 'obj.reindex(["a","b","c","d","e"], fill_value=0) 中 fill_value 参数的作用是？',
          options: ['删除缺失值所在行', '对重建索引引入的缺失值用指定值填充', '按 0 排序', '只保留前几行'],
          answer: 1,
          explain: '重新索引时若索引值不存在会引入缺失值，fill_value 指定填充值（如 0）。对时间序列还可用 method="ffill" 前向填充 / "bfill" 后向填充。'
        },
        {
          type: 'single', tag: 'pandas',
          stem: '对时间序列重建索引时，用"最近一个有效值"向后填充缺失，应设置？',
          options: ['method="bfill"', 'method="ffill"（或 pad）', 'fill_value=NaN', 'axis=1'],
          answer: 1,
          explain: 'method="ffill"/"pad" 表示前向值填充（用前面最近的值填）；"bfill"/"backfill" 表示后向填充。reindex 的 method 选项，课件例 4-19/4-20。'
        },
        {
          type: 'single', tag: 'pandas',
          stem: 'Index 对象的方法中，计算两个索引交集、并集的分别是？',
          options: ['diff 和 append', 'intersection 和 union', 'isin 和 unique', 'delete 和 insert'],
          answer: 1,
          explain: 'Index 常用方法：intersection 交集、union 并集、diff 差集、append 连接、isin 判断包含、unique 唯一值数组、drop/delete/insert 增删索引元素。'
        },
        {
          type: 'blank', tag: 'pandas',
          stem: '读取 CSV 文件生成 DataFrame 后，查看末尾几行应使用 df.____()（填方法名）。',
          answers: ['tail', 'tail()', 'df.tail'],
          explain: 'head(n=5) 默认看前 5 行，tail() 看末尾几行——拿到数据后的标准探索动作。'
        },
        {
          type: 'single', tag: 'pandas',
          stem: 'node 是含 1000 个节点编号的数组，pd.Series(node).value_counts() 的作用是？',
          options: ['求各值的和', '统计每个唯一值出现的次数', '去掉重复值', '按值排序并返回数组'],
          answer: 1,
          explain: 'value_counts() 统计各唯一值出现的次数（课件用它在随机分配节点后计算各节点实际分配情况）。与 np.unique（去重）不同——它给的是频数表。'
        }
      ]
    },
    /* ==================== 第5章 Matplotlib可视化（课件6） ==================== */
    {
      title: '第5章 Matplotlib可视化',
      stages: 2,
      monsterPool: [
        { emoji: '🎨', name: '调色小鬼' },
        { emoji: '📈', name: '折线蛇' }
      ],
      boss: { emoji: '🖼️', name: '画布巨兽' },
      questions: [
        {
          type: 'single', tag: 'Matplotlib',
          stem: '使用 Matplotlib 时，惯例的导入写法是？',
          options: ['import matplotlib as mpl', 'import matplotlib.pyplot as plt', 'import plt from matplotlib', 'from matplotlib import *'],
          answer: 1,
          explain: '应用最广的是 matplotlib.pyplot 模块，惯例缩写为 plt；它提供了一套类似 Matlab 的绘图 API。Jupyter 中交互式绘图需先执行 %matplotlib notebook（或 inline）。'
        },
        {
          type: 'single', tag: 'Matplotlib',
          stem: '绘制散点图、直方图、饼图分别应使用 pyplot 的哪个函数？',
          options: ['plot、hist、pie', 'scatter、hist、pie', 'scatter、bar、pie', 'plot、bar、hist'],
          answer: 1,
          explain: 'scatter() 散点图、hist() 直方图、pie() 饼图、bar() 垂直条形图、barh() 横向条形图、plot() 线图。函数名与图类型对应是必背基础。'
        },
        {
          type: 'single', tag: 'Matplotlib',
          stem: 'fig.add_subplot(2, 2, 3) 创建的子图位置是？',
          options: ['2行2列布局中的第3块（左下）', '第3行第2列', '画布正中央', '第2行第3列'],
          answer: 0,
          explain: 'add_subplot(行数, 列数, 编号)：(2,2,3) 表示 2×2 网格中的第 3 块（编号按行优先：1 左上、2 右上、3 左下、4 右下）。'
        },
        {
          type: 'single', tag: 'Matplotlib',
          stem: 'fig, axes = plt.subplots(2, 3) 的返回值 axes 是？',
          options: ['一个 Figure 对象', '包含子图对象的 NumPy 数组，可像二维数组一样索引（axes[0,1]）', '一个列表套字典', 'None'],
          answer: 1,
          explain: 'plt.subplots(2,3) 一次性创建图片并返回子图对象数组，axes[0,1] 即第 1 行第 2 列的子图；sharex/sharey 参数可让子图共享坐标轴。'
        },
        {
          type: 'single', tag: 'Matplotlib',
          stem: '设置当前图形 X 轴数值范围的函数是？',
          options: ['plt.xticks()', 'plt.xlim()', 'plt.xlabel()', 'plt.legend()'],
          answer: 1,
          explain: 'xlim/ylim 指定 x/y 轴的数值区间；xticks/yticks 指定刻度的数目与取值；xlabel/ylabel 设置轴名称；title 设置标题。三者分工不同。'
        },
        {
          type: 'judge', tag: 'Matplotlib',
          stem: '添加图例 plt.legend() 必须在绘制图形（plt.plot）之后调用。',
          answer: true,
          explain: '添加标题、坐标轴名称与绘制图形是并列的，先后随意；但图例 legend 必须在 plot 之后——图例展示的是"已画的线"的名称。'
        },
        {
          type: 'single', tag: 'Matplotlib',
          stem: "plt.plot(x, y, marker='*', linewidth=1, linestyle='--') 中 marker 参数的作用是？",
          options: ['设置线的颜色', '设置数据点的标记样式（* 星形）', '设置线宽', '设置图例位置'],
          answer: 1,
          explain: 'marker 设置数据点标记（o 圆、s 方、^ 三角、* 星），linestyle 设置线型（- 实线、-- 虚线、: 点线），linewidth 线宽，color/c 颜色。课件 notebook 原例。'
        },
        {
          type: 'single', tag: 'Matplotlib',
          stem: "plt.legend(loc='best') 中 loc='best' 的含义是？",
          options: ['图例固定在右上角', '图例位置自动选择与图形重叠最少的地方', '图例在图外', '图例固定居中'],
          answer: 1,
          explain: "loc 可用数字 0-10 或字符串：0='best'（自动选最佳位置）、1='upper right'、2='upper left' 等。还可以 frameon=False 去掉图例边框。"
        },
        {
          type: 'blank', tag: 'Matplotlib',
          stem: '清除当前 figure 窗口内容用 plt.____()，关闭窗口用 plt.close()（填清除函数名）。',
          answers: ['clf', 'clf()', '.clf'],
          explain: 'plt.clf() 清除当前 figure 窗口内容，plt.cla() 清除当前 axes，plt.close() 关闭窗口。三者作用范围要分清。'
        },
        {
          type: 'single', tag: 'Matplotlib',
          stem: '一张画布上画多条线做对比（如 y=x² 与 y=x³），正确的做法是？',
          options: ['必须先创建两个 figure', '连续调用两次 plt.plot() 后用 plt.legend(["y=x^2","y=x^3"]) 加图例', '只能用 scatter', '把两组 y 值相加'],
          answer: 1,
          explain: '同一 axes 上连续 plot 多条线即可，plt.legend 传入标签列表区分各线——Matplotlib 支持"一图多线"方便对比分析，这是课件例题的原型。'
        }
      ]
    },
    /* ==================== 第6章 Seaborn绘图（课件7） ==================== */
    {
      title: '第6章 Seaborn统计绘图',
      stages: 2,
      monsterPool: [
        { emoji: '🦭', name: '风格海豹' },
        { emoji: '🌀', name: '密度漩涡' }
      ],
      boss: { emoji: '🧜', name: '统计海妖' },
      questions: [
        {
          type: 'single', tag: 'Seaborn',
          stem: '关于 Seaborn 与 Matplotlib 的关系，正确的说法是？',
          options: ['Seaborn 完全替代了 Matplotlib', 'Seaborn 是 Matplotlib 的高级统计绘图接口，是补充而非替代', '两者毫无关系', 'Seaborn 只能画 3D 图'],
          answer: 1,
          explain: 'Seaborn 在 Matplotlib 基础上提供绘制统计图形的高级接口，解决了 Matplotlib 默认参数难调的问题，一般能满足数据分析 90% 的绘图需求。导入惯例：import seaborn as sns。'
        },
        {
          type: 'single', tag: 'Seaborn',
          stem: 'Seaborn 的五个预设主题中，默认主题是？',
          options: ['whitegrid', 'darkgrid', 'ticks', 'white'],
          answer: 1,
          explain: '五个预设主题：darkgrid、whitegrid、dark、white、ticks，默认为 darkgrid（深色网格）。sns.set_style("whitegrid") 可切换主题；sns.set() 恢复默认。'
        },
        {
          type: 'single', tag: 'Seaborn',
          stem: 'sns.despine() 方法的作用是？',
          options: ['移除图例', '移除绘图中顶部和右侧的轴线', '清除画布', '设置字体大小'],
          answer: 1,
          explain: 'despine() 默认移除顶部和右侧轴线（脊柱），可用 left=True/bottom=True 控制移除哪条，offset 参数让轴线偏移，trim 限制坐标轴范围。'
        },
        {
          type: 'single', tag: 'Seaborn',
          stem: 'sns.set_context() 的预设参数中，默认值是？',
          options: ['paper', 'notebook', 'talk', 'poster'],
          answer: 1,
          explain: 'set_context 设置绘图元素缩放比例，预设 paper、notebook、talk、poster，默认 notebook（从 paper 到 poster 元素逐渐放大，适合不同展示场景）。'
        },
        {
          type: 'single', tag: 'Seaborn',
          stem: 'sns.distplot(data) 默认绘制的内容是？',
          options: ['只有直方图', '直方图并嵌套一条密度曲线（KDE）', '只有密度曲线', '散点图'],
          answer: 1,
          explain: 'distplot 是 hist 的加强版：默认直方图 + 嵌套密度图。kde=False 只画直方图；hist=False 只画密度图；rug=True 加边际毛毯图（每个观测值画一条小细线）。'
        },
        {
          type: 'single', tag: 'Seaborn',
          stem: '只想绘制核密度估计曲线（不带直方图），应使用哪个专用函数？',
          options: ['sns.histplot()', 'sns.kdeplot()', 'sns.rugplot()', 'sns.scatterplot()'],
          answer: 1,
          explain: '分布图家族：distplot 综合版、kdeplot 密度曲线专用、rugplot 毛毯图专用。三者可以配合使用（课件：distplot(x, kde=True, rug=True)）。'
        },
        {
          type: 'single', tag: 'Seaborn',
          stem: 'sns.set(style="darkgrid", palette="muted", color_codes=True) 中 palette 参数控制的是？',
          options: ['背景网格', '调色板（系列颜色）', '字体大小', '坐标轴范围'],
          answer: 1,
          explain: 'set 函数参数：style 风格主题、palette 调色板（颜色系列，如 deep/muted）、context 缩放、font 字体、font_scale 字体缩放。一套参数统一全局风格。'
        },
        {
          type: 'judge', tag: 'Seaborn',
          stem: '可以用 with sns.axes_style("darkgrid"): 语句设置临时绘图风格，with 块结束后恢复原风格。',
          answer: true,
          explain: 'axes_style() 返回参数字典，配合 with 语句可临时生效；set_style() 则是全局设置。一对方法：axes_style/set_style 管风格，plotting_context/set_context 管缩放。'
        }
      ]
    },
    /* ==================== 第7章 随机数与概率分布（课件8） ==================== */
    {
      title: '第7章 随机数与概率分布',
      stages: 2,
      monsterPool: [
        { emoji: '🎲', name: '随机骰魔' },
        { emoji: '🔔', name: '正态钟怪' }
      ],
      boss: { emoji: '🎯', name: '分布之主' },
      questions: [
        {
          type: 'single', tag: '随机数',
          stem: 'np.random.random(5) 生成的随机数服从什么分布、取值范围是？',
          options: ['正态分布，(-∞,+∞)', '均匀分布，[0, 1)', '整数分布，[0,5]', '二项分布，{0,1}'],
          answer: 1,
          explain: 'np.random.random(size) 生成 [0,1) 区间的均匀分布随机数；要指定区间用 np.random.uniform(low, high, size)（如模拟 10-50 元随机优惠券）。'
        },
        {
          type: 'single', tag: '随机数',
          stem: 'np.random.randn(10) 与 np.random.normal(loc=2, scale=0.5) 的区别是？',
          options: ['完全相同', 'randn 生成标准正态 N(0,1)；normal(loc,scale) 生成均值 loc、标准差 scale 的一般正态', 'randn 生成均匀分布', 'normal 生成整数'],
          answer: 1,
          explain: 'randn 是标准正态（均值 0、标准差 1）；np.random.normal(loc=均值, scale=标准差, size=形状) 生成一般正态，如模拟销售额 normal(5000, 1000, 30)。'
        },
        {
          type: 'single', tag: '随机数',
          stem: 'np.random.randint(low=1, high=6, size=1000) 模拟"分配到 5 个服务节点"，能取到的值是？',
          options: ['1~6 含 6', '1~5 不含 6', '0~5', '1~7'],
          answer: 1,
          explain: 'randint 遵循 [low, high) 左闭右开：high=6 不包含，所以取值 1,2,3,4,5——正好对应 5 个节点。课件 notebook 用它把 1000 个请求分配到节点。'
        },
        {
          type: 'single', tag: '随机数',
          stem: 'np.random.choice(a=[2,3,4,5], size=2, replace=False) 中 replace=False 的含义是？',
          options: ['允许重复抽取（有放回）', '无放回抽样（同一元素不会被抽到两次）', '按概率 p 抽取', '返回数组而不是标量'],
          answer: 1,
          explain: 'replace=False 为无放回抽样（如从 10000 名用户抽 500 人问卷，不会重复抽到同一人）；replace=True 有放回。还可传 p=[...] 指定各元素被抽中的概率。'
        },
        {
          type: 'single', tag: '随机数',
          stem: '设置 np.random.seed(123) 的目的是？',
          options: ['让随机数更快', '固定随机种子使结果可复现', '防止随机数重复', '生成加密随机数'],
          answer: 1,
          explain: 'seed 确定随机数生成器的种子：同样种子下每次运行生成相同的"随机"序列，保证实验/作业结果可复现。scipy 中对应 rvs(size=..., random_state=42)。'
        },
        {
          type: 'single', tag: 'scipy.stats',
          stem: 'stats.norm(75, 8) 中两个参数的含义是？',
          options: ['均值75、方差8', '均值75、标准差8', '最小75、最大8', '位置75、数量8'],
          answer: 1,
          explain: 'scipy.stats.norm(loc=均值, scale=标准差) 创建正态分布对象。rvs(size) 抽样、pdf(x) 密度、cdf(x) 累积概率——注意第二个参数是标准差不是方差！'
        },
        {
          type: 'single', tag: '概率分布',
          stem: '连续型随机变量用概率密度函数 pdf 描述，离散型随机变量描述"取某个值的概率"用的是？',
          options: ['cdf', 'pmf（概率质量函数）', 'rvs', 'ppf'],
          answer: 1,
          explain: 'pdf 概率密度函数（连续型，积分才是概率）；pmf 概率质量函数（离散型，如 binom(n=50,p=0.95).pmf(48) 算恰好 48 个合格的概率）；cdf 分布函数表示 P(X≤x)。'
        },
        {
          type: 'single', tag: '概率分布',
          stem: 'stats.norm(loc=75, scale=8).cdf(85) 计算的是？',
          options: ['恰好 85 分的概率', '成绩 ≤ 85 分的学生占比（达标率）', '成绩 > 85 的占比', '85 分处的密度值'],
          answer: 1,
          explain: 'cdf 是累积分布函数 F(x)=P(X≤x)。z=(85-75)/8=1.25，Φ(1.25)≈0.8944，即约 89.4% 的学生达标。这是"成绩达标率"类问题的标准解法。'
        },
        {
          type: 'blank', tag: '概率分布',
          stem: '标准正态分布 N(0,1) 在 x=0 处的概率密度值 stats.norm(0,1).pdf(0) = 1/√(2π) ≈ ____（填数值，保留4位小数）。',
          answers: ['0.3989', '0.399', '.3989', '0.4'],
          explain: '代入密度公式 f(0)=1/(√(2π)·1)·e^0 = 1/√(2π) ≈ 0.3989。注意：pdf 在单点的值不是概率！连续型单点概率为 0，密度值要积分才是概率。'
        },
        {
          type: 'single', tag: '概率分布',
          stem: '下列场景与分布对应错误的是？',
          options: ['设备故障时间间隔 → 指数分布', '每小时客服呼叫次数 → 泊松分布', '100 条短信的转化成功数 → 二项分布', '学生身高 → 均匀分布'],
          answer: 3,
          explain: '课件场景总结：指数分布=时间间隔（故障间隔/等待时间）；泊松分布=单位时间内事件发生次数（呼叫量/页面错误）；二项分布=n 次独立试验成功次数；身高体重这类连续测量值通常服从正态分布，不是均匀分布。'
        },
        {
          type: 'single', tag: '概率分布',
          stem: '优惠券金额在 10-50 元之间均匀分布（stats.uniform(loc=10, scale=40)），金额 ≤ 30 元的概率是？',
          options: ['0.5', '0.4', '0.75', '0.3'],
          answer: 0,
          explain: '均匀分布 cdf：P(X≤30)=(30-10)/40=0.5（30 恰是 10~50 的中点）。stats.uniform(loc=10, scale=40).cdf(30)=0.5——loc 是起点、scale 是区间长度，课件 notebook 原例。'
        },
        {
          type: 'single', tag: '大数定理',
          stem: '大数定律与中心极限定理的核心结论是？',
          options: ['样本越小越准确', '大量重复下频率稳定于概率；样本均值的抽样分布随 n 增大近似正态分布', '随机数最终都相同', '方差随样本增大而增大'],
          answer: 1,
          explain: '大数定理：大量重复试验中频率稳定于概率（均值稳定于期望）；中心极限定理：无论总体分布如何，样本均值的抽样分布随样本量增大近似正态分布——它是区间估计、假设检验的理论基石。'
        }
      ]
    },
    /* ==================== 第8章 抽样分布与参数估计（课件9） ==================== */
    {
      title: '第8章 抽样分布与参数估计',
      stages: 2,
      monsterPool: [
        { emoji: '🔭', name: '抽样窥探者' },
        { emoji: '⚖️', name: '无偏天秤' }
      ],
      boss: { emoji: '👑', name: '置信区间领主' },
      questions: [
        {
          type: 'single', tag: '参数估计',
          stem: '参数估计的含义是？',
          options: ['用总体数据计算参数', '利用样本的信息去估计总体的参数或参数的函数', '对样本全部枚举', '直接假设参数'],
          answer: 1,
          explain: '总体往往过于巨大（如全国男性平均寿命），只能从总体中随机抽样，用样本统计量估计总体参数（如平均降水量、箱包合格率）。'
        },
        {
          type: 'single', tag: '参数估计',
          stem: '估计量与估计值的区别是？',
          options: ['完全相同的概念', '估计量是用于估计的统计量（样本的函数，随机变量）；估计值是代入一个具体样本算出的数值', '估计量是总体参数；估计值是样本参数', '估计值一定等于真值'],
          answer: 1,
          explain: '估计量是"用来估计总体参数的统计量"（样本的函数，随机变量）；估计值是根据一个具体样本计算出来的数值。如 x̄ 是估计量，78.5 分是估计值。'
        },
        {
          type: 'single', tag: '参数估计',
          stem: '下列不属于常用构造估计量方法的是？',
          options: ['矩估计法', '极大似然法', '最小二乘法', '穷举法'],
          answer: 3,
          explain: '课件列出的方法：矩估计法、极大似然法、最小二乘法、贝叶斯方法。正态总体下矩估计与极大似然给出的 μ、σ² 估计量相同（x̄ 与样本方差），贝叶斯估计量通常不同。'
        },
        {
          type: 'single', tag: '估计量评价',
          stem: '无偏性的定义是？',
          options: ['估计量等于真值', '估计量的数学期望等于所估计的总体参数（无系统误差）', '估计量的方差为 0', '估计量随样本增大而增大'],
          answer: 1,
          explain: 'E(估计量)=参数真值 则称其为无偏估计量。含义：估计量在真值附近波动，但平均值恰好是真值——多次试验后没有系统性偏差。如抽样框与真总体结构不同会引入系统误差（有偏）。'
        },
        {
          type: 'single', tag: '估计量评价',
          stem: '两个都是无偏的估计量 θ̂₁、θ̂₂，若 D(θ̂₁) < D(θ̂₂)，则？',
          options: ['θ̂₂ 更有效', 'θ̂₁ 更有效（方差越小越有效）', '两者同样好', '都不合格'],
          answer: 1,
          explain: '有效性：无偏估计量中方差越小越有效——波动幅度小，与真值产生大偏差的可能性小。无偏性只保证在真值附近波动，有效性衡量波动大小。'
        },
        {
          type: 'single', tag: '估计量评价',
          stem: '一致性（相合性）估计量的含义是？',
          options: ['任何样本量下都无偏', '随样本容量 n 增大，估计量依概率越来越接近总体参数真值', '方差恒为常数', '估计量是整数'],
          answer: 1,
          explain: 'lim P(|x̄-μ|<ε)=1，即 n→∞ 时样本均值依概率收敛于 μ。一致性从极限意义上讲，适用于大样本；lim E(估计量)=μ 且 lim D(估计量)=0 可判定相合。'
        },
        {
          type: 'judge', tag: '估计量评价',
          stem: '一个参数的无偏估计量是唯一的。',
          answer: false,
          explain: '不唯一！如样本均值 x̄ 是 μ 的无偏估计，加权形式 ΣcᵢXᵢ（Σcᵢ=1）也都是 μ 的无偏估计。正因无偏估计不唯一，才需要"有效性"标准来比较优劣。'
        },
        {
          type: 'single', tag: '区间估计',
          stem: '与点估计相比，区间估计的主要优点是？',
          options: ['计算更简单', '能反映估计的误差和精确程度（给出可信区间）', '一定包含真值', '不需要样本'],
          answer: 1,
          explain: '点估计不能反映估计的误差和精确程度；区间估计（统计学家奈曼 1934 年创立）利用样本统计量和抽样分布给出总体参数的可能区间及置信水平。'
        },
        {
          type: 'blank', tag: '区间估计',
          stem: '总体标准差 σ=12，样本容量 n=49，则样本均值的抽样平均误差 σ/√n = 12/7 ≈ ____（填数值，保留2位小数）。',
          answers: ['1.71', '1.7'],
          explain: '抽样平均误差（抽样标准差）=σ/√n=12/√49=12/7≈1.71。课件 Traveller 例题：据此 x̄~N(μ, 1.71²)。'
        },
        {
          type: 'blank', tag: '区间估计',
          stem: '（区间估计）某项满意度调查中总体标准差 σ=12，样本容量 n=49，样本均值为 x̄=82 分。95% 置信水平下 Z=1.96，抽样极限误差 E=1.96×(12/√49)=1.96×1.71≈3.35。则总体满意分数的 95% 置信区间为 [78.65, ____]（填上限，保留2位小数）。',
          answers: ['85.35', '85.35分'],
          explain: '置信区间 = x̄ ± E = [82-3.35, 82+3.35] = [78.65, 85.35]。含义：以样本均值为中心的正负 3.35 区间包含总体均值的概率是 95%。课件原例。'
        },
        {
          type: 'single', tag: '区间估计',
          stem: '常用置信度 90%、95%、99.73% 对应的临界值 Z 分别是？',
          options: ['1.645、1.96、3', '1.96、1.645、3', '2、3、4', '1、2、3'],
          answer: 0,
          explain: '90% → Z=1.645；95% → Z=1.96（约2）；99.73% → Z=3。置信度越高临界值越大、区间越宽——把握程度与精确程度此消彼长。'
        },
        {
          type: 'single', tag: '自助法',
          stem: '自助法（bootstrap，重抽样）的核心思想是？',
          options: ['把样本放大到总体规模', '将手头的样本作为总体的代表，在样本内反复重抽样来估计统计量的波动', '必须抽取更多新样本', '必须假设总体是正态分布'],
          answer: 1,
          explain: '实际中估计抽样分布需要假设总体分布；若不想假设——把样本当总体代表，在样本中反复有放回抽样，得到统计量的波动及其方差。这就是 bootstrap 的精髓。'
        }
      ]
    },
  {
    "title": "第10章 动手实操特训（上机题）",
    "stages": 2,
    "monsterPool": [
      {
        "emoji": "💻",
        "name": "运行时巨兽"
      },
      {
        "emoji": "🐞",
        "name": "Bug虫"
      }
    ],
    "boss": {
      "emoji": "🐍",
      "name": "实战试炼者"
    },
    "questions": [
      {
        "type": "blank",
        "tag": "上机实操",
        "stem": "【上机题】自己运行下面的代码，把输出结果原样填进空格（提示：直接复制运行结果）：\nnums = [10, 20, 30, 40, 50]\nprint(nums[1:4])",
        "answers": [
          "[20,30,40]"
        ],
        "explain": "【知识点】列表切片：左闭右开区间\n【详解】nums[1:4] 表示从下标 1 取到下标 4 之前（不含 4），即取下标 1、2、3 的元素 → [20, 30, 40]。下标从 0 开始数：10 是 0 号，20 是 1 号。切片不修改原列表，返回新列表。\n【延伸】nums[:3] 取前 3 个；nums[-2:] 取最后 2 个；nums[::2] 隔一个取一个。"
      },
      {
        "type": "blank",
        "tag": "NumPy",
        "stem": "【上机题】运行下面的代码（或先心算再验证），把输出填进空格：\nimport numpy as np\na = np.arange(6)\nprint(a.reshape(2, 3).sum())",
        "answers": [
          "15"
        ],
        "explain": "【知识点】numpy 数组：arange / reshape / 聚合\n【参考代码】np.arange(6) 生成 [0 1 2 3 4 5]（含头不含尾）；reshape(2, 3) 变成 2 行 3 列但元素不变；.sum() 对全部元素求和 → 0+1+2+3+4+5 = 15。\n【详解】reshape 不增删元素，各维乘积必须等于元素总数；sum() 默认对所有元素聚合，也可以用 axis 参数按列（axis=0）或按行（axis=1）聚合。"
      },
      {
        "type": "blank",
        "tag": "NumPy",
        "stem": "【上机题】布尔索引：运行下面的代码，输出的数字是____\nimport numpy as np\na = np.array([3, 8, 12, 5, 20])\nprint(a[a > 6].size)",
        "answers": [
          "3"
        ],
        "explain": "【知识点】numpy 布尔索引（掩码筛选）\n【详解】a > 6 得到掩码 [False, True, True, False, True]；a[掩码] 只保留 True 位置的元素 → [8, 12, 20]；.size 是元素个数 = 3。\n【延伸】统计满足条件的个数还可以直接写 (a > 6).sum()；这和 Excel 的\"条件计数\"、SPSS 的\"选择个案\"是同一思想。"
      },
      {
        "type": "blank",
        "tag": "pandas",
        "stem": "【上机题】loc 按标签取数：运行下面的代码，输出是____\nimport pandas as pd\ndf = pd.DataFrame({\"x\": [1, 2, 3]}, index=[\"a\", \"b\", \"c\"])\nprint(df.loc[\"b\", \"x\"])",
        "answers": [
          "2"
        ],
        "explain": "【知识点】pandas 取数：loc vs iloc\n【详解】loc 按\"标签\"取：df.loc[\"b\", \"x\"] = 行标签 b、列名 x 交叉处的值 = 2。iloc 按\"整数位置\"取：df.iloc[2, 0] 才是 3（第 3 行第 1 列）。\n【记忆】loc = location（标签），iloc = integer location（位置）。这是期末必考易混点。"
      },
      {
        "type": "blank",
        "tag": "pandas",
        "stem": "【上机题】缺失值与聚合：运行下面的代码，输出是____（填 3 或 3.0 都算对）\nimport pandas as pd\nimport numpy as np\ns = pd.Series([1, 2, np.nan])\nprint(s.sum())",
        "answers": [
          "3"
        ],
        "explain": "【知识点】pandas 聚合自动跳过缺失值（skipna）\n【详解】np.nan 是缺失值标记。pandas 的 sum()/mean() 等聚合默认 skipna=True，自动忽略 NaN → 1 + 2 = 3.0。\n【对比】numpy 的 np.array([1, 2, np.nan]).sum() 会得到 nan——pandas 帮你处理了缺失值，这是它适合数据分析的原因之一。"
      },
      {
        "type": "blank",
        "tag": "pandas",
        "stem": "【上机题】频数统计：运行下面的代码，输出是____\nimport pandas as pd\ns = pd.Series([\"男\", \"女\", \"男\", \"男\", \"女\"])\nprint(s.value_counts()[\"男\"])",
        "answers": [
          "3"
        ],
        "explain": "【知识点】value_counts 频数统计\n【详解】value_counts() 按\"男 3、女 2\"计数并按频数从高到低返回；再用 [\"男\"] 取出男的频数 3。\n【延伸】这就是用 Python 实现 SPSS 的【频率】分析；画条形图可用 s.value_counts().plot(kind=\"bar\")。"
      },
      {
        "type": "blank",
        "tag": "Python基础",
        "stem": "【上机题】循环与 range：运行下面的代码，输出是____\ns = 0\nfor i in range(1, 10, 2):\n    s += i\nprint(s)",
        "answers": [
          "25"
        ],
        "explain": "【知识点】range 三参数与累加器\n【详解】range(1, 10, 2) 生成 1, 3, 5, 7, 9（从 1 开始、到 10 之前结束、步长 2，左闭右开），累加 1+3+5+7+9 = 25。\n【易错】左闭右开：终值 10 不会取到；步长决定\"隔几个取一个\"。"
      },
      {
        "type": "blank",
        "tag": "列表推导式",
        "stem": "【上机题】列表推导式：运行下面的代码，输出是____\nnums = [1, 2, 3, 4]\nprint(sum([x * x for x in nums if x % 2 == 0]))",
        "answers": [
          "20"
        ],
        "explain": "【知识点】列表推导式 [表达式 for 元素 in 序列 if 条件]\n【详解】条件 x % 2 == 0 筛出偶数 2 和 4；对每个求平方得 [4, 16]；sum 求和 = 20。\n【延伸】等价的传统写法是 for 循环 + if 判断 + append。列表推导式是 Pythonic 风格的核心写法。"
      },
      {
        "type": "blank",
        "tag": "字典",
        "stem": "【上机题】字典操作：运行下面的代码，输出是____\nd = {\"a\": 1, \"b\": 2}\nd[\"c\"] = d[\"a\"] + d[\"b\"]\nprint(len(d))",
        "answers": [
          "3"
        ],
        "explain": "【知识点】字典：动态增键与 len\n【详解】d[\"c\"] = 3 直接新增键值对；len(d) 数的是键的个数 → a、b、c 共 3 个。\n【易错】访问不存在的键 d[\"z\"] 会 KeyError，但赋值 d[\"z\"] = 1 是合法的\"新增\"。"
      },
      {
        "type": "blank",
        "tag": "上机实操",
        "stem": "【上机任务】用 numpy 计算 [45, 78, 62, 90, 33, 55] 的标准差，保留 2 位小数填进空格。\n参考写法：\nimport numpy as np\ndata = [45, 78, 62, 90, 33, 55]\nprint(round(np.std(data), 2))",
        "answers": [
          "19.17"
        ],
        "explain": "【知识点】标准差的两种口径：总体 vs 样本\n【参考代码】np.std(data) ≈ 19.17（默认 ddof=0，除以 n，是\"总体标准差\"）。\n【详解】均值 60.5；离差平方和 2205.5；除以 n=6 得方差 ≈ 367.58；开方 ≈ 19.17。\n【重要对比】SPSS 的【描述】输出的是\"样本标准差\"（除以 n−1）≈ 21.00。同一数据两种口径结果不同，答题先看清题目要求；np.std(data, ddof=1) 可得到样本口径。"
      },
      {
        "type": "blank",
        "tag": "参数估计",
        "stem": "【上机任务】7 名同学的测验得分 x = [5, 7, 8, 8, 10, 10, 12]，计算样本均值，保留 2 位小数填进空格。\n参考写法：\nimport numpy as np\nprint(round(np.mean(x), 2))",
        "answers": [
          "8.57"
        ],
        "explain": "【知识点】样本均值是总体均值的估计量\n【参考代码】np.mean(x) = 60 / 7 ≈ 8.5714 → 保留 2 位 = 8.57。\n【延伸】有了均值还可以进一步算样本标准差（≈ 2.44），进而构造均值的置信区间——这正是参数估计一章的实操闭环。"
      },
      {
        "type": "single",
        "tag": "Matplotlib",
        "stem": "补全代码，让画出的折线图显示出来：\nimport matplotlib.pyplot as plt\nx = [1, 2, 3]\ny = [2, 4, 6]\nplt.plot(x, y)\nplt.____",
        "options": [
          "show()",
          "plot()",
          "print()",
          "display()"
        ],
        "answer": 0,
        "explain": "【知识点】matplotlib 绘图三步流程\n【详解】plot() 负责把数据画到画布上，show() 负责把画布显示出来；只有 plot 没有 show 时，脚本方式运行窗口不会弹出。\n【延伸】Jupyter Notebook 里可用 %matplotlib inline 让图直接嵌在输出格；plt.title / plt.xlabel / plt.legend 用于装饰图形。"
      },
      {
        "type": "single",
        "tag": "pandas",
        "stem": "把成绩表按\"分数\"从高到低排序（补全参数名）：\ndf.sort_values(by=\"分数\", ____=False)",
        "options": [
          "ascending",
          "descending",
          "reverse",
          "order"
        ],
        "answer": 0,
        "explain": "【知识点】sort_values 排序\n【详解】ascending=False 表示降序（从高到低）；参数名就是 ascending（升序，默认 True），没有 descending 这个参数。\n【延伸】多列排序写 by=[\"班级\", \"分数\"], ascending=[True, False]；按索引排用 sort_index()。这等价于 SPSS 的\"排序个案\"。"
      },
      {
        "type": "single",
        "tag": "pandas",
        "stem": "统计每个班级的平均分（补全方法名）：\ndf.____(\"班级\")[\"分数\"].mean()",
        "options": [
          "groupby",
          "pivot",
          "merge",
          "sort"
        ],
        "answer": 0,
        "explain": "【知识点】groupby 分组聚合\n【详解】groupby(\"班级\") 先按班级分组，再对每组 [\"分数\"].mean() 求平均。口诀：分组 → 聚合 → 合并。\n【延伸】等价于 SPSS 的\"均值比较/拆分文件\"；一次算多个统计量可用 df.groupby(\"班级\")[\"分数\"].agg([\"mean\", \"max\", \"count\"])。"
      },
      {
        "type": "single",
        "tag": "pandas",
        "stem": "按\"学号\"把两张表横向合并成一张宽表（补全函数名）：\nresult = pd.____(df1, df2, on=\"学号\")",
        "options": [
          "merge",
          "concat",
          "append",
          "stack"
        ],
        "answer": 0,
        "explain": "【知识点】表的合并\n【详解】merge 按\"键\"合并（类似 SQL 的 JOIN、SPSS 的\"合并文件→添加变量\"），on 指定连接键；concat 是沿行/列方向直接拼接，不按键匹配。\n【易错】键有重复时会合并出多行，合并前最好确认键唯一。"
      },
      {
        "type": "single",
        "tag": "NumPy",
        "stem": "【找错】下面的代码运行会报错，怎样修改才能正确输出？\nimport numpy as np\na = np.array([1, 2, 3, 4, 5, 6])\nprint(a.reshape(2, 2))",
        "options": [
          "改成 a.reshape(3, 2)",
          "改成 a.reshape(2, 4)",
          "改成 a.reshape(4, 2)",
          "把 print(a.reshape(2, 2)) 改成 print(a + 1)"
        ],
        "answer": 0,
        "explain": "【知识点】reshape 的维度约束\n【详解】reshape 各维乘积必须等于元素总数：2×2=4 ≠ 6，所以报错；3×2=6 ✓ 正确。2×4=8、4×2=8 都不等于 6。\n【延伸】还可以写 a.reshape(2, 3)、a.reshape(6)、a.reshape(-1, 2)（-1 表示该维自动推算）。"
      },
      {
        "type": "single",
        "tag": "pandas",
        "stem": "【找错】运行 df[\"分数\"] 报 KeyError: 分数，df 的创建代码是：\ndf = pd.DataFrame({\"score\": [90, 80, 85]})\n最简单可靠的改法是？",
        "options": [
          "把取数改成 df[\"score\"]",
          "把取数改成 df[分数]",
          "改成 df.keys(\"分数\")",
          "改成 df.列(\"分数\")"
        ],
        "answer": 0,
        "explain": "【知识点】KeyError：键/列名不存在\n【详解】创建时列名是英文 score，取数却用了中文\"分数\"——列名必须与创建时完全一致（区分大小写）。\n【延伸】df.columns 可查看全部列名；想用中文列名可在创建时就写中文，或 df.rename(columns={\"score\": \"分数\"}) 改名。"
      },
      {
        "type": "single",
        "tag": "随机数",
        "stem": "【模拟实验】用 dice = np.random.randint(1, 7, 10000) 模拟掷骰子 1 万次，再运行 (dice == 6).mean()，结果应该最接近？",
        "options": [
          "约 0.167",
          "约 0.25",
          "约 0.5",
          "约 0.833"
        ],
        "answer": 0,
        "explain": "【知识点】用频率估计概率 + 大数定律\n【详解】randint(1, 7) 含头不含尾，生成 1~6 的均匀随机整数；P(掷出 6) = 1/6 ≈ 0.167。(dice == 6).mean() 就是\"6 点出现的频率\"，模拟 1 万次后非常接近理论概率。\n【延伸】每次运行结果略有不同——这正是随机模拟的特点；次数越多越稳定，这就是大数定律。np.random.seed(42) 可固定随机种子让结果可复现。"
      },
      {
        "type": "single",
        "tag": "Seaborn",
        "stem": "用 seaborn 画\"各班级分数分布\"的箱线图（补全函数名）：\nimport seaborn as sns\nsns.____(data=df, x=\"班级\", y=\"分数\")",
        "options": [
          "boxplot",
          "barplot",
          "lineplot",
          "histplot"
        ],
        "answer": 0,
        "explain": "【知识点】seaborn 分类统计图\n【详解】boxplot 箱线图展示中位数、四分位数和离群值，适合\"分类变量 × 数值变量\"的分布比较；barplot 柱高默认是均值并带置信区间。\n【延伸】看分布用 histplot，看趋势用 lineplot。箱线图也是 SPSS【图形→图表构建器】的常见图型。"
      }
    ]
  }
  ]
});
