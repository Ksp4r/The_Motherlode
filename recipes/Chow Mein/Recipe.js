const recipeData = {"title":"Chow Mein","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chow Mein`,`Main`,`A great Chow Mein that truly rivals Chinese restaurants comes down to the sauce! Make this with your protein of choice. Have all the ingredients ready to go before you start cooking because itís done in 5 minutes!`);

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '5 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(400, 'g chicken breast or thigh fillets<note-ref>, thinly sliced');
	i.add(8, ' cups green cabbage<note-ref>, finely shredded, note 3');
	i.add(3, ' tbsp peanut oil<note-ref>, or other cooking oil');
	i.add(4, ' cloves garlic<note-ref>, finely chopped');
	i.add(400, 'g chow mein  noodles<note-ref>, note 2');
	i.add(2, ' carrots<note-ref>, julienned');
	i.add(3, ' cups bean sprouts');
	i.add(6, ' green onions<note-ref>, but into 5cm pieces');
	i.add(0.5, ' cup water');

i = new ingredient('Chow Mein Sauce: <note-ref>(or use ' + lnk('Chinese Stir Fry Sauce','Chinese Stir Fry Sauce') + ')</note-ref>');
	i.add(4, ' tsp cornstarch');
	i.add(3, ' tbsp light/all-purpose soy sauce<note-ref>, note 4');
	i.add(3, ' tbsp oyster sauce<note-ref>, or Hoisin');
	i.add(3, ' tbsp Shaoxing wine<note-ref>, note 5');
	i.add(4, ' tsp sugar');
	i.add(1, ' tsp sesame oil');
	i.add('White pepper<note-ref>, or black');

m = new method('Sauce:');
	m.add('Mix together cornstarch and soy sauce, then mix in the remaining sauce ingredients.');
	m.add('Alternative: Use &frac13; cup ' + lnk('Chinese Stir Fry Sauce','Chinese Stir Fry Sauce') + ', if you have some in stock.');

m = new method('Chicken and Noodles:');
	m.add('Pour 1 tbsp of Sauce over the chicken, mix to coat, set aside to marinate for 10 minutes.');
	m.add('Prepare the noodles according to the packet instructions (my pack says soak in boiled water for 1 minute), then drain.');
	m.add('Heat oil in wok or large fry pan over high heat.');
	m.add('Add garlic and stir fry for 10 seconds or until it starts to turn golden.<note-ref> Donít let it burn!');
	m.add('Add chicken and stir fry until the surface gets a tinge of browning but inside is still raw.<note-ref> About 1 minute.');
	m.add('Add the cabbage, carrot, and the white pieces of shallots (i.e. from the base of the stalk). Stir fry for 1&frac12; minutes until the cabbage is mostly wilted.');
	m.add('Add the noodles, Sauce and water*. Stir fry for 1 minute, tossing constantly. ');
	m.add('Add bean sprouts and remaining shallots/scallions. Toss through for 30 seconds or until the bean sprouts just start to wilt.');
	m.add('Remove from heat and serve immediately.');

n = new notes();
	n.add('Substitute chicken with sliced pork, beef or turkey,whole prawns/shrimp or even ground meat (still marinate, crumble into chunks and cook like that).');
	n.add('I prefer making this with thigh because itís juicier, but it can be made with breast or tenderloin. If using breast, option to tenderise using the Chinese ' + lnk('Velveting Chicken','Velveting') + ' method so itís super tender and juicy like you get at Chinese restaurants. You can also ' + lnk('Velveting Beef">Velvet Beef') + '.');
	n.add('Chow Mein noodles are sold at Asian grocery stores and also at Woolworths in Australia (Fantastic noodles brand, fridge section).');
	n.add('I use any type of green cabbage, Chinese cabbage or savoy etc. I even use purple cabbage! Once cooked, you can barely tell the difference in flavour / texture.');
	n.add('This recipe requires all-purpose soy sauce OR light soy sauce. All purpose soy sauces just say ‚Äúsoy sauce‚Äù on the label, Light Soy Sauce is labelled as such. I use Kikkoman. Do not use dark or sweet soy sauce. Tamari is a suitable gluten free substitute.');
	n.add('Shaoxing wine is essential for Chinese cooking, itís the key to making home cooking truly taste like restaurants. Now sold at supermarkets in Australia - Asian aisle! <br/><br/><strong>Substitutes:</strong> Mirin (reduce the sugar to 1 tsp) or dry sherry.');
	n.add('If you really canít use alcohol, use chicken stock/broth in the sauce instead of the Chinese cooking wine AND replace the water with chicken broth.');

	n.label('General Tips:');
	n.add('<strong>Garlic:</strong> Donít use a mincer, garlic press or jarred garlic as they burn too quickly. Finely chop it instead.');
	n.add('If you donít have a wok, a large skillet works fine. As long as itís big engouh so the noodles donít go flying when you toss.');

n = new nutrition();
	n.serve = '428g';
	n.energy = '554cal';
	n.protein.v = '28g';
	n.fat.v = '31.2g';
	n.sfat.v = '5.2g';
	n.chol.v = '76mg';
	n.carbs.v = '46.5g';
	n.sugar.v = '9.2g';
	n.fibre.v = '5.4g');
n.show();
	


