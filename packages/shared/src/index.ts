export type Vegetable = {
  id: string;
  name: string;
  genitive: string;
  instrumental: string;
  price: number;
  description: string;
  color: string;
};

export type ProductCategory = "овощи" | "фрукты" | "ягоды" | "орехи" | "сухофрукты" | "зелень" | "бобовые";

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  unit: string;
  description: string;
  color: string;
};

export type RecipeIngredient = {
  vegetableId: string;
  amount: number;
};

export type Recipe = {
  id: string;
  name: string;
  description: string;
  image: string;
  category: "суп" | "салат" | "горячее";
  prepTime: number;
  cookTime: number;
  difficulty: "легко" | "средне" | "сложно";
  calories: number;
  tip: string;
  tools: string[];
  ingredients: RecipeIngredient[];
  instructions: string[];
  defaultPortions: number;
};

export const vegetables: Vegetable[] = [
  { id: "kartofel", name: "Картофель", genitive: "картофеля", instrumental: "картофелем", price: 45, description: "Молодой, рассыпчатый, для супов и пюре", color: "#e8d5b7" },
  { id: "morkov", name: "Морковь", genitive: "моркови", instrumental: "морковью", price: 35, description: "Сладкая, сочная, бордовая", color: "#f4a460" },
  { id: "svekla", name: "Свёкла", genitive: "свёклы", instrumental: "свёклой", price: 40, description: "Бордовая, сахарная, для борща и салатов", color: "#8b2252" },
  { id: "luk", name: "Лук репчатый", genitive: "лука", instrumental: "луком", price: 30, description: "Золотистый, острый, для зажарки", color: "#daa520" },
  { id: "kapusta", name: "Капуста", genitive: "капусты", instrumental: "капустой", price: 25, description: "Белокочанная, хрустящая, сочная", color: "#7ccd7c" },
  { id: "chesnok", name: "Чеснок", genitive: "чеснока", instrumental: "чесноком", price: 120, description: "Ядрёный, ароматный, для остроты", color: "#f5f5dc" },
  { id: "pomidory", name: "Помидоры", genitive: "помидоров", instrumental: "помидорами", price: 90, description: "Мясистые, спелые, красные", color: "#dc143c" },
  { id: "ogurcy", name: "Огурцы", genitive: "огурцов", instrumental: "огурцами", price: 70, description: "Хрустящие, зелёные, грунтовые", color: "#228b22" },
  { id: "perec", name: "Перец болгарский", genitive: "перца", instrumental: "перцем", price: 110, description: "Сладкий, мясистый, красный", color: "#ff6347" },
  { id: "kabachki", name: "Кабачки", genitive: "кабачков", instrumental: "кабачками", price: 55, description: "Молодые, тонкокожие, без семян", color: "#66cdaa" },
  { id: "baklazhany", name: "Баклажаны", genitive: "баклажанов", instrumental: "баклажанами", price: 80, description: "Фиолетовые, упругие, без горечи", color: "#6b3fa0" },
  { id: "tykva", name: "Тыква", genitive: "тыквы", instrumental: "тыквой", price: 35, description: "Сладкая, оранжевая, мускатная", color: "#ff8c00" },
];

export const productCategories: { id: ProductCategory; label: string }[] = [
  { id: "овощи", label: "Овощи" },
  { id: "фрукты", label: "Фрукты" },
  { id: "ягоды", label: "Ягоды" },
  { id: "орехи", label: "Орехи" },
  { id: "сухофрукты", label: "Сухофрукты" },
  { id: "зелень", label: "Зелень" },
  { id: "бобовые", label: "Бобовые и крупы" },
];

export const products: Product[] = [
  { id: "prod_kartofel", name: "Картофель", category: "овощи", price: 45, unit: "кг", description: "Молодой, рассыпчатый", color: "#e8d5b7" },
  { id: "prod_morkov", name: "Морковь", category: "овощи", price: 35, unit: "кг", description: "Сладкая, сочная", color: "#f4a460" },
  { id: "prod_svekla", name: "Свёкла", category: "овощи", price: 40, unit: "кг", description: "Бордовая, сахарная", color: "#8b2252" },
  { id: "prod_luk", name: "Лук репчатый", category: "овощи", price: 30, unit: "кг", description: "Золотистый, острый", color: "#daa520" },
  { id: "prod_kapusta", name: "Капуста", category: "овощи", price: 25, unit: "кг", description: "Белокочанная, хрустящая", color: "#7ccd7c" },
  { id: "prod_chesnok", name: "Чеснок", category: "овощи", price: 120, unit: "кг", description: "Ядрёный, ароматный", color: "#f5f5dc" },
  { id: "prod_pomidory", name: "Помидоры", category: "овощи", price: 90, unit: "кг", description: "Мясистые, спелые", color: "#dc143c" },
  { id: "prod_ogurcy", name: "Огурцы", category: "овощи", price: 70, unit: "кг", description: "Хрустящие, грунтовые", color: "#228b22" },
  { id: "prod_perec", name: "Перец болгарский", category: "овощи", price: 110, unit: "кг", description: "Сладкий, мясистый", color: "#ff6347" },
  { id: "prod_kabachki", name: "Кабачки", category: "овощи", price: 55, unit: "кг", description: "Молодые, тонкокожие", color: "#66cdaa" },
  { id: "prod_baklazhany", name: "Баклажаны", category: "овощи", price: 80, unit: "кг", description: "Фиолетовые, упругие", color: "#6b3fa0" },
  { id: "prod_tykva", name: "Тыква", category: "овощи", price: 35, unit: "кг", description: "Сладкая, мускатная", color: "#ff8c00" },
  { id: "prod_yabloko", name: "Яблоки", category: "фрукты", price: 90, unit: "кг", description: "Сочные, сладкие, красные", color: "#e83030" },
  { id: "prod_grusha", name: "Груши", category: "фрукты", price: 120, unit: "кг", description: "Медовые, тающие во рту", color: "#c8a84e" },
  { id: "prod_banan", name: "Бананы", category: "фрукты", price: 85, unit: "кг", description: "Спелые, сладкие", color: "#f5d742" },
  { id: "prod_apelsin", name: "Апельсины", category: "фрукты", price: 100, unit: "кг", description: "Сочные, солнечные", color: "#ff8c00" },
  { id: "prod_limon", name: "Лимоны", category: "фрукты", price: 150, unit: "кг", description: "Кислые, ароматные", color: "#fff44f" },
  { id: "prod_vinograd", name: "Виноград", category: "фрукты", price: 180, unit: "кг", description: "Сладкий, без косточек", color: "#8b008b" },
  { id: "prod_granat", name: "Гранат", category: "фрукты", price: 200, unit: "шт", description: "Сочный, кисло-сладкий", color: "#b22222" },
  { id: "prod_avokado", name: "Авокадо", category: "фрукты", price: 250, unit: "шт", description: "Маслянистый, спелый", color: "#2e8b57" },
  { id: "prod_mango", name: "Манго", category: "фрукты", price: 300, unit: "шт", description: "Сладкий, тропический", color: "#ffa500" },
  { id: "prod_kivi", name: "Киви", category: "фрукты", price: 160, unit: "кг", description: "Кисло-сладкий, зелёный", color: "#6b8e23" },
  { id: "prod_klubnika", name: "Клубника", category: "ягоды", price: 350, unit: "кг", description: "Сладкая, ароматная", color: "#dc143c" },
  { id: "prod_malina", name: "Малина", category: "ягоды", price: 450, unit: "кг", description: "Нежная, душистая", color: "#c41e3a" },
  { id: "prod_chernika", name: "Черника", category: "ягоды", price: 500, unit: "кг", description: "Полезная, лесная", color: "#191970" },
  { id: "prod_klyukva", name: "Клюква", category: "ягоды", price: 300, unit: "кг", description: "Кислая, бодрящая", color: "#8b0000" },
  { id: "prod_smorodina", name: "Смородина чёрная", category: "ягоды", price: 280, unit: "кг", description: "Терпкая, ароматная", color: "#2f1b41" },
  { id: "prod_greckiy", name: "Грецкий орех", category: "орехи", price: 600, unit: "кг", description: "Крупный, очищенный", color: "#8b6914" },
  { id: "prod_mindal", name: "Миндаль", category: "орехи", price: 800, unit: "кг", description: "Отборный, сырой", color: "#cd853f" },
  { id: "prod_keshyu", name: "Кешью", category: "орехи", price: 900, unit: "кг", description: "Крупный, жареный", color: "#deb887" },
  { id: "prod_funduk", name: "Фундук", category: "орехи", price: 700, unit: "кг", description: "Каленый, очищенный", color: "#a0522d" },
  { id: "prod_kedr", name: "Кедровый орех", category: "орехи", price: 2500, unit: "кг", description: "Сибирский, отборный", color: "#d2b48c" },
  { id: "prod_fistashki", name: "Фисташки", category: "орехи", price: 1100, unit: "кг", description: "Зелёные, солёные", color: "#90ee90" },
  { id: "prod_arahis", name: "Арахис", category: "орехи", price: 350, unit: "кг", description: "Жареный, солёный", color: "#d2691e" },
  { id: "prod_kuraga", name: "Курага", category: "сухофрукты", price: 500, unit: "кг", description: "Солнечная, сладкая", color: "#ff8c00" },
  { id: "prod_chernosliv", name: "Чернослив", category: "сухофрукты", price: 400, unit: "кг", description: "Мягкий, без косточек", color: "#2f1b41" },
  { id: "prod_izum", name: "Изюм", category: "сухофрукты", price: 350, unit: "кг", description: "Солнечный, сладкий", color: "#8b6914" },
  { id: "prod_finiki", name: "Финики", category: "сухофрукты", price: 450, unit: "кг", description: "Медовые, без косточек", color: "#8b4513" },
  { id: "prod_inzhir", name: "Инжир сушёный", category: "сухофрукты", price: 600, unit: "кг", description: "Сладкий, полезный", color: "#a0522d" },
  { id: "prod_klyukva_sush", name: "Клюква сушёная", category: "сухофрукты", price: 550, unit: "кг", description: "Кисло-сладкая, для компота", color: "#b22222" },
  { id: "prod_ukrop", name: "Укроп", category: "зелень", price: 30, unit: "пучок", description: "Свежий, ароматный", color: "#228b22" },
  { id: "prod_petrushka", name: "Петрушка", category: "зелень", price: 30, unit: "пучок", description: "Свежая, листовая", color: "#2e8b57" },
  { id: "prod_kinza", name: "Кинза", category: "зелень", price: 40, unit: "пучок", description: "Пряная, ароматная", color: "#3cb371" },
  { id: "prod_bazilik", name: "Базилик", category: "зелень", price: 50, unit: "пучок", description: "Фиолетовый, душистый", color: "#6b3fa0" },
  { id: "prod_luk_zeleniy", name: "Зелёный лук", category: "зелень", price: 25, unit: "пучок", description: "Свежий, перьевой", color: "#7ccd7c" },
  { id: "prod_salat", name: "Салат айсберг", category: "зелень", price: 80, unit: "шт", description: "Хрустящий, сочный", color: "#90ee90" },
  { id: "prod_rukola", name: "Руккола", category: "зелень", price: 60, unit: "пучок", description: "Ореховая, пряная", color: "#66cdaa" },
  { id: "prod_fasol", name: "Фасоль красная", category: "бобовые", price: 150, unit: "кг", description: "Отборная, крупная", color: "#8b2252" },
  { id: "prod_chechevitsa", name: "Чечевица", category: "бобовые", price: 120, unit: "кг", description: "Зелёная, французская", color: "#8fbc8f" },
  { id: "prod_nut", name: "Нут", category: "бобовые", price: 140, unit: "кг", description: "Золотистый, турецкий", color: "#daa520" },
  { id: "prod_grechka", name: "Гречка", category: "бобовые", price: 80, unit: "кг", description: "Ядрица, отборная", color: "#8b4513" },
  { id: "prod_ris", name: "Рис", category: "бобовые", price: 100, unit: "кг", description: "Круглозёрный", color: "#f5f5dc" },
];

const _handcraftedRecipes: Recipe[] = [
  {
    id: "borshch",
    name: "Борщ",
    description: "Наваристый красный борщ с мясом и сметаной",
    image: "linear-gradient(135deg, #5c1a3a, #8b2252, #dc143c)",
    category: "суп",
    prepTime: 20,
    cookTime: 60,
    difficulty: "средне",
    calories: 250,
    tip: "Чтобы борщ был насыщенного цвета, добавьте свёклу в самом конце и дайте настояться 20 минут под крышкой.",
    tools: ["Кастрюля 3л", "Нож", "Разделочная доска", "Сковорода", "Тёрка"],
    defaultPortions: 4,
    ingredients: [
      { vegetableId: "svekla", amount: 150 },
      { vegetableId: "kartofel", amount: 200 },
      { vegetableId: "morkov", amount: 80 },
      { vegetableId: "luk", amount: 60 },
      { vegetableId: "kapusta", amount: 150 },
      { vegetableId: "chesnok", amount: 10 },
      { vegetableId: "pomidory", amount: 100 },
    ],
    instructions: [
      "Сварить мясной бульон (1.5л воды на 4 порции)",
      "Нарезать свёклу соломкой, тушить 15 мин с уксусом и томатной пастой",
      "Нарезать картофель кубиками, добавить в бульон",
      "Нашинковать капусту, добавить через 10 мин после картофеля",
      "Сделать зажарку: лук, морковь, помидоры",
      "Добавить зажарку и свёклу в кастрюлю",
      "За 5 мин до готовности добавить измельчённый чеснок",
      "Дать настояться 20 мин под крышкой",
    ],
  },
  {
    id: "ragu",
    name: "Овощное рагу",
    description: "Тушёные овощи с ароматными травами",
    image: "linear-gradient(135deg, #8b4513, #d2691e, #f4a460)",
    category: "горячее",
    prepTime: 15,
    cookTime: 35,
    difficulty: "легко",
    calories: 180,
    tip: "Баклажаны перед готовкой посыпьте солью и оставьте на 15 минут — уйдёт горечь.",
    tools: ["Кастрюля или глубокая сковорода", "Нож", "Разделочная доска"],
    defaultPortions: 4,
    ingredients: [
      { vegetableId: "kartofel", amount: 200 },
      { vegetableId: "morkov", amount: 80 },
      { vegetableId: "luk", amount: 60 },
      { vegetableId: "kabachki", amount: 150 },
      { vegetableId: "baklazhany", amount: 100 },
      { vegetableId: "perec", amount: 80 },
      { vegetableId: "pomidory", amount: 100 },
    ],
    instructions: [
      "Нарезать баклажаны кубиками, посыпать солью, оставить на 15 мин",
      "Нарезать картофель, кабачки, перец кубиками",
      "Обжарить лук и морковь до золотистого цвета",
      "Добавить картофель, обжаривать 5 мин",
      "Добавить кабачки, баклажаны, перец, тушить 15 мин",
      "Добавить помидоры, тушить ещё 10 мин",
      "Посолить, поперчить, добавить зелень",
    ],
  },
  {
    id: "sup",
    name: "Суп овощной",
    description: "Лёгкий прозрачный суп для всей семьи",
    image: "linear-gradient(135deg, #b8860b, #daa520, #fff8dc)",
    category: "суп",
    prepTime: 10,
    cookTime: 30,
    difficulty: "легко",
    calories: 130,
    tip: "Для прозрачного бульона закладывайте овощи в уже кипящую воду.",
    tools: ["Кастрюля 3л", "Нож", "Разделочная доска", "Сковорода"],
    defaultPortions: 4,
    ingredients: [
      { vegetableId: "kartofel", amount: 200 },
      { vegetableId: "morkov", amount: 70 },
      { vegetableId: "luk", amount: 50 },
      { vegetableId: "kapusta", amount: 100 },
      { vegetableId: "perec", amount: 50 },
      { vegetableId: "pomidory", amount: 80 },
    ],
    instructions: [
      "Вскипятить 2л воды",
      "Нарезать картофель кубиками, добавить в кипящую воду",
      "Нашинковать капусту, добавить через 5 мин",
      "Сделать зажарку: лук, морковь, перец",
      "Добавить зажарку и помидоры в суп",
      "Варить до готовности картофеля, посолить",
      "Подавать с зеленью и сметаной",
    ],
  },
  {
    id: "salat",
    name: "Греческий салат",
    description: "Свежий салат с фетой и оливками",
    image: "linear-gradient(135deg, #2e8b57, #3cb371, #90ee90)",
    category: "салат",
    prepTime: 15,
    cookTime: 0,
    difficulty: "легко",
    calories: 230,
    tip: "Фету лучше добавлять перед самой подачей, чтобы она осталась плотной и не размякла.",
    tools: ["Нож", "Разделочная доска", "Салатник"],
    defaultPortions: 2,
    ingredients: [
      { vegetableId: "pomidory", amount: 150 },
      { vegetableId: "ogurcy", amount: 100 },
      { vegetableId: "perec", amount: 80 },
      { vegetableId: "luk", amount: 40 },
    ],
    instructions: [
      "Нарезать помидоры крупными дольками",
      "Нарезать огурцы полукружьями",
      "Нарезать перец соломкой",
      "Нарезать лук тонкими кольцами",
      "Добавить маслины, фету, заправить оливковым маслом",
      "Посолить, поперчить, посыпать орегано",
    ],
  },
  {
    id: "sup-tykva",
    name: "Тыквенный суп-пюре",
    description: "Нежный крем-суп с кокосовым молоком",
    image: "linear-gradient(135deg, #cc5500, #ff8c00, #ffa07a)",
    category: "суп",
    prepTime: 10,
    cookTime: 30,
    difficulty: "легко",
    calories: 200,
    tip: "Для более кремовой текстуры добавьте немного кокосового молока или сливок.",
    tools: ["Кастрюля 2л", "Нож", "Блендер"],
    defaultPortions: 4,
    ingredients: [
      { vegetableId: "tykva", amount: 300 },
      { vegetableId: "morkov", amount: 80 },
      { vegetableId: "luk", amount: 50 },
      { vegetableId: "chesnok", amount: 10 },
    ],
    instructions: [
      "Нарезать тыкву и морковь кубиками",
      "Обжарить лук и чеснок до прозрачности",
      "Добавить тыкву и морковь, залить водой (1л)",
      "Варить 25 мин до мягкости",
      "Измельчить блендером в пюре",
      "Добавить кокосовое молоко, посолить, прогреть",
      "Подавать с тыквенными семечками",
    ],
  },
  {
    id: "zapek",
    name: "Запечённые овощи",
    description: "Ароматные овощи из духовки с чесноком и розмарином",
    image: "linear-gradient(135deg, #b22222, #dc143c, #ff6347)",
    category: "горячее",
    prepTime: 15,
    cookTime: 35,
    difficulty: "легко",
    calories: 170,
    tip: "Раскладывайте овощи свободно, не внахлёст — они запекутся равномерно и подрумянятся.",
    tools: ["Противень", "Нож", "Разделочная доска", "Пергамент для выпечки"],
    defaultPortions: 4,
    ingredients: [
      { vegetableId: "kabachki", amount: 200 },
      { vegetableId: "baklazhany", amount: 150 },
      { vegetableId: "perec", amount: 100 },
      { vegetableId: "pomidory", amount: 100 },
      { vegetableId: "chesnok", amount: 15 },
    ],
    instructions: [
      "Разогреть духовку до 200°C",
      "Нарезать кабачки, баклажаны, перец крупными кусками",
      "Помидоры разрезать пополам",
      "Выложить овощи на противень, полить маслом",
      "Добавить чеснок, розмарин, соль, перец",
      "Запекать 30-40 мин до румяной корочки",
      "Подавать горячими или тёплыми",
    ],
  },
];

const recipeStyles = [
  {
    patterns: ["Суп из {g} и {g2}", "Лёгкий суп с {i} и {i2}"],
    cat: "суп" as const,
    prep: 10, cook: 30, diff: "легко" as const,
    cal: 140,
    ins: ["Нарежьте {a} кубиками", "Нарежьте {a2} соломкой", "Вскипятите 1.5л воды, добавьте овощи", "Варите 25 мин до готовности", "Посолите, поперчите", "Подавайте горячим с зеленью"],
    tools: ["Кастрюля 3л", "Нож", "Разделочная доска"],
    amounts: [200, 100],
  },
  {
    patterns: ["Салат из {g} и {g2}", "Свежий салат с {i} и {i2}"],
    cat: "салат" as const,
    prep: 15, cook: 0, diff: "легко" as const,
    cal: 90,
    ins: ["Нарежьте {a} тонкой соломкой", "Нарежьте {a2} кубиками", "Смешайте в салатнике", "Заправьте оливковым маслом", "Посолите, добавьте зелень"],
    tools: ["Нож", "Разделочная доска", "Салатник"],
    amounts: [150, 120],
  },
  {
    patterns: ["{V} тушёный(ая) с {i2}", "{V} с {i2} в томатном соусе"],
    cat: "горячее" as const,
    prep: 15, cook: 35, diff: "легко" as const,
    cal: 160,
    ins: ["Нарежьте {a} крупными кусками", "Нарежьте {a2} кубиками", "Обжарьте лук до золотистого", "Добавьте овощи, тушите 25 мин", "Добавьте томатную пасту", "Подавайте с зеленью"],
    tools: ["Сковорода глубокая", "Нож", "Разделочная доска"],
    amounts: [250, 120],
  },
  {
    patterns: ["Запеканка из {g} и {g2}", "{V} и {v2} запечённые под сыром"],
    cat: "горячее" as const,
    prep: 15, cook: 35, diff: "средне" as const,
    cal: 190,
    ins: ["Нарежьте {a} кружочками", "Нарежьте {a2} кубиками", "Выложите слоями в форму", "Посыпьте тёртым сыром", "Запекайте 30 мин при 180°C", "Подавайте горячей"],
    tools: ["Форма для запекания", "Нож", "Разделочная доска", "Тёрка"],
    amounts: [250, 150],
  },
  {
    patterns: ["Крем-суп из {g}", "Суп-пюре из {g} с {i2}"],
    cat: "суп" as const,
    prep: 10, cook: 25, diff: "легко" as const,
    cal: 150,
    ins: ["Нарежьте {a} кубиками", "Обжарьте лук", "Заложите овощи в кастрюлю, залейте водой", "Варите 20 мин", "Измельчите блендером в пюре", "Добавьте соль, перец, сливки"],
    tools: ["Кастрюля 2л", "Нож", "Блендер"],
    amounts: [350, 80],
  },
  {
    patterns: ["Рагу овощное с {i} и {i2}", "{V} и {v2} в сметанном соусе"],
    cat: "горячее" as const,
    prep: 15, cook: 35, diff: "легко" as const,
    cal: 170,
    ins: ["Нарежьте {a} кубиками", "Нарежьте {a2} кусочками", "Обжарьте лук и морковь", "Добавьте остальные овощи", "Залейте сметанным соусом", "Тушите 20 мин под крышкой"],
    tools: ["Кастрюля", "Нож", "Разделочная доска", "Сковорода"],
    amounts: [200, 150],
  },
  {
    patterns: ["{V} жареный(ая) с {i2}", "{V} с {i2} на сковороде"],
    cat: "горячее" as const,
    prep: 10, cook: 20, diff: "легко" as const,
    cal: 150,
    ins: ["Нарежьте {a} ломтиками", "Нарежьте {a2} соломкой", "Разогрейте сковороду с маслом", "Обжаривайте 15-20 мин до румяной корочки", "Посолите, добавьте специи"],
    tools: ["Сковорода", "Нож", "Лопатка"],
    amounts: [250, 100],
  },
  {
    patterns: ["Фаршированный(ая) {V} с {i2}", "{V}, фаршированный(ая) {i2}"],
    cat: "горячее" as const,
    prep: 20, cook: 40, diff: "средне" as const,
    cal: 200,
    ins: ["Подготовьте {a} — срежьте верхушку", "Извлеките мякоть", "Нарежьте {a2} мелким кубиком", "Смешайте с мякотью, посолите", "Нафаршируйте {a} начинкой", "Запекайте 30 мин при 180°C"],
    tools: ["Форма для запекания", "Нож", "Разделочная доска"],
    amounts: [300, 150],
  },
  {
    patterns: ["Соте из {g} и {g2}", "Быстрое соте с {i} и {i2}"],
    cat: "горячее" as const,
    prep: 10, cook: 20, diff: "легко" as const,
    cal: 130,
    ins: ["Нарежьте {a} и {a2} крупными кусками", "Разогрейте масло в сковороде", "Обжаривайте на сильном огне 10 мин", "Добавьте соль и перец", "Подавайте сразу"],
    tools: ["Сковорода", "Нож", "Разделочная доска"],
    amounts: [200, 150],
  },
  {
    patterns: ["{V} по-домашнему с {i2}", "Домашний {V} с {i2}"],
    cat: "горячее" as const,
    prep: 15, cook: 30, diff: "легко" as const,
    cal: 180,
    ins: ["Нарежьте {a} кусочками", "Обжарьте до золотистой корочки", "Нарежьте {a2} и добавьте к {a}", "Тушите под крышкой 20 мин", "Подавайте со сметаной"],
    tools: ["Сковорода", "Нож", "Разделочная доска"],
    amounts: [250, 100],
  },
  {
    patterns: ["Суп-лапша с {i} и {i2}", "Овощной суп с {i} и {i2}"],
    cat: "суп" as const,
    prep: 10, cook: 25, diff: "легко" as const,
    cal: 150,
    ins: ["Нарежьте {a} и {a2} кубиками", "Вскипятите 1.5л воды", "Добавьте овощи в кипящую воду", "Добавьте лапшу", "Варите 15 мин", "Посолите, добавьте зелень"],
    tools: ["Кастрюля 3л", "Нож", "Разделочная доска"],
    amounts: [150, 120],
  },
  {
    patterns: ["Пюре из {g} с {i2}", "Нежное пюре из {g} и {g2}"],
    cat: "горячее" as const,
    prep: 10, cook: 25, diff: "легко" as const,
    cal: 140,
    ins: ["Нарежьте {a} кусочками", "Отварите до мягкости 20 мин", "Слейте воду, добавьте масло", "Измельчите в пюре", "Добавьте {a2} для аромата", "Подавайте тёплым"],
    tools: ["Кастрюля", "Толкушка", "Нож"],
    amounts: [300, 50],
  },
  {
    patterns: ["{V} и {v2} на гриле", "Гриль из {g} и {g2}"],
    cat: "горячее" as const,
    prep: 10, cook: 20, diff: "легко" as const,
    cal: 120,
    ins: ["Нарежьте {a} и {a2} крупными ломтиками", "Сбрызните оливковым маслом", "Посолите, поперчите", "Обжаривайте на гриле 5-7 мин с каждой стороны", "Подавайте с соусом"],
    tools: ["Гриль-сковорода", "Нож", "Щипцы"],
    amounts: [200, 150],
  },
  {
    patterns: ["{V} с {i2} в духовке", "Запечённый(ая) {V} с {i2}"],
    cat: "горячее" as const,
    prep: 10, cook: 35, diff: "легко" as const,
    cal: 160,
    ins: ["Нарежьте {a} крупно", "Нарежьте {a2} дольками", "Выложите на противень", "Полейте маслом, посолите", "Запекайте 30 мин при 200°C"],
    tools: ["Противень", "Нож", "Пергамент"],
    amounts: [300, 150],
  },
  {
    patterns: ["Суп пикантный с {i} и {i2}", "Острый суп из {g} и {g2}"],
    cat: "суп" as const,
    prep: 10, cook: 30, diff: "средне" as const,
    cal: 160,
    ins: ["Нарежьте {a} и {a2} кубиками", "Обжарьте лук с чесноком", "Добавьте овощи в бульон", "Варите 25 мин", "Добавьте перец чили", "Подавайте со сметаной"],
    tools: ["Кастрюля 3л", "Нож", "Сковорода"],
    amounts: [180, 130],
  },
  {
    patterns: ["Витаминный салат с {i} и {i2}", "Салат-микс из {g} и {g2}"],
    cat: "салат" as const,
    prep: 10, cook: 0, diff: "легко" as const,
    cal: 80,
    ins: ["Нарежьте {a} тонкими полосками", "Нарежьте {a2} кубиками", "Смешайте в миске", "Заправьте лимонным соком и маслом", "Посолите по вкусу"],
    tools: ["Салатник", "Нож", "Разделочная доска"],
    amounts: [120, 100],
  },
  {
    patterns: ["Овощной рулет с {i} и {i2}", "{V} с {i2} на пару"],
    cat: "горячее" as const,
    prep: 20, cook: 30, diff: "средне" as const,
    cal: 140,
    ins: ["Нарежьте {a} тонкими пластинами", "Нарежьте {a2} соломкой", "Заверните начинку в {a}", "Готовьте на пару 25 мин", "Подавайте с соусом"],
    tools: ["Пароварка", "Нож", "Разделочная доска"],
    amounts: [200, 150],
  },
  {
    patterns: ["Аппетитный {V} с {i2}", "{V} с {i2} в румяной корочке"],
    cat: "горячее" as const,
    prep: 15, cook: 25, diff: "легко" as const,
    cal: 180,
    ins: ["Нарежьте {a} брусочками", "Обваляйте в муке", "Обжарьте до румяной корочки", "Добавьте {a2} кубиками", "Тушите 15 мин"],
    tools: ["Сковорода", "Нож", "Разделочная доска"],
    amounts: [250, 120],
  },
  {
    patterns: ["Лёгкий суп с {i} и {i2}", "Прозрачный суп из {g} и {g2}"],
    cat: "суп" as const,
    prep: 10, cook: 20, diff: "легко" as const,
    cal: 100,
    ins: ["Нарежьте {a} и {a2} тонко", "Вскипятите 1.2л воды", "Добавьте овощи в кипяток", "Варите 15-20 мин", "Посолите, добавьте зелень"],
    tools: ["Кастрюля 2л", "Нож", "Разделочная доска"],
    amounts: [150, 100],
  },
  {
    patterns: ["Тёплый салат с {i} и {i2}", "Салат с {i} и {i2} по-деревенски"],
    cat: "салат" as const,
    prep: 15, cook: 15, diff: "легко" as const,
    cal: 120,
    ins: ["Нарежьте {a} и обжарьте 5 мин", "Нарежьте {a2} кубиками", "Смешайте с обжаренными овощами", "Заправьте маслом с уксусом", "Подавайте тёплым"],
    tools: ["Сковорода", "Нож", "Салатник"],
    amounts: [180, 120],
  },
  {
    patterns: ["{V} с {i2} по-итальянски", "{V} по-флорентийски с {i2}"],
    cat: "горячее" as const,
    prep: 15, cook: 30, diff: "средне" as const,
    cal: 190,
    ins: ["Нарежьте {a} кружками", "Нарежьте {a2} кубиками", "Обжарьте с чесноком", "Добавьте томатный соус и травы", "Тушите 20 мин", "Подавайте с пармезаном"],
    tools: ["Сковорода", "Нож", "Разделочная доска"],
    amounts: [250, 150],
  },
  {
    patterns: ["Запеканка из {g} с {i2}", "Слоёная запеканка с {i} и {i2}"],
    cat: "горячее" as const,
    prep: 15, cook: 30, diff: "средне" as const,
    cal: 190,
    ins: ["Нарежьте {a} кружочками", "Нарежьте {a2} слоями", "Выложите в форму слоями", "Залейте соусом", "Запекайте 25 мин при 180°C"],
    tools: ["Форма для запекания", "Нож", "Разделочная доска"],
    amounts: [250, 150],
  },
  {
    patterns: ["Суп с фрикадельками из {g} и {g2}", "Сытный суп с {i} и {i2}"],
    cat: "суп" as const,
    prep: 15, cook: 35, diff: "средне" as const,
    cal: 180,
    ins: ["Нарежьте {a} и {a2} кубиками", "Доведите бульон до кипения", "Добавьте овощи и фрикадельки", "Варите 25 мин", "Посолите, добавьте зелень"],
    tools: ["Кастрюля 3л", "Нож", "Разделочная доска"],
    amounts: [180, 120],
  },
  {
    patterns: ["Смузи с {i} и {i2}", "Свежий напиток из {g} и {g2}"],
    cat: "салат" as const,
    prep: 5, cook: 0, diff: "легко" as const,
    cal: 70,
    ins: ["Нарежьте {a} и {a2} кусочками", "Сложите в блендер", "Добавьте воды или кефира", "Взбейте до однородности", "Разлейте по стаканам"],
    tools: ["Блендер", "Нож", "Стакан"],
    amounts: [100, 80],
  },
  {
    patterns: ["Котлеты из {g} и {g2}", "Овощные котлеты с {i} и {i2}"],
    cat: "горячее" as const,
    prep: 20, cook: 25, diff: "средне" as const,
    cal: 160,
    ins: ["Натрите {a} и {a2} на тёрке", "Отожмите лишнюю жидкость", "Добавьте яйцо и муку", "Сформируйте котлеты", "Обжарьте до золотистой корочки"],
    tools: ["Сковорода", "Тёрка", "Нож", "Миска"],
    amounts: [200, 150],
  },
  {
    patterns: ["Оладьи из {g} с {i2}", "Овощные оладьи с {i} и {i2}"],
    cat: "горячее" as const,
    prep: 15, cook: 20, diff: "легко" as const,
    cal: 140,
    ins: ["Натрите {a} на тёрке", "Нарежьте {a2} мелко", "Смешайте с мукой и яйцом", "Жарьте как оладьи 3-4 мин с каждой стороны", "Подавайте со сметаной"],
    tools: ["Сковорода", "Тёрка", "Миска", "Лопатка"],
    amounts: [200, 100],
  },
  {
    patterns: ["{V} в кляре с {i2}", "Хрустящий {V} с {i2} в кляре"],
    cat: "горячее" as const,
    prep: 15, cook: 20, diff: "средне" as const,
    cal: 200,
    ins: ["Нарежьте {a} кружочками", "Приготовьте кляр из муки, яйца и воды", "Нарежьте {a2} соломкой", "Обмакните {a} в кляр", "Жарьте во фритюре до золота"],
    tools: ["Сковорода глубокая", "Нож", "Миска", "Венчик"],
    amounts: [200, 80],
  },
  {
    patterns: ["Икра из {g} и {g2}", "Овощная икра с {i} и {i2}"],
    cat: "салат" as const,
    prep: 20, cook: 40, diff: "средне" as const,
    cal: 120,
    ins: ["Нарежьте {a} и {a2} мелким кубиком", "Тушите в казане 30 мин", "Добавьте томатную пасту", "Посолите, поперчите", "Охладите, подавайте как закуску"],
    tools: ["Казан или кастрюля", "Нож", "Разделочная доска"],
    amounts: [250, 200],
  },
  {
    patterns: ["{V} тушёный(ая) в горшочке с {i2}", "Горшочек с {i} и {i2}"],
    cat: "горячее" as const,
    prep: 15, cook: 50, diff: "средне" as const,
    cal: 210,
    ins: ["Нарежьте {a} крупными кусками", "Нарежьте {a2} кубиками", "Выложите в глиняный горшочек", "Добавьте масло и специи", "Запекайте 45 мин при 170°C"],
    tools: ["Глиняный горшочек", "Нож", "Разделочная доска"],
    amounts: [250, 150],
  },
  {
    patterns: ["Холодник из {g} с {i2}", "Холодный суп с {i} и {i2}"],
    cat: "суп" as const,
    prep: 10, cook: 0, diff: "легко" as const,
    cal: 80,
    ins: ["Нарежьте {a} кубиками", "Нарежьте {a2} тонко", "Залейте кефиром или квасом", "Добавьте соль и зелень", "Подавайте холодным со сметаной"],
    tools: ["Кастрюля", "Нож", "Разделочная доска"],
    amounts: [150, 100],
  },
  {
    patterns: ["Похлёбка из {g} и {g2}", "Густой суп с {i} и {i2} по-деревенски"],
    cat: "суп" as const,
    prep: 10, cook: 30, diff: "легко" as const,
    cal: 140,
    ins: ["Нарежьте {a} и {a2} кусочками", "Вскипятите 1.3л подсоленной воды", "Добавьте овощи в кастрюлю", "Варите 25 мин на среднем огне", "Добавьте зелень перед подачей"],
    tools: ["Кастрюля 2л", "Нож", "Половник"],
    amounts: [180, 120],
  },
];

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function buildName(veg: Vegetable, veg2: Vegetable, pattern: string): string {
  const g = veg.genitive;
  const g2 = veg2.genitive;
  const i = veg.instrumental;
  const i2 = veg2.instrumental;
  const V = veg.name;
  const v2 = veg2.name;
  const a = veg.genitive;
  const a2 = veg2.genitive;
  let name = pattern
    .replace("{g}", g).replace("{g2}", g2)
    .replace("{i}", i).replace("{i2}", i2)
    .replace("{V}", V).replace("{v2}", v2.toLowerCase())
    .replace("{a}", a).replace("{a2}", a2)
    .replace(/\s+/g, " ").trim();
  name = name.replace(/\(ая\)/g, "ая").replace(/\(ый\)/g, "ый").replace(/\(ой\)/g, "ой");
  return name;
}

function buildInstructions(veg: Vegetable, veg2: Vegetable, template: string[]): string[] {
  return template.map(s => {
    const a = veg.genitive;
    const a2 = veg2.genitive;
    return s.replace("{a}", a).replace("{a2}", a2);
  });
}

function generateRecipes(): Recipe[] {
  const extra: Recipe[] = [];
  let idx = 0;

  for (const style of recipeStyles) {
    for (let i = 0; i < vegetables.length; i++) {
      for (let j = i + 1; j < vegetables.length; j++) {
        const v1 = vegetables[i];
        const v2 = vegetables[j];
        const pattern = style.patterns[idx % style.patterns.length];
        const name = buildName(v1, v2, pattern);
        const amount1 = style.amounts[0] + (idx % 50);
        const amount2 = style.amounts[1] + ((idx * 3) % 40);
        const totalCal = Math.round((style.cal / (style.amounts[0] + style.amounts[1])) * (amount1 + amount2));
        const tipIdx = idx % 5;
        const tips = [
          `Для этого блюда выбирайте спелые и свежие овощи.`,
          `Перед приготовлением промойте овощи в холодной воде.`,
          `Можно добавить любимые специи по вкусу.`,
          `Подавайте блюдо сразу после приготовления.`,
          `Для более насыщенного вкуса добавьте сливочное масло.`,
        ];

        extra.push({
          id: `recipe_gen_${idx}`,
          name,
          description: `Вкусное и полезное блюдо из ${v1.genitive} и ${v2.genitive}.`,
          image: `linear-gradient(135deg, ${v1.color}, ${v2.color}, #2d6a4f)`,
          category: style.cat,
          prepTime: style.prep + (idx % 10),
          cookTime: style.cook + (idx % 5),
          difficulty: style.diff,
          calories: totalCal,
          tip: tips[tipIdx],
          tools: [...style.tools],
          defaultPortions: 4,
          ingredients: [
            { vegetableId: v1.id, amount: amount1 },
            { vegetableId: v2.id, amount: amount2 },
          ],
          instructions: buildInstructions(v1, v2, style.ins),
        });

        idx++;
        if (idx >= 2000) break;
      }
      if (idx >= 2000) break;
    }
    if (idx >= 2000) break;
  }

  return extra;
}

export const extraRecipes = generateRecipes();
export const recipes: Recipe[] = [..._handcraftedRecipes, ...extraRecipes];

export function getVegetableRecipes(vegetableId: string): Recipe[] {
  return recipes.filter((recipe) =>
    recipe.ingredients.some((ing) => ing.vegetableId === vegetableId)
  );
}

export function getSimilarRecipes(recipeId: string, count: number = 3): Recipe[] {
  const recipe = recipes.find((r) => r.id === recipeId);
  if (!recipe) return [];

  const vegIds = new Set(recipe.ingredients.map((i) => i.vegetableId));

  const scored = recipes
    .filter((r) => r.id !== recipeId)
    .map((r) => ({
      recipe: r,
      score: r.ingredients.filter((i) => vegIds.has(i.vegetableId)).length,
    }))
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, count).map((s) => s.recipe);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((p) => p.category === category);
}

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getVegetable(id: string): Vegetable | undefined {
  return vegetables.find((v) => v.id === id);
}

export function formatAmount(amount: number): string {
  if (amount >= 1000) return `${(amount / 1000).toFixed(1)} кг`;
  return `${Math.round(amount)} г`;
}

// --- Shawarma Shop Shared Types & Data ---

export type OrderStatus = "pending" | "accepted" | "completed" | "cancelled";

export type MenuOption = {
  id: string;
  name: string;
  type: string;
  priceDelta: number;
  isAvailable: boolean;
};

export type MenuItem = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  imageUrl: string;
  isAvailable: boolean;
  prepTimeMinutes: number;
  sortOrder: number;
  options: MenuOption[];
};

export type MenuResponse = {
  updatedAt: string;
  items: MenuItem[];
};

export type CartItem = {
  menuItemId: string;
  qty: number;
  selectedOptions: string[];
};

export type OrderRequest = {
  idempotencyKey: string;
  customer: {
    name: string;
    phone: string;
  };
  pickup: {
    type: "asap" | "timeslot";
    slotId: string;
  };
  items: CartItem[];
};

export type OrderResponse = {
  orderId: string;
  orderNumber: string;
  status: "accepted";
  total: number;
  currency: "RUB";
  pickup: {
    readyAt: string;
    slotLabel: string;
  };
};

export type Slot = {
  id: string;
  label: string;
  readyAt: string;
  isAvailable: boolean;
  capacityLeft: number;
};

export type SlotsResponse = {
  generatedAt: string;
  asap: {
    readyAt: string;
    etaMinutes: number;
  };
  slots: Slot[];
};

export type AdminOrder = {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  customerName: string;
  customerPhone: string;
  totalAmount: number;
  currency: "RUB";
  pickupSlotAt: string;
  createdAt: string;
  items: {
    menuItemId: string;
    name: string;
    qty: number;
    selectedOptions: string[];
  }[];
};

export const menuItems: MenuItem[] = [
  {
    id: "item_chicken_classic",
    slug: "chicken-classic",
    name: "Классическая шаурма с курицей",
    description: "Сочное куриное бедро, свежие томаты, огурцы, капуста, фирменный соус",
    price: 280,
    currency: "RUB",
    imageUrl: "/images/chicken-classic.svg",
    isAvailable: true,
    prepTimeMinutes: 10,
    sortOrder: 1,
    options: [
      { id: "opt_cheese", name: "Сырный соус", type: "addon", priceDelta: 40, isAvailable: true },
      { id: "opt_spicy", name: "Острый халапеньо", type: "addon", priceDelta: 30, isAvailable: true }
    ]
  },
  {
    id: "item_chicken_big",
    slug: "chicken-big",
    name: "Большая шаурма с курицей",
    description: "Двойная порция сочной курицы, томаты, огурцы, фирменный соус",
    price: 350,
    currency: "RUB",
    imageUrl: "/images/chicken-big.svg",
    isAvailable: true,
    prepTimeMinutes: 12,
    sortOrder: 2,
    options: [
      { id: "opt_cheese", name: "Сырный соус", type: "addon", priceDelta: 40, isAvailable: true },
      { id: "opt_spicy", name: "Острый халапеньо", type: "addon", priceDelta: 30, isAvailable: true }
    ]
  },
  {
    id: "item_beef_spicy",
    slug: "beef-spicy",
    name: "Острая шаурма с говядиной",
    description: "Пряная говядина гриль, халапеньо, томаты, красный лук, острый соус",
    price: 380,
    currency: "RUB",
    imageUrl: "/images/beef-spicy.svg",
    isAvailable: true,
    prepTimeMinutes: 15,
    sortOrder: 3,
    options: [
      { id: "opt_cheese", name: "Сырный соус", type: "addon", priceDelta: 40, isAvailable: true },
      { id: "opt_spicy", name: "Острый халапеньо", type: "addon", priceDelta: 30, isAvailable: true }
    ]
  },
  {
    id: "item_falafel_green",
    slug: "falafel-green",
    name: "Зелёный фалафель",
    description: "Хрустящий фалафель, хумус, листья салата, огурцы, соус тахини",
    price: 260,
    currency: "RUB",
    imageUrl: "/images/falafel-green.svg",
    isAvailable: true,
    prepTimeMinutes: 8,
    sortOrder: 4,
    options: [
      { id: "opt_cheese", name: "Сырный соус", type: "addon", priceDelta: 40, isAvailable: true },
      { id: "opt_spicy", name: "Острый халапеньо", type: "addon", priceDelta: 30, isAvailable: true }
    ]
  },
  {
    id: "item_mix_signature",
    slug: "mix-signature",
    name: "Фирменный микс",
    description: "Микс курицы и говядины, сырный соус, картофель фри, маринованные огурчики",
    price: 410,
    currency: "RUB",
    imageUrl: "/images/mix-signature.svg",
    isAvailable: true,
    prepTimeMinutes: 14,
    sortOrder: 5,
    options: [
      { id: "opt_cheese", name: "Сырный соус", type: "addon", priceDelta: 40, isAvailable: true },
      { id: "opt_spicy", name: "Острый халапеньо", type: "addon", priceDelta: 30, isAvailable: true }
    ]
  },
  {
    id: "item_veggie_hot",
    slug: "veggie-hot",
    name: "Овощная острая",
    description: "Кабачки гриль, перец, томаты, моцарелла, соус песто, халапеньо",
    price: 290,
    currency: "RUB",
    imageUrl: "/images/veggie-hot.svg",
    isAvailable: true,
    prepTimeMinutes: 10,
    sortOrder: 6,
    options: [
      { id: "opt_cheese", name: "Сырный соус", type: "addon", priceDelta: 40, isAvailable: true },
      { id: "opt_spicy", name: "Острый халапеньо", type: "addon", priceDelta: 30, isAvailable: true }
    ]
  }
];

