export interface Recipe {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  calories: number;
  cookTime: string;
  cookTimeEn: string;
  servings: number;
  difficulty: "سهل" | "متوسط" | "صعب";
  difficultyEn: "Easy" | "Medium" | "Hard";
  ingredients: string[];
  ingredientsEn: string[];
  steps: string[];
  stepsEn: string[];
}

export const RECIPE_DB: Recipe[] = [
  {
    id: "1",
    name: "بيض مقلي بالطماطم",
    nameEn: "Scrambled Eggs with Tomatoes",
    description: "طبق سريع وشهي من البيض والطماطم الطازجة، مثالي لفطور غني بالطاقة.",
    descriptionEn: "A quick and tasty dish of eggs and fresh tomatoes, perfect for an energizing breakfast.",
    calories: 220,
    cookTime: "10 دقائق",
    cookTimeEn: "10 mins",
    servings: 2,
    difficulty: "سهل",
    difficultyEn: "Easy",
    ingredients: ["بيض", "طماطم", "بصل", "ملح", "زيت"],
    ingredientsEn: ["eggs", "tomatoes", "onion", "salt", "oil"],
    steps: ["سخن الزيت في المقلاة", "أضف البصل المفروم وقلّبه حتى يذبل", "أضف الطماطم المقطعة واتركها تتسبك", "أضف البيض وقلّب حتى ينضج تماماً"],
    stepsEn: ["Heat oil in the pan", "Add chopped onion and sauté until soft", "Add chopped tomatoes and cook until reduced", "Add eggs and scramble until fully cooked"]
  },
  {
    id: "2",
    name: "شوربة الخضار",
    nameEn: "Vegetable Soup",
    description: "شوربة صحية ودافئة من الخضروات الطازجة، مليئة بالفيتامينات والمعادن.",
    descriptionEn: "A healthy and warming soup made with fresh vegetables, packed with vitamins and minerals.",
    calories: 180,
    cookTime: "30 دقيقة",
    cookTimeEn: "30 mins",
    servings: 4,
    difficulty: "سهل",
    difficultyEn: "Easy",
    ingredients: ["جزر", "بطاطس", "بصل", "طماطم", "ثوم", "ملح", "فلفل أسود", "مرق"],
    ingredientsEn: ["carrots", "potatoes", "onion", "tomatoes", "garlic", "salt", "black pepper", "broth"],
    steps: ["اغلِ الماء أو المرق في وعاء عميق", "أضف جميع الخضار المقطعة إلى مكعبات", "أضف التوابل (ملح، فلفل، ثوم)", "اطبخ لمدة 25 دقيقة على نار متوسطة حتى تنضج الخضار"],
    stepsEn: ["Boil water or broth in a deep pot", "Add all vegetables cut into cubes", "Add spices (salt, pepper, garlic)", "Cook for 25 minutes on medium heat until vegetables are tender"]
  },
  {
    id: "3",
    name: "أرز بالخضار",
    nameEn: "Vegetable Rice",
    description: "أرز مطبوخ مع الخضار المتنوعة، طبق جانبي لذيذ أو وجبة خفيفة.",
    descriptionEn: "Rice cooked with mixed vegetables, a delicious side dish or light meal.",
    calories: 320,
    cookTime: "25 دقيقة",
    cookTimeEn: "25 mins",
    servings: 3,
    difficulty: "سهل",
    difficultyEn: "Easy",
    ingredients: ["أرز", "جزر", "بازلاء", "بصل", "زيت", "ملح"],
    ingredientsEn: ["rice", "carrots", "peas", "onion", "oil", "salt"],
    steps: ["اقلِ البصل في الزيت حتى يصبح ذهبياً", "أضف الخضار المقطعة وقلّب لمدة دقيقتين", "أضف الأرز المغسول والماء الساخن", "غطِّ الوعاء واطبخ على نار هادئة حتى ينضج الأرز"],
    stepsEn: ["Fry onion in oil until golden", "Add chopped vegetables and stir for 2 minutes", "Add washed rice and hot water", "Cover and cook on low heat until rice is done"]
  },
  {
    id: "4",
    name: "عجة البيض",
    nameEn: "Omelette",
    description: "عجة بيض سريعة ومغذية، يمكن تخصيصها بإضافة أي خضار متوفرة لديك.",
    descriptionEn: "A quick and nutritious egg omelette, customizable with any available vegetables.",
    calories: 250,
    cookTime: "8 دقائق",
    cookTimeEn: "8 mins",
    servings: 1,
    difficulty: "سهل",
    difficultyEn: "Easy",
    ingredients: ["بيض", "ملح", "زيت", "جبن", "فلفل أسود"],
    ingredientsEn: ["eggs", "salt", "oil", "cheese", "black pepper"],
    steps: ["اخفق البيض جيداً مع الملح والفلفل", "سخن الزيت في المقلاة غير لاصقة", "صب البيض واتركه يتماسك من الأسفل", "أضف الجبن المبشور وطوِ العجة لنصفين"],
    stepsEn: ["Whisk eggs well with salt and pepper", "Heat oil in a non-stick pan", "Pour eggs and let set from the bottom", "Add shredded cheese and fold the omelette in half"]
  },
  {
    id: "5",
    name: "سلطة الخضار",
    nameEn: "Garden Salad",
    description: "سلطة طازجة وصحية، مثالية كطبق جانبي منعش.",
    descriptionEn: "A fresh and healthy salad, perfect as a refreshing side dish.",
    calories: 120,
    cookTime: "10 دقائق",
    cookTimeEn: "10 mins",
    servings: 2,
    difficulty: "سهل",
    difficultyEn: "Easy",
    ingredients: ["خيار", "طماطم", "بصل", "زيت زيتون", "ليمون", "ملح", "نعناع"],
    ingredientsEn: ["cucumber", "tomatoes", "onion", "olive oil", "lemon", "salt", "mint"],
    steps: ["قطّع الخيار والطماطم والبصل إلى مكعبات صغيرة", "ضع جميع الخضار في وعاء كبير", "أضف زيت الزيتون وعصير الليمون والملح والنعناع", "قلّب المكونات جيداً وقدّمها فوراً"],
    stepsEn: ["Dice cucumber, tomatoes, and onion into small cubes", "Place all vegetables in a large bowl", "Add olive oil, lemon juice, salt, and mint", "Mix well and serve immediately"]
  },
  {
    id: "6",
    name: "دجاج مشوي",
    nameEn: "Grilled Chicken",
    description: "دجاج مشوي بتتبيلة غنية بالثوم والليمون، صحي ولذيذ.",
    descriptionEn: "Grilled chicken with a rich garlic and lemon marinade, healthy and delicious.",
    calories: 450,
    cookTime: "40 دقيقة",
    cookTimeEn: "40 mins",
    servings: 3,
    difficulty: "متوسط",
    difficultyEn: "Medium",
    ingredients: ["دجاج", "ثوم", "ليمون", "زيت زيتون", "ملح", "فلفل اسود", "بابريكا"],
    ingredientsEn: ["chicken", "garlic", "lemon", "olive oil", "salt", "black pepper", "paprika"],
    steps: ["اصنع تتبيلة من الثوم المهروس، الليمون، الزيت، والبهارات", "تبّل قطع الدجاج جيداً من كل الجهات", "اترك الدجاج يتتبّل لمدة 30 دقيقة على الأقل", "اشوِ الدجاج في الفرن أو على الشواية حتى ينضج ويتحمر"],
    stepsEn: ["Make marinade with crushed garlic, lemon, oil, and spices", "Coat chicken pieces well on all sides", "Let chicken marinate for at least 30 minutes", "Grill in oven or on a grill until cooked and golden"]
  },
  {
    id: "7",
    name: "معكرونة بالصلصة الحمراء",
    nameEn: "Pasta with Tomato Sauce",
    description: "معكرونة لذيذة بصلصة الطماطم الغنية، وجبة كلاسيكية يعشقها الجميع.",
    descriptionEn: "Delicious pasta with rich tomato sauce, a classic dish everyone loves.",
    calories: 380,
    cookTime: "20 دقيقة",
    cookTimeEn: "20 mins",
    servings: 2,
    difficulty: "سهل",
    difficultyEn: "Easy",
    ingredients: ["معكرونة", "طماطم", "صلصة طماطم", "ثوم", "بصل", "زيت زيتون", "ملح"],
    ingredientsEn: ["pasta", "tomatoes", "tomato sauce", "garlic", "onion", "olive oil", "salt"],
    steps: ["اسلق المعكرونة في ماء مغلي ومملح حسب التعليمات", "في مقلاة، اقلِ الثوم والبصل في زيت الزيتون", "أضف الطماطم الطازجة وصلصة الطماطم واتركها تتسبك", "صفِّ المعكرونة وأضفها للصلصة، قلّبها وقدمها ساخنة"],
    stepsEn: ["Boil pasta in salted water according to instructions", "In a pan, fry garlic and onion in olive oil", "Add fresh tomatoes and tomato sauce and let it reduce", "Drain pasta, add to sauce, stir and serve hot"]
  },
  {
    id: "8",
    name: "بطاطس مقلية مقرمشة",
    nameEn: "Crispy Fried Potatoes",
    description: "أصابع بطاطس مقلية ذهبية ومقرمشة من الخارج وطرية من الداخل.",
    descriptionEn: "Golden fried potato sticks, crispy on the outside and soft on the inside.",
    calories: 340,
    cookTime: "20 دقيقة",
    cookTimeEn: "20 mins",
    servings: 2,
    difficulty: "سهل",
    difficultyEn: "Easy",
    ingredients: ["بطاطس", "زيت قلى", "ملح"],
    ingredientsEn: ["potatoes", "frying oil", "salt"],
    steps: ["قشّر البطاطس وقطّعها إلى أصابع متساوية", "انقع البطاطس في ماء بارد لمدة 15 دقيقة ثم جففها تماماً", "سخن الزيت العميق جيداً", "اقلِ البطاطس حتى تصبح ذهبية ومقرمشة، صفّيها ورش الملح"],
    stepsEn: ["Peel potatoes and cut into even sticks", "Soak potatoes in cold water for 15 minutes then dry completely", "Heat deep oil well", "Fry potatoes until golden and crispy, drain and sprinkle salt"]
  },
  {
    id: "9",
    name: "فول مدمس بالطحينة",
    nameEn: "Foul Medames with Tahini",
    description: "طبق الفطور التقليدي الغني بالبروتين، متبل بالليمون والثوم والكمون.",
    descriptionEn: "A traditional protein-rich breakfast dish, seasoned with lemon, garlic, and cumin.",
    calories: 280,
    cookTime: "15 دقيقة",
    cookTimeEn: "15 mins",
    servings: 2,
    difficulty: "سهل",
    difficultyEn: "Easy",
    ingredients: ["فول مدمس", "ثوم", "ليمون", "زيت زيتون", "ملح", "كمون", "طحينة"],
    ingredientsEn: ["fava beans", "garlic", "lemon", "olive oil", "salt", "cumin", "tahini"],
    steps: ["سخن الفول في وعاء على نار هادئة", "في وعاء صغير، اخلط الثوم، الليمون، الكمون، والطحينة", "أضف الخليط إلى الفول واهرس جزءاً منه بلطف", "ضعه في طبق التقديم وأضف زيت الزيتون على الوجه"],
    stepsEn: ["Heat fava beans in a pot on low heat", "In a small bowl, mix garlic, lemon, cumin, and tahini", "Add mixture to fava beans and mash part of them gently", "Place in serving dish and add olive oil on top"]
  },
  {
    id: "10",
    name: "شكشوكة",
    nameEn: "Shakshuka",
    description: "بيض مطبوخ بلطف في صلصة كثيفة من الطماطم والفلفل والبصل.",
    descriptionEn: "Eggs gently poached in a thick sauce of tomatoes, peppers, and onions.",
    calories: 290,
    cookTime: "20 دقيقة",
    cookTimeEn: "20 mins",
    servings: 2,
    difficulty: "متوسط",
    difficultyEn: "Medium",
    ingredients: ["بيض", "طماطم", "فلفل رومي", "بصل", "ثوم", "زيت زيتون", "ملح", "كمون"],
    ingredientsEn: ["eggs", "tomatoes", "bell pepper", "onion", "garlic", "olive oil", "salt", "cumin"],
    steps: ["اقلِ البصل والثوم والفلفل في الزيت حتى تذبل", "أضف الطماطم المفرومة والبهارات واتركها تتسبك 10 دقائق", "اصنع فجوات في الصلصة واكسر البيض بداخلها", "غطِّ المقلاة واتركها على نار هادئة حتى ينضج البيض حسب الرغبة"],
    stepsEn: ["Sauté onion, garlic, and pepper in oil until soft", "Add chopped tomatoes and spices, simmer 10 minutes", "Make wells in the sauce and crack eggs inside", "Cover pan and cook on low heat until eggs are done to your liking"]
  },
  {
    id: "11",
    name: "لبنة وزعتر",
    nameEn: "Labneh with Thyme",
    description: "طبق مقبلات بسيط وشهي من اللبنة الكريمية وزيت الزيتون البكر.",
    descriptionEn: "A simple and delicious appetizer of creamy labneh and extra virgin olive oil.",
    calories: 200,
    cookTime: "5 دقائق",
    cookTimeEn: "5 mins",
    servings: 2,
    difficulty: "سهل",
    difficultyEn: "Easy",
    ingredients: ["لبنة", "زيت زيتون", "زعتر", "ملح"],
    ingredientsEn: ["labneh", "olive oil", "thyme", "salt"],
    steps: ["افرد اللبنة في طبق تقديم مسطح بشكل دائري", "رش الزعتر والملح بسخاء على الوجه", "أضف كمية وفيرة من زيت الزيتون البكر", "قدمها فوراً مع الخبز الطازج أو الخضار المقطعة"],
    stepsEn: ["Spread labneh in a flat serving dish in a circular shape", "Sprinkle thyme and salt generously on top", "Add a generous amount of extra virgin olive oil", "Serve immediately with fresh bread or cut vegetables"]
  },
  {
    id: "12",
    name: "مناقيش الجبن السريعة",
    nameEn: "Quick Cheese Manaaeesh",
    description: "خبز محمص مغطى بالجبن الذائب، مثالي لوجبة سريعة ولذيذة.",
    descriptionEn: "Toasted bread topped with melted cheese, perfect for a quick and tasty meal.",
    calories: 350,
    cookTime: "15 دقيقة",
    cookTimeEn: "15 mins",
    servings: 2,
    difficulty: "سهل",
    difficultyEn: "Easy",
    ingredients: ["خبز عربي", "جبن مبشور", "زيت زيتون", "زعتر مجفف"],
    ingredientsEn: ["arabic bread", "shredded cheese", "olive oil", "dried thyme"],
    steps: ["سخن الفرن أو الشواية المفتوحة", "ادهن الخبز بقليل من زيت الزيتون", "وزع الجبن المبشور على الخبز", "اخبزها لمدة 5-10 دقائق حتى يذوب الجبن ويتحمر الخبز، ثم رش الزعتر"],
    stepsEn: ["Preheat oven or open grill", "Brush bread with a little olive oil", "Spread shredded cheese on the bread", "Bake 5-10 minutes until cheese melts and bread is toasted, then sprinkle thyme"]
  }
];

export function getMatchedRecipes(activeIngredients: string[], lang: "ar" | "en" = "ar") {
  if (!activeIngredients.length) return [];

  const activeLower = activeIngredients.map(x => x.toLowerCase().trim());

  const scored = RECIPE_DB.map(recipe => {
    const searchIngredients = lang === "en" ? recipe.ingredientsEn : recipe.ingredients;
    const matched = searchIngredients.filter(ing =>
      activeLower.some(a => a.includes(ing.toLowerCase()) || ing.toLowerCase().includes(a))
    );
    const missing = searchIngredients.filter(ing =>
      !activeLower.some(a => a.includes(ing.toLowerCase()) || ing.toLowerCase().includes(a))
    );
    // Also try matching against Arabic even in English mode (AI returns Arabic)
    const matchedAr = recipe.ingredients.filter(ing =>
      activeLower.some(a => a.includes(ing.toLowerCase()) || ing.toLowerCase().includes(a))
    );
    const missingAr = recipe.ingredients.filter(ing =>
      !activeLower.some(a => a.includes(ing.toLowerCase()) || ing.toLowerCase().includes(a))
    );

    const bestMatched = matched.length >= matchedAr.length ? matched : matchedAr;
    const bestMissing = matched.length >= matchedAr.length ? missing : missingAr;

    return {
      ...recipe,
      matchedIngredients: bestMatched,
      missingIngredients: bestMissing,
      score: bestMatched.length
    };
  });

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.missingIngredients.length - b.missingIngredients.length;
  });

  return scored.filter(r => r.score > 0).slice(0, 6);
}
