const recipeData = {"title":"Mediterranean Rice","version":"2.3.1","type":"Side","meal":["Side","Rice"],"style":[],"diet":["Vegetarian","Gluten Free","Vegan","Lactose Free","Nut Free"],"hero":[],"keyword":[]}

//Version 2.3.1






h = new header(`Mediterranean Rice`,`Side`);
	h.add('This 30-minute flavorful Mediterranean rice recipe is a delicious side dish that pairs beautifully with any protein or vegetable meal. The combination of aromatic spices, fluffy rice, and roasted pine nuts creates a healthy one-pot meal that everyone will love!');

i = new info('Prep Time', '10 min');

i = new info('Cook Time','20 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','Ben Rayl');

i = new ingredient();
	i.add(2, ' tbsp olive / avocado oil');
	i.add(0.5, ' sweet onion','finely diced');
	i.add(3, ' cloves garlic','crushed');
	i.add(0.75, ' tsp tumeric');
	i.add(0.25, ' tsp cumin');
	i.add(0.25, ' tsp paprika');
	i.add(1.25, ' tsp salt','to taste');
	i.add(1.5, ' cups Basmati rice','rinced and drained');
	i.add(2.25, ' cups water');
	i.add(2, ' tbsp cilantro','finely chopped');
	i.add(2, ' tbsp flat leaf parsley','finely chopped');
	i.add(0.25, ' cup pine nuts','toasted');
	i.add(1 ' lemon','juiced, to finish');

m = new method();
	m.add('Heat a skillet or pot over medium heat and add the olive oil. Sauté the garlic and onion for 2 - 3 minutes until softened.');
	m.add('Stir in the tumeric, cumin, paprika and salt and cook for 1 minute until fragrant and slightly toasted.');
	m.add('Pour in the water and mix with a wooden spoon, scraping the bottom of the pot to release any bits stuck to the bottom.');
	m.add('Add in the rice and continue to cook until boiling. Reduce to a simmer and place the lid on the pot. Simmer for 20 minutes until the rice has absorbed the water and become fluffy.');
	m.add('Remove from heat and add the cilantro, parsley and toasted pine nuts. Finish with a squeeze of lemon juice and serve with your favourite protein or fish.');

n = new notes();
	n.add('Be careful not to overcook the rice or else it will become mushy. Check it at 15 minutes to see if it’s done, and adjust the cooking time as needed.');
	n.add('Once the rice is cooked, use a fork to fluff it and separate the grains before serving.');
	n.add('For perfect fluffy rice, you’ll want to measure the amount of water to rice ratio, as adding too much water will cause the rice to become mushy.');
	n.add('Transfer the cooled leftovers to an airtight container and place it in the fridge for up to 5 days.');
	n.add('The best way to freeze Mediterranean yellow rice is to use freezer bags. It will keep for up to 6 months.');
	n.add('Although it tastes amazing cold, if you want to reheat it, the best way is to pour the leftover rice into a microwaveable bowl and heat it in the microwave for 1 - 2 minutes. Alternatively, you can reheat it in a skillet over medium heat with a tablespoon of oil for 6 - 8 minutes.');


