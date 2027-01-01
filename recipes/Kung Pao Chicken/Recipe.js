const recipeData = {"title":"Kung Pao Chicken","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





h = new header(`Kung Pao Chicken`,`Main`);
	h.add('Kung Pao chicken - done right! The flavour of this sauce is very similar to proper restaurant versions, with a great balance of savoury-sweet and sour with the numbing tingle from Sichuan pepper. Use whole Sichuan peppercorns if you have them, otherwise ground is fine (which is what I use).');

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(500, 'g chicken thigh','cut into bite sized pieces, note 1');

i = new ingredient('Sauce:');
	i.add(2, ' tsp cornflour');
	i.add(1, ' tbsp light soy sauce','note 2');
	i.add(1.5, ' tbsp dark soy sauce','note 2');
	i.add(2, ' tbsp Chinese black vinegar','note 3');
	i.add(1, ' tbsp shaoxing wine','note 4');
	i.add(3, ' tbsp sugar','any kind');
	i.add(0.5, ' tsp sesame oil');
	i.add(1/3, ' cup water');

i = new ingredient('Stir Fry:');
	i.add(2, ' tbsp peanut oil','or other cooking oil');
	i.add(2, ' cloves garlic','minced');
	i.add(1, ' tsp ginger','finely chopped');
	i.add(6, ' dried chillies','adjust to taste, cut into 2cm pieces, most seeds discarded, note 5');
	i.add(3, ' green onions','cut into 2cm pieces, white parts separated from green');
	i.add(1.5, ' tsp ground sichuan peppercorns','adjust to taste, note 6');
	i.add(0.75, ' cup whole peanuts','or &frac12; cup halved, roasted and unsalted');

m = new method('Sauce & Marinade Chicken:');
	m.add('Mix cornflour and soy sauce in a small bowl until cornflour is dissolved. Then mix in remaining Sauce ingredients EXCEPT water.');
	m.add('Pour 1&frac12; tbsp Sauce over chicken. Toss to coat, set aside for 10 - 20 minutes.');
	m.add('Add water into remaining Sauce.');

m = new method('Stir Fry:');
	m.add('Heat oil in wok over high heat. Add garlic, ginger and chillies. Cook for 30 seconds or until fragrant.');
	m.add('Add chicken, cook until it turns white, then add the white part of the green onions. Cook until chicken is cooked through. <note-ref>About 2 minutes.</note-ref>');
	m.add('Add Sauce and Sichuan pepper. Bring to simmer, mixing constantly, until almost all the sauce reduces to a thick syrup. Just before the end, mix through peanuts and green part of the green onions. Also check spiciness - add more Sichuan pepper if you can handle the heat!');
	m.add('Serve immediately with rice - or for a low carb, low cal option, try ' + lnk('Cauliflower Rice') + '!');
	
n = new notes();
	n.add('I prefer making this with thigh because it’s juicier, but it can be made with breast or tenderloin. If using breast, option to tenderise using the ' + lnk('Velveting Chicken','Chinese method') + ' so it’s super tender and juicy like you get at Chinese restaurants')
	n.soySauce();
	n.shaoxing();
	n.add('Chinese black vinegar for the sour is the authentic way of making it. It looks like balsamic vinegar, tastes like it too but with a slight savoury edge. It’s available at Asian stores and some large supermarkets. Substitute with 1&frac12; tbsp of rice wine vinegar, or 1 tbsp white vinegar or even a mild, plain balsamic vinegar.');
	n.write('Do not use Taiwanese black vinegar (which is also sold at some Asian grocery stores), it tastes like sour Worcestershire sauce and it changes the flavour of this recipe. Bottle label will say "made in Taiwan".');
	n.add('I find that the spiciness of dried chillies drastically differs from brand to brand! So adjust this to taste. Cut off a tiny bit of the chilli and check how hot it is, then decide how many to use. I typically use 6 dried chillies that are around 6 - 7cm long, deseeded.');
	n.add(' Sichuan peppercorns are not that spicy, they sort of make your mouth numb. In a pleasant way! I used to grind my own but nowadays I just buy ground. If you grind your own, toast them in a dry pan first then grind - it will have slightly better flavour but you get grittiness. Taste first for spiciness as I find that the spiciness varies. Add more at the end if you want more heat.');
	n.write('They can be purchased at Asian grocery stores, fruit & veg stores that stock spices and some supermarkets. In Australia, they can be purchased at Harris Farms. In America, I am told that sichuan pepper is sold at Wholefoods!');

n = new nutrition();
	n.serve = 195;
	n.energy.cals = 555;
	n.carbs.g = 18;
	n.protein.g = 28;
	n.fat.g = 41;
	n.sfat.g = 8;
	n.chol.mg = 122;
	n.Na.mg = 604;
	n.K.mg = 480;
	n.fibre.g = 2;
	n.sugar.g = 10;
	n.vitA.IU = 185;
	n.vitC.mg = 2.1;
	n.Ca.mg = 34;
	n.Fe.mg = 1.8;
n.show();


