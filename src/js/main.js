//^ GLOBAL VARIABLES & METHODS

var activeRequests = 0;
var mealsBtn = document.getElementById('mealsBtn');
var productsBtn = document.getElementById('productsBtn');
var logBtn = document.getElementById('logBtn');
var mealData = document.getElementById('recipes-grid');
var productData = document.getElementById('products-grid');
var categotyData = document.getElementById('categories-grid');
var areaData = document.getElementById('areas-grid');
var mealsCount = document.getElementById('recipes-count');
var searchSection = document.getElementById('search-filters-section');
var categorySection = document.getElementById('meal-categories-section');
var recipeSection = document.getElementById('all-recipes-section');
var mealDetailsPage = document.getElementById('meal-details');
var backMealsBtn = document.getElementById('back-to-meals-btn');
var mainTitle = document.getElementById('mainTitle');
var mainText = document.getElementById('mainText');
var mealSearchInput = document.getElementById('search-input');
var listViewToggle = document.getElementById('list-view-btn');
var gridViewToggle = document.getElementById('grid-view-btn');
var productsSection = document.getElementById('products-section');
var logSection = document.getElementById('foodlog-section');
var productSearchInputName = document.getElementById('product-search-input');
var productSearchBtnName = document.getElementById('search-product-btn');
var barcodeInput = document.getElementById('barcode-input');
var barcodeBtn = document.getElementById('lookup-barcode-btn');
var logMealBtn = document.getElementById('logMealBtn');
var scanProductBtn = document.getElementById('scanProductBtn');

var mealsList = [];
var productsList = [];
var categoryList = [];
var areaList = [];
var selectedMeal = {};
var navButtons = [mealsBtn, productsBtn, logBtn];

function setActiveTab(activeBtn) {
    for (var i = 0; i < navButtons.length; i++) {
        navButtons[i].classList.remove('active');
    }

    activeBtn.classList.add('active');
}

getAreas();
getCategories();
getMeals('chicken');
getProducts('pepsi');

//^ END OF GLOBAL VARIABLES & METHODS
//!==============================================================

//^ LOADING OVERLAY

function showLoading() {
    activeRequests++;

    var loadingOverlay = document.getElementById('app-loading-overlay');
    if (!loadingOverlay) return;

    loadingOverlay.classList.add('show');
}

function hideLoading() {
    activeRequests = Math.max(0, activeRequests - 1);

    var loadingOverlay = document.getElementById('app-loading-overlay');
    if (!loadingOverlay || activeRequests > 0) return;

    loadingOverlay.classList.remove('show');
}

//^ END OF LOADING
//!==============================================================

//^ SIDEBAR OVERLAY

mealsBtn.addEventListener('click', function () {
    productsSection.classList.add('hidden');
    searchSection.classList.remove('hidden');
    categorySection.classList.remove('hidden');
    recipeSection.classList.remove('hidden');
    logSection.classList.add('hidden');

    setActiveTab(mealsBtn);

    mainTitle.textContent = 'Meals & Recipes';
    mainText.textContent = 'Discover delicious and nutritious recipes tailored for you';

});

productsBtn.addEventListener('click', function () {
    productsSection.classList.remove('hidden');
    searchSection.classList.add('hidden');
    categorySection.classList.add('hidden');
    recipeSection.classList.add('hidden');
    logSection.classList.add('hidden');

    setActiveTab(productsBtn);

    mainTitle.textContent = 'Product Scanner';
    mainText.textContent = 'Search packaged foods by name or barcode';

});

logBtn.addEventListener('click', function () {
    productsSection.classList.add('hidden');
    searchSection.classList.add('hidden');
    categorySection.classList.add('hidden');
    recipeSection.classList.add('hidden');
    logSection.classList.remove('hidden');

    setActiveTab(logBtn);

    mainTitle.textContent = 'Food Log';
    mainText.textContent = 'Track your daily nutrition and food intake';

});

//^ END OF SIDEBAR OVERLAY
//!==============================================================

//^ MAIN PAGE - RECIPES -

listViewToggle.addEventListener('click', function () {
    mealData.classList.add('grid-cols-2', 'gap-4');
    mealData.classList.remove('grid-cols-4', 'gap-5');

    var cards = document.querySelectorAll('.recipe-card');
    var allMainTags = document.querySelectorAll('.main-tags');

    for (var i = 0; i < cards.length; i++) {
        cards[i].classList.add('flex', 'flex-row', 'h-40');
    }

    for (var j = 0; j < allMainTags.length; j++) {
        allMainTags[j].classList.add('hidden');
    }

    listViewToggle.classList.add('bg-white', 'rounded-md', 'shadow-sm');
    gridViewToggle.classList.remove('bg-white', 'rounded-md', 'shadow-sm');

    document.querySelectorAll('.recipe-img-holder').forEach(function (holder) {
        holder.classList.remove('h-48');
        holder.classList.add('w-48', 'h-full', 'shrink-0');
    });

});

gridViewToggle.addEventListener('click', function () {
    mealData.classList.remove('grid-cols-2', 'gap-4');
    mealData.classList.add('grid-cols-4', 'gap-5');

    var cards = document.querySelectorAll('.recipe-card');
    var allMainTags = document.querySelectorAll('.main-tags');

    for (var i = 0; i < cards.length; i++) {
        cards[i].classList.remove('flex', 'flex-row', 'h-40');
    }

    for (var j = 0; j < allMainTags.length; j++) {
        allMainTags[j].classList.remove('hidden');
    }

    listViewToggle.classList.remove('bg-white', 'rounded-md', 'shadow-sm');
    gridViewToggle.classList.add('bg-white', 'rounded-md', 'shadow-sm');

    document.querySelectorAll('.recipe-img-holder').forEach(function (holder) {
        holder.classList.remove('w-48', 'h-full', 'shrink-0');
        holder.classList.add('h-48');
    });

});

document.addEventListener('click', function (e) {
    var btn = e.target.closest('#back-to-meals-btn');
    if (!btn) return;

    searchSection.classList.remove('hidden');
    categorySection.classList.remove('hidden');
    recipeSection.classList.remove('hidden');
    mealDetailsPage.classList.add('hidden');
    mainTitle.textContent = 'Meals & Recipes';
    mainText.textContent = 'Discover delicious and nutritious recipes tailored for you';
    mealDetailsPage.innerHTML = '';


    console.log('Test');
});

mealSearchInput.addEventListener('input', async function (value) {
    value = mealSearchInput.value;
    var res = await fetch(`https://nutriplan-api.vercel.app/api/meals/search?page=1&limit=25&q=${value}`);
    var searchData = await res.json();
    var searchList = searchData.results;
    displayMeals(searchList);
})

async function getMeals(meal) {
    showLoading();
    try {
        var res = await fetch(`https://nutriplan-api.vercel.app/api/meals/search?q=${meal}&page=1&limit=25`);
        var mealsData = await res.json();
        mealsList = mealsData.results;
        mealsCount.textContent = `Showing ${mealsList.length} recipes`
        displayMeals(mealsList);
    } catch (error) {
        console.log(error)
    } finally {
        // console.log('Meals Loading -COMPLETED-')
        hideLoading();
    }
};

function displayMeals(meals) {

    mealData.innerHTML = '';

    for (var i = 0; i < meals.length; i++) {

        //card
        var card = document.createElement('div');
        card.classList.add('recipe-card', 'bg-white', 'rounded-xl', 'overflow-hidden', 'shadow-sm'
            , 'hover:shadow-lg', 'transition-all', 'cursor-pointer', 'group');
        card.setAttribute('data-meal-id', `${meals[i].id}`)
        card.addEventListener('click', function () {
            var selectedMeal = this.getAttribute('data-meal-id');
            getMealsDetails(selectedMeal);
            searchSection.classList.add('hidden');
            categorySection.classList.add('hidden');
            recipeSection.classList.add('hidden');
            mealDetailsPage.classList.remove('hidden');
            mainTitle.textContent = 'Recipe Details';
            mainText.textContent = 'View full recipe information and nutrition facts';
        })

        // image holder
        var imgHolder = document.createElement('div');
        imgHolder.classList.add('recipe-img-holder', 'relative', 'h-48', 'overflow-hidden');

        // image
        var img = document.createElement('img');
        img.classList.add('w-full', 'h-full', 'object-cover', 'group-hover:scale-110', 'transition-transform', 'duration-500');
        img.setAttribute('src', meals[i].thumbnail || './src/images/placeholder.jpg');
        img.setAttribute('alt', `${meals[i].name}`);
        img.setAttribute('loading', 'lazy');

        // Main Tags
        var mainTags = document.createElement('div');
        mainTags.classList.add(
            'main-tags',
            'absolute',
            'bottom-3',
            'left-3',
            'flex',
            'gap-2'
        );

        // Category
        var category = document.createElement('span');
        category.classList.add('px-2', 'py-1', 'bg-white/90', 'backdrop-blur-sm', 'text-xs', 'font-semibold', 'rounded-full', 'text-gray-700');
        category.textContent = `${meals[i].category}`;

        // Area
        var area = document.createElement('span');
        area.classList.add('px-2', 'py-1', 'bg-emerald-500', 'text-xs', 'font-semibold', 'rounded-full', 'text-white');
        area.textContent = `${meals[i].area}`;

        // Content
        var content = document.createElement('div');
        content.classList.add('p-4');

        // Heading
        var heading = document.createElement('h3');
        heading.classList.add('text-base', 'font-bold', 'text-gray-900', 'mb-1', 'group-hover:text-emerald-600', 'transition-colors', 'line-clamp-1');
        heading.textContent = `${meals[i].name}`;

        // Paragraph
        var paragraph = document.createElement('p');
        paragraph.classList.add('text-xs', 'text-gray-600', 'mb-3', 'line-clamp-2');
        paragraph.textContent = `${meals[i].instructions}`;

        // Sub tags
        var subTags = document.createElement('div');
        subTags.classList.add('items-center', 'justify-between', 'text-xs', 'flex');

        // Sub Category
        var subCategory = document.createElement('span');
        subCategory.classList.add('font-semibold', 'text-gray-900');
        subCategory.textContent = `${meals[i].category}`;

        // Eat Icon
        var eatIcon = document.createElement('i');
        eatIcon.classList.add('fa-solid', 'fa-utensils', 'text-emerald-600', 'mr-1');

        // Sub Area
        var subArea = document.createElement('span');
        subArea.classList.add('font-semibold', 'text-gray-600');
        subArea.textContent = `${meals[i].area}`;

        // Area Icon
        var areaIcon = document.createElement('i');
        areaIcon.classList.add('fa-solid', 'fa-globe', 'text-blue-500', 'mr-1');

        subCategory.prepend(eatIcon);
        subArea.prepend(areaIcon);
        subTags.append(subCategory, subArea);
        content.append(heading, paragraph, subTags);
        mainTags.append(category, area);
        imgHolder.append(img, mainTags);
        card.append(imgHolder, content);

        mealData.append(card);
    }

    if (meals.length === 0) {
        mealData.innerHTML = `
        
        <div class="w-100 text-center py-20 mt-6">
            <div class="mb-4">
                <i class="fa-solid fa-box-open text-gray-500 text-5xl"></i>
            </div>
            <h2 class="text-2xl text-gray-500 font-bold">No Recipes Found</h2>
        </div>
        `
    }
};

async function getCategories() {
    try {
        var res = await fetch(`https://nutriplan-api.vercel.app/api/meals/categories`);
        var categoriesData = await res.json();
        categoryList = categoriesData.results;
        displayCategories();
        // console.log(categoryList);
    } catch (error) {
        console.log(error)
    } finally {
        // console.log('Categories Loading -COMPLETED-')
    }
};

var categoryColors = [
    ['from-red-50', 'to-rose-50', 'border-red-200', 'hover:border-red-400', 'from-red-400', 'to-rose-500'],
    ['from-orange-50', 'to-amber-50', 'border-orange-200', 'hover:border-orange-400', 'from-orange-400', 'to-amber-500'],
    ['from-pink-50', 'to-rose-50', 'border-pink-200', 'hover:border-pink-400', 'from-pink-400', 'to-rose-500'],
    ['from-emerald-50', 'to-green-50', 'border-emerald-200', 'hover:border-emerald-400', 'from-emerald-400', 'to-green-500'],
    ['from-lime-50', 'to-green-50', 'border-lime-200', 'hover:border-lime-400', 'from-lime-400', 'to-green-500']
];

function displayCategories() {
    categotyData.innerHTML = '';

    for (var i = 0; i < categoryList.length - 2; i++) {

        var colors = categoryColors[i % categoryColors.length];

        // Card
        var card = document.createElement('div');
        card.classList.add(
            'category-card', 'bg-gradient-to-br',
            colors[0], colors[1],
            'rounded-xl', 'p-3', 'border',
            colors[2], colors[3],
            'hover:shadow-md', 'cursor-pointer', 'transition-all', 'group'
        );
        card.setAttribute('data-category', `${categoryList[i].name}`);

        card.addEventListener('click', function () {
            var selectedCategory = this.getAttribute('data-category');
            getMeals(selectedCategory);
        });

        // Container
        var container = document.createElement('div');
        container.classList.add('flex', 'items-center', 'gap-2.5');

        // Icon Holder
        var iconHolder = document.createElement('div');
        iconHolder.classList.add(
            'text-white', 'w-9', 'h-9', 'bg-gradient-to-br',
            colors[4], colors[5],
            'rounded-lg', 'flex', 'items-center', 'justify-center',
            'group-hover:scale-110', 'transition-transform', 'shadow-sm'
        );

        // Icon
        var icon = document.createElement('i');
        icon.classList.add('fa-solid', 'fa-drumstick-bite');

        //Title
        var title = document.createElement('div');

        // Heading
        var heading = document.createElement('h3');
        heading.classList.add('text-sm', 'font-bold', 'text-gray-900');
        heading.textContent = `${categoryList[i].name}`;

        title.append(heading);
        iconHolder.append(icon);
        container.append(iconHolder, title);
        card.append(container);

        categotyData.append(card);
    }
};

async function getAreas() {
    try {
        var res = await fetch(`https://nutriplan-api.vercel.app/api/meals/areas`);
        var areasData = await res.json();
        areaList = areasData.results;
        displayAreas();
        // console.log(areaList);
    } catch (error) {
        console.log(error)
    } finally {
        // console.log('Areas Loading -COMPLETED-')
    }
};

function displayAreas() {
    areaData.innerHTML = '';

    var allAreaBtn = document.createElement('button');
    allAreaBtn.classList.add('cuisine-filter-btn','px-4', 'py-2', 'bg-emerald-600', 'text-white', 'rounded-full', 'font-medium', 'text-sm', 'whitespace-nowrap', 'hover:bg-emerald-700', 'transition-all');
    allAreaBtn.textContent = 'All Recipes';
    allAreaBtn.addEventListener('click', function () {
        setActiveCuisineFilter(this);
        getMeals('chicken');
    })
    areaData.append(allAreaBtn);

    for (var i = 0; i < 10; i++) {
        var areaBtn = document.createElement('button');
        areaBtn.classList.add('cuisine-filter-btn','px-4', 'py-2', 'bg-gray-100', 'text-gray-700', 'rounded-full', 'font-medium', 'text-sm', 'whitespace-nowrap', 'hover:bg-gray-200', 'transition-all');
        areaBtn.setAttribute('data-area', areaList[i].name)
        areaBtn.textContent = areaList[i].name;
        areaData.append(areaBtn);
        areaBtn.addEventListener('click', function () {
            var selectedArea = this.getAttribute('data-area');
            getMeals(selectedArea);
            setActiveCuisineFilter(this);
        })
    }

    var egyptBtn = document.createElement('button');
    egyptBtn.classList.add('cuisine-filter-btn','px-4', 'py-2', 'bg-gray-100', 'text-gray-700', 'rounded-full', 'font-medium', 'text-sm', 'whitespace-nowrap', 'hover:bg-gray-200', 'transition-all');
    egyptBtn.textContent = 'Egypt';
    egyptBtn.addEventListener('click', function () {
        getMeals('egypt');
        setActiveCuisineFilter(this);
    })
    var ksaBtn = document.createElement('button');
    ksaBtn.classList.add('cuisine-filter-btn','px-4', 'py-2', 'bg-gray-100', 'text-gray-700', 'rounded-full', 'font-medium', 'text-sm', 'whitespace-nowrap', 'hover:bg-gray-200', 'transition-all');
    ksaBtn.textContent = 'Saudi Arabia';
    ksaBtn.addEventListener('click', function () {
        getMeals('Saudi Arabian');
        setActiveCuisineFilter(this);
    })
    areaData.append(ksaBtn);

};

function setActiveCuisineFilter(activeButton) {
  var cuisineButtons = document.querySelectorAll(".cuisine-filter-btn");

  for (var i = 0; i < cuisineButtons.length; i++) {
    cuisineButtons[i].classList.remove(
      "bg-emerald-600",
      "text-white",
      "hover:bg-emerald-700",
    );
    cuisineButtons[i].classList.add(
      "bg-gray-100",
      "text-gray-700",
      "hover:bg-gray-200",
    );
  }

  activeButton.classList.remove(
    "bg-gray-100",
    "text-gray-700",
    "hover:bg-gray-200",
  );
  activeButton.classList.add(
    "bg-emerald-600",
    "text-white",
    "hover:bg-emerald-700",
  );
  
}

async function getMealsDetails(meal) {
    showLoading();
    try {
        var res = await fetch(`https://nutriplan-api.vercel.app/api/meals/${meal}`);
        var mealData = await res.json();
        var mealDetails = mealData.result;
        selectedMeal = mealDetails;
        displayMealDetails(selectedMeal);
        console.log(mealDetails);
    } catch (error) {
        console.log(error)
    }
    finally {
        hideLoading()
    }

};

function displayMealDetails(meal) {

    mealDetailsPage.innerHTML = '';

    var pageContainer = document.createElement("div");
    pageContainer.classList.add("max-w-7xl", "mx-auto");

    // Back Button
    var backButton = document.createElement("button");
    backButton.id = "back-to-meals-btn";
    backButton.classList.add(
        "flex",
        "items-center",
        "gap-2",
        "text-gray-600",
        "hover:text-emerald-600",
        "font-medium",
        "mb-6",
        "transition-colors"
    );

    var backIcon = document.createElement("i");
    backIcon.classList.add("fa-solid", "fa-arrow-left");

    var backText = document.createElement("span");
    backText.textContent = "Back to Recipes";

    backButton.append(backIcon, backText);

    // Hero Section
    var heroCard = document.createElement("div");
    heroCard.classList.add(
        "bg-white",
        "rounded-2xl",
        "shadow-lg",
        "overflow-hidden",
        "mb-8"
    );

    var heroImageContainer = document.createElement("div");
    heroImageContainer.classList.add("relative", "h-80", "md:h-96");

    var heroImage = document.createElement("img");
    heroImage.src = `${meal.thumbnail}`;
    heroImage.alt = `${meal.name}`;
    heroImage.classList.add("w-full", "h-full", "object-cover");

    var heroOverlay = document.createElement("div");
    heroOverlay.classList.add(
        "absolute",
        "inset-0",
        "bg-gradient-to-t",
        "from-black/70",
        "via-black/20",
        "to-transparent"
    );

    var heroContent = document.createElement("div");
    heroContent.classList.add("absolute", "bottom-0", "left-0", "right-0", "p-8");

    var badgeContainer = document.createElement("div");
    badgeContainer.classList.add("flex", "items-center", "gap-3", "mb-3");

    var chickenBadge = document.createElement("span");
    chickenBadge.classList.add(
        "px-3",
        "py-1",
        "bg-emerald-500",
        "text-white",
        "text-sm",
        "font-semibold",
        "rounded-full"
    );
    chickenBadge.textContent = `${meal.category}`;

    var japaneseBadge = document.createElement("span");
    japaneseBadge.classList.add(
        "px-3",
        "py-1",
        "bg-blue-500",
        "text-white",
        "text-sm",
        "font-semibold",
        "rounded-full"
    );
    japaneseBadge.textContent = `${meal.area}`;

    var casseroleBadge = document.createElement("span");
    casseroleBadge.classList.add(
        "px-3",
        "py-1",
        "bg-purple-500",
        "text-white",
        "text-sm",
        "font-semibold",
        "rounded-full"
    );
    casseroleBadge.textContent = "Casserole";

    badgeContainer.append(chickenBadge, japaneseBadge, casseroleBadge);

    var heroTitle = document.createElement("h1");
    heroTitle.classList.add(
        "text-3xl",
        "md:text-4xl",
        "font-bold",
        "text-white",
        "mb-2"
    );
    heroTitle.textContent = `${meal.name}`;

    var heroStats = document.createElement("div");
    heroStats.classList.add("flex", "items-center", "gap-6", "text-white/90");

    var timeStat = document.createElement("span");
    timeStat.classList.add("flex", "items-center", "gap-2");

    var timeIcon = document.createElement("i");
    timeIcon.classList.add("fa-solid", "fa-clock");

    var timeText = document.createElement("span");
    timeText.textContent = "30 min";

    timeStat.append(timeIcon, timeText);

    var servingsStat = document.createElement("span");
    servingsStat.classList.add("flex", "items-center", "gap-2");

    var servingsIcon = document.createElement("i");
    servingsIcon.classList.add("fa-solid", "fa-utensils");

    var servingsText = document.createElement("span");
    servingsText.id = "hero-servings";
    servingsText.textContent = "4 servings";

    servingsStat.append(servingsIcon, servingsText);

    var caloriesStat = document.createElement("span");
    caloriesStat.classList.add("flex", "items-center", "gap-2");

    var caloriesIcon = document.createElement("i");
    caloriesIcon.classList.add("fa-solid", "fa-fire");

    var caloriesText = document.createElement("span");
    caloriesText.id = "hero-calories";
    caloriesText.textContent = "485 cal/serving";

    caloriesStat.append(caloriesIcon, caloriesText);
    heroStats.append(timeStat, servingsStat, caloriesStat);
    heroContent.append(badgeContainer, heroTitle, heroStats);
    heroImageContainer.append(heroImage, heroOverlay, heroContent);
    heroCard.append(heroImageContainer);

    // Action Buttons
    var actionButtons = document.createElement("div");
    actionButtons.classList.add("flex", "flex-wrap", "gap-3", "mb-8");

    var logMealButton = document.createElement("button");
    logMealButton.id = "log-meal-btn";
    logMealButton.setAttribute("data-meal-id", `${meal.id}`);
    logMealButton.classList.add(
        "flex",
        "items-center",
        "gap-2",
        "px-6",
        "py-3",
        "bg-blue-600",
        "text-white",
        "rounded-xl",
        "font-semibold",
        "hover:bg-blue-700",
        "transition-all"
    );

    var logMealIcon = document.createElement("i");
    logMealIcon.classList.add("fa-solid", "fa-clipboard-list");

    var logMealText = document.createElement("span");
    logMealText.textContent = "Log This Meal";

    logMealButton.append(logMealIcon, logMealText);
    actionButtons.append(logMealButton);

    // Main Content Grid
    var mainGrid = document.createElement("div");
    mainGrid.classList.add("grid", "grid-cols-1", "lg:grid-cols-3", "gap-8");

    var leftColumn = document.createElement("div");
    leftColumn.classList.add("lg:col-span-2", "space-y-8");

    // Ingredients
    var ingredientsCard = document.createElement("div");
    ingredientsCard.classList.add("bg-white", "rounded-2xl", "shadow-lg", "p-6");

    var ingredientsHeading = document.createElement("h2");
    ingredientsHeading.classList.add(
        "text-xl",
        "font-bold",
        "text-gray-900",
        "mb-4",
        "flex",
        "items-center",
        "gap-2"
    );

    var ingredientsIcon = document.createElement("i");
    ingredientsIcon.classList.add("fa-solid", "fa-list-check", "text-emerald-600");

    var ingredientsHeadingText = document.createTextNode("Ingredients");

    var ingredientsCount = document.createElement("span");
    ingredientsCount.classList.add("text-sm", "font-normal", "text-gray-500", "ml-auto");

    ingredientsHeading.append(ingredientsIcon, ingredientsHeadingText, ingredientsCount);

    var ingredientsGrid = document.createElement("div");
    ingredientsGrid.classList.add("grid", "grid-cols-1", "md:grid-cols-2", "gap-3");

    var ingredients = meal.ingredients;
    console.log(ingredients);
    ingredientsCount.textContent = `${ingredients.length} items`;


    for (var i = 0; i < ingredients.length; i++) {
        var ingredientItem = document.createElement("div");
        ingredientItem.classList.add(
            "flex",
            "items-center",
            "gap-3",
            "p-3",
            "bg-gray-50",
            "rounded-xl",
            "hover:bg-emerald-50",
            "transition-colors"
        );

        var ingredientCheckbox = document.createElement("input");
        ingredientCheckbox.type = "checkbox";
        ingredientCheckbox.classList.add(
            "ingredient-checkbox",
            "w-5",
            "h-5",
            "text-emerald-600",
            "rounded",
            "border-gray-300"
        );


        var ingredientAmount = document.createElement("span");
        ingredientAmount.classList.add("font-medium", "text-gray-900");
        ingredientAmount.textContent = ingredients[i].measure;

        var ingredientText = document.createElement("span");
        ingredientText.classList.add("text-gray-700");
        ingredientText.textContent = ingredients[i].ingredient;


        ingredientText.prepend(ingredientAmount);
        ingredientItem.append(ingredientCheckbox, ingredientText);
        ingredientsGrid.append(ingredientItem);
    }

    ingredientsCard.append(ingredientsHeading, ingredientsGrid);

    // Instructions
    var instructionsCard = document.createElement("div");
    instructionsCard.classList.add("bg-white", "rounded-2xl", "shadow-lg", "p-6");

    var instructionsHeading = document.createElement("h2");
    instructionsHeading.classList.add(
        "text-xl",
        "font-bold",
        "text-gray-900",
        "mb-4",
        "flex",
        "items-center",
        "gap-2"
    );

    var instructionsIcon = document.createElement("i");
    instructionsIcon.classList.add("fa-solid", "fa-shoe-prints", "text-emerald-600");

    var instructionsHeadingText = document.createTextNode("Instructions");

    instructionsHeading.append(instructionsIcon, instructionsHeadingText);

    var instructionsList = document.createElement("div");
    instructionsList.classList.add("space-y-4");

    var instructions = meal.instructions;

    for (var j = 0; j < instructions.length; j++) {
        var instructionItem = document.createElement("div");
        instructionItem.classList.add(
            "flex",
            "gap-4",
            "p-4",
            "rounded-xl",
            "hover:bg-gray-50",
            "transition-colors"
        );

        var instructionNumber = document.createElement("div");
        instructionNumber.classList.add(
            "w-10",
            "h-10",
            "rounded-full",
            "bg-emerald-600",
            "text-white",
            "flex",
            "items-center",
            "justify-center",
            "font-bold",
            "shrink-0"
        );
        instructionNumber.textContent = j + 1;

        var instructionParagraph = document.createElement("p");
        instructionParagraph.classList.add("text-gray-700", "leading-relaxed", "pt-2");
        instructionParagraph.textContent = instructions[j];

        instructionItem.append(instructionNumber, instructionParagraph);
        instructionsList.append(instructionItem);
    }

    instructionsCard.append(instructionsHeading, instructionsList);

    // Video Section
    var videoCard = document.createElement("div");
    videoCard.classList.add("bg-white", "rounded-2xl", "shadow-lg", "p-6");

    var videoHeading = document.createElement("h2");
    videoHeading.classList.add(
        "text-xl",
        "font-bold",
        "text-gray-900",
        "mb-4",
        "flex",
        "items-center",
        "gap-2"
    );

    var videoIcon = document.createElement("i");
    videoIcon.classList.add("fa-solid", "fa-video", "text-red-500");

    var videoHeadingText = document.createTextNode("Video Tutorial");

    videoHeading.append(videoIcon, videoHeadingText);

    var videoWrapper = document.createElement("div");
    videoWrapper.classList.add(
        "relative",
        "aspect-video",
        "rounded-xl",
        "overflow-hidden",
        "bg-gray-100"
    );

    var videoFrame = document.createElement("iframe");
    videoFrame.src = `${meal.youtube}`;
    videoFrame.classList.add("absolute", "inset-0", "w-full", "h-full");
    videoFrame.setAttribute("frameborder", "0");
    videoFrame.setAttribute(
        "allow",
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    );
    videoFrame.setAttribute("allowfullscreen", "");

    videoWrapper.append(videoFrame);
    videoCard.append(videoHeading, videoWrapper);
    leftColumn.append(ingredientsCard, instructionsCard, videoCard);

    // Right Column - Nutrition
    var rightColumn = document.createElement("div");
    rightColumn.classList.add("space-y-6");

    var nutritionCard = document.createElement("div");
    nutritionCard.classList.add(
        "bg-white",
        "rounded-2xl",
        "shadow-lg",
        "p-6",
        "sticky",
        "top-24"
    );

    var nutritionHeading = document.createElement("h2");
    nutritionHeading.classList.add(
        "text-xl",
        "font-bold",
        "text-gray-900",
        "mb-4",
        "flex",
        "items-center",
        "gap-2"
    );

    var nutritionIcon = document.createElement("i");
    nutritionIcon.classList.add("fa-solid", "fa-chart-pie", "text-emerald-600");

    var nutritionHeadingText = document.createTextNode("Nutrition Facts");

    nutritionHeading.append(nutritionIcon, nutritionHeadingText);

    var nutritionFactsContainer = document.createElement("div");
    nutritionFactsContainer.id = "nutrition-facts-container";

    var perServing = document.createElement("p");
    perServing.classList.add("text-sm", "text-gray-500", "mb-4");
    perServing.textContent = "Per serving";

    var caloriesBox = document.createElement("div");
    caloriesBox.classList.add(
        "text-center",
        "py-4",
        "mb-4",
        "bg-linear-to-br",
        "from-emerald-50",
        "to-teal-50",
        "rounded-xl"
    );

    var caloriesLabel = document.createElement("p");
    caloriesLabel.classList.add("text-sm", "text-gray-600");
    caloriesLabel.textContent = "Calories per serving";

    var caloriesValue = document.createElement("p");
    caloriesValue.classList.add("text-4xl", "font-bold", "text-emerald-600");
    caloriesValue.textContent = "485";

    var caloriesTotal = document.createElement("p");
    caloriesTotal.classList.add("text-xs", "text-gray-500", "mt-1");
    caloriesTotal.textContent = "Total: 1940 cal";

    caloriesBox.append(caloriesLabel, caloriesValue, caloriesTotal);

    var nutritionList = document.createElement("div");
    nutritionList.classList.add("space-y-4");

    var nutritionItems = [
        ["Protein", "42g", "bg-emerald-500", "84%"],
        ["Carbs", "52g", "bg-blue-500", "17%"],
        ["Fat", "8g", "bg-purple-500", "12%"],
        ["Fiber", "4g", "bg-orange-500", "14%"],
        ["Sugar", "12g", "bg-pink-500", "24%"],
    ];

    for (var k = 0; k < nutritionItems.length; k++) {
        var nutritionRow = document.createElement("div");
        nutritionRow.classList.add("flex", "items-center", "justify-between");

        var nutritionLabelWrapper = document.createElement("div");
        nutritionLabelWrapper.classList.add("flex", "items-center", "gap-2");

        var nutritionDot = document.createElement("div");
        nutritionDot.classList.add("w-3", "h-3", "rounded-full", nutritionItems[k][2]);

        var nutritionLabel = document.createElement("span");
        nutritionLabel.classList.add("text-gray-700");
        nutritionLabel.textContent = nutritionItems[k][0];

        var nutritionValue = document.createElement("span");
        nutritionValue.classList.add("font-bold", "text-gray-900");
        nutritionValue.textContent = nutritionItems[k][1];

        nutritionLabelWrapper.append(nutritionDot, nutritionLabel);
        nutritionRow.append(nutritionLabelWrapper, nutritionValue);

        var progressTrack = document.createElement("div");
        progressTrack.classList.add("w-full", "bg-gray-100", "rounded-full", "h-2");

        var progressBar = document.createElement("div");
        progressBar.classList.add(nutritionItems[k][2], "h-2", "rounded-full");
        progressBar.style.width = nutritionItems[k][3];

        progressTrack.append(progressBar);
        nutritionList.append(nutritionRow, progressTrack);
    }

    var vitaminsSection = document.createElement("div");
    vitaminsSection.classList.add("mt-6", "pt-6", "border-t", "border-gray-100");

    var vitaminsHeading = document.createElement("h3");
    vitaminsHeading.classList.add("text-sm", "font-semibold", "text-gray-900", "mb-3");
    vitaminsHeading.textContent = "Vitamins & Minerals (% Daily Value)";

    var vitaminsGrid = document.createElement("div");
    vitaminsGrid.classList.add("grid", "grid-cols-2", "gap-3", "text-sm");

    var vitamins = [
        ["Vitamin A", "15%"],
        ["Vitamin C", "25%"],
        ["Calcium", "4%"],
        ["Iron", "12%"],
    ];

    for (var l = 0; l < vitamins.length; l++) {
        var vitaminItem = document.createElement("div");
        vitaminItem.classList.add("flex", "justify-between");

        var vitaminName = document.createElement("span");
        vitaminName.classList.add("text-gray-600");
        vitaminName.textContent = vitamins[l][0];

        var vitaminValue = document.createElement("span");
        vitaminValue.classList.add("font-medium");
        vitaminValue.textContent = vitamins[l][1];

        vitaminItem.append(vitaminName, vitaminValue);
        vitaminsGrid.append(vitaminItem);
    }

    vitaminsSection.append(vitaminsHeading, vitaminsGrid);
    nutritionFactsContainer.append(perServing, caloriesBox, nutritionList, vitaminsSection);
    nutritionCard.append(nutritionHeading, nutritionFactsContainer);
    rightColumn.append(nutritionCard);

    mainGrid.append(leftColumn, rightColumn);
    pageContainer.append(backButton, heroCard, actionButtons, mainGrid);

    mealDetailsPage.append(pageContainer);

}

//^ END OF MAIN PAGE
//!==============================================================

//^ SECOND PAGE - PRODUCTS -

productSearchBtnName.addEventListener('click', function (value) {
    value = productSearchInputName.value;
    getProducts(value);
})

barcodeBtn.addEventListener('click', function (value) {
    value = barcodeInput.value;
    getProductsBarcode(value);
})

async function getProducts(product) {
    showLoading();
    try {
        var res = await fetch(`https://nutriplan-api.vercel.app/api/products/search?q=${product}&page=1&limit=25`);
        var productsData = await res.json();
        productsList = productsData.results;
        // console.log(productsList);
        displayProducts(productsList);
    } catch (error) {
        console.log(error)
    } finally {
        // console.log('Products Loading -COMPLETED-')
        hideLoading();
    }
};

async function getProductsBarcode(barcode) {

    showLoading();
    try {
        var res = await fetch(`https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`);
        var productsData = await res.json();
        productsList = [];
        productsList.push(productsData.result);
        console.log(productsList);
        displayProducts(productsList);
    } catch (error) {
        console.log(error)
    } finally {
        // console.log('Products Loading -COMPLETED-')
        hideLoading();
    }
};

function displayProducts(products) {
    productData.innerHTML = '';

    for (var i = 0; i < products.length; i++) {
        // Product Card
        var productCard = document.createElement('div');
        productCard.classList.add(
            'product-card',
            'bg-white',
            'rounded-xl',
            'overflow-hidden',
            'shadow-sm',
            'hover:shadow-lg',
            'transition-all',
            'cursor-pointer',
            'group'
        );
        productCard.setAttribute('data-barcode', products[i].barcode);

        // Image Container
        var imageContainer = document.createElement('div');
        imageContainer.classList.add(
            'relative',
            'h-40',
            'bg-gray-100',
            'flex',
            'items-center',
            'justify-center',
            'overflow-hidden'
        );

        // Product Image
        var productImage = document.createElement('img');
        productImage.classList.add(
            'w-full',
            'h-full',
            'object-contain',
            'group-hover:scale-110',
            'transition-transform',
            'duration-300'
        );
        productImage.src = products[i].image || './src/images/placeholder.jpg';
        productImage.alt = products[i].name;
        productImage.loading = 'lazy';

        // Nutri-Score Badge
        var nutriScoreBadge = document.createElement('div');
        nutriScoreBadge.classList.add(
            'absolute',
            'top-2',
            'left-2',
            'bg-green-500',
            'text-white',
            'text-xs',
            'font-bold',
            'px-2',
            'py-1',
            'rounded',
            'uppercase'
        );
        nutriScoreBadge.textContent = `Nutri-Score ${products[i].nutritionGrade}`;

        // NOVA Badge
        var novaBadge = document.createElement('div');
        novaBadge.classList.add(
            'absolute',
            'top-2',
            'right-2',
            'bg-lime-500',
            'text-white',
            'text-xs',
            'font-bold',
            'w-6',
            'h-6',
            'rounded-full',
            'flex',
            'items-center',
            'justify-center'
        );
        novaBadge.setAttribute('title', `NOVA ${products[i].novaGroup}`);
        novaBadge.textContent = products[i].novaGroup;

        imageContainer.append(productImage, nutriScoreBadge, novaBadge);

        // Card Body
        var cardBody = document.createElement('div');
        cardBody.classList.add('p-4');

        // Brand Name
        var brandName = document.createElement('p');
        brandName.classList.add(
            'text-xs',
            'text-emerald-600',
            'font-semibold',
            'mb-1',
            'truncate'
        );
        brandName.textContent = products[i].brand;

        // Product Name
        var productName = document.createElement('h3');
        productName.classList.add(
            'font-bold',
            'text-gray-900',
            'mb-2',
            'line-clamp-2',
            'group-hover:text-emerald-600',
            'transition-colors'
        );
        productName.textContent = products[i].name;

        // Product Info
        var productInfo = document.createElement('div');
        productInfo.classList.add(
            'flex',
            'items-center',
            'gap-3',
            'text-xs',
            'text-gray-500',
            'mb-3'
        );

        // Weight
        var weightSpan = document.createElement('span');

        var weightIcon = document.createElement('i');
        weightIcon.classList.add('fa-solid', 'fa-weight-scale', 'mr-1');

        var weightText = document.createTextNode('250g');

        weightSpan.append(weightIcon, weightText);

        // Calories
        var caloriesSpan = document.createElement('span');

        var caloriesIcon = document.createElement('i');
        caloriesIcon.classList.add('fa-solid', 'fa-fire', 'mr-1');

        var caloriesText = document.createTextNode(`${Number(products[i].nutrients.calories).toFixed(1)} kcal/100g`);

        caloriesSpan.append(caloriesIcon, caloriesText);

        productInfo.append(weightSpan, caloriesSpan);

        // Mini Nutrition
        var miniNutrition = document.createElement('div');
        miniNutrition.classList.add(
            'grid',
            'grid-cols-4',
            'gap-1',
            'text-center'
        );

        // Protein Box
        var proteinBox = document.createElement('div');
        proteinBox.classList.add('bg-emerald-50', 'rounded', 'p-1.5');

        var proteinValue = document.createElement('p');
        proteinValue.classList.add('text-xs', 'font-bold', 'text-emerald-700');
        proteinValue.textContent = `${Number(products[i].nutrients.protein).toFixed(1)}g`;

        var proteinLabel = document.createElement('p');
        proteinLabel.classList.add('text-[10px]', 'text-gray-500');
        proteinLabel.textContent = 'Protein';

        proteinBox.append(proteinValue, proteinLabel);

        // Carbs Box
        var carbsBox = document.createElement('div');
        carbsBox.classList.add('bg-blue-50', 'rounded', 'p-1.5');

        var carbsValue = document.createElement('p');
        carbsValue.classList.add('text-xs', 'font-bold', 'text-blue-700');
        carbsValue.textContent = `${Number(products[i].nutrients.carbs).toFixed(1)}g`;

        var carbsLabel = document.createElement('p');
        carbsLabel.classList.add('text-[10px]', 'text-gray-500');
        carbsLabel.textContent = 'Carbs';

        carbsBox.append(carbsValue, carbsLabel);

        // Fat Box
        var fatBox = document.createElement('div');
        fatBox.classList.add('bg-purple-50', 'rounded', 'p-1.5');

        var fatValue = document.createElement('p');
        fatValue.classList.add('text-xs', 'font-bold', 'text-purple-700');
        fatValue.textContent = `${Number(products[i].nutrients.fat).toFixed(1)}g`;

        var fatLabel = document.createElement('p');
        fatLabel.classList.add('text-[10px]', 'text-gray-500');
        fatLabel.textContent = 'Fat';

        fatBox.append(fatValue, fatLabel);

        // Sugar Box
        var sugarBox = document.createElement('div');
        sugarBox.classList.add('bg-orange-50', 'rounded', 'p-1.5');

        var sugarValue = document.createElement('p');
        sugarValue.classList.add('text-xs', 'font-bold', 'text-orange-700');
        sugarValue.textContent = `${Number(products[i].nutrients.sugar).toFixed(1)}g`;

        var sugarLabel = document.createElement('p');
        sugarLabel.classList.add('text-[10px]', 'text-gray-500');
        sugarLabel.textContent = 'Sugar';

        sugarBox.append(sugarValue, sugarLabel);

        miniNutrition.append(proteinBox, carbsBox, fatBox, sugarBox);

        cardBody.append(brandName, productName, productInfo, miniNutrition);
        productCard.append(imageContainer, cardBody);
        productData.append(productCard);
    }

    if (products.lenght === 0) {
        productData.innerHTML = `
        
        <div class="w-100 text-center py-20 mt-6">
            <div class="mb-4">
                <i class="fa-solid fa-box-open text-gray-500 text-5xl"></i>
            </div>
            <h2 class="text-2xl text-gray-500 font-bold">No Recipes Found</h2>
        </div>

        `;
    }
}

//^ END OF SECOND PAGE
//!==============================================================

//^ THIRD PAGE - FOOD LOG -

logMealBtn.addEventListener('click', function () {
    productsSection.classList.add('hidden');
    searchSection.classList.remove('hidden');
    categorySection.classList.remove('hidden');
    recipeSection.classList.remove('hidden');
    logSection.classList.add('hidden');

    setActiveTab(mealsBtn);

    mainTitle.textContent = 'Meals & Recipes';
    mainText.textContent = 'Discover delicious and nutritious recipes tailored for you';

});

scanProductBtn.addEventListener('click', function () {
    productsSection.classList.remove('hidden');
    searchSection.classList.add('hidden');
    categorySection.classList.add('hidden');
    recipeSection.classList.add('hidden');
    logSection.classList.add('hidden');

    setActiveTab(productsBtn);

    mainTitle.textContent = 'Product Scanner';
    mainText.textContent = 'Search packaged foods by name or barcode';

});

//^ END OF THIRD PAGE